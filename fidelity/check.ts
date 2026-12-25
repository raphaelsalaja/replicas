import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { type Browser, chromium } from "@playwright/test";
import { applyTheme, captureSide, fileOf, launchOptions, matchDir, referenceFile, themesOf } from "./lib/capture.ts";
import { compare, pixels } from "./lib/diff.ts";
import type { Capture, StyleTargets, Target, Theme } from "./lib/types.ts";
import { styles } from "./targets/index.ts";

const [ids = "", ...only] = process.argv.slice(2);
const configs = ids === "all" ? styles : ids.split(",").map((id) => styles.find(({ style }) => style === id));
if (!configs.every((config) => config !== undefined)) {
  console.error(
    [
      "Usage: node fidelity/check.ts <style>[,<style>...]|all [slug...]",
      "The replica is captured from the docs server at FIDELITY_URL (default http://localhost:3000).",
      "FIDELITY_WORKERS sets how many pages are captured at once (default 6).",
    ].join("\n"),
  );
  process.exit(1);
}

type Job = { config: StyleTargets; target: Target; theme: Theme };
type Outcome = { failed: boolean; pictures?: boolean; lines: string[] };

function report({ config, target, theme }: Job, rebuild: Capture, shot: string): Outcome {
  const name = `${config.style} ${target.slug} ${target.state} ${theme}`;
  const json = referenceFile(config.style, target, theme, "json");
  if (!existsSync(json)) return { failed: false, lines: [`${name}: no reference`] };
  const reference: Capture = JSON.parse(readFileSync(json, "utf8"));
  const differing = compare(target, reference, rebuild).filter(({ status }) => status === "Differs");
  const lines = differing.map((value) => `  ${value.property}: ${value.rebuild} (reference ${value.reference})`);
  // A few small patches are text drawn at another subpixel offset.
  const patches = pixels(referenceFile(config.style, target, theme, "png"), shot)?.patches;
  const pictures = !!patches && patches.count >= 10;
  if (pictures) lines.push(`  pictures differ in ${patches.count} patches between ${patches.from.join(",")} and ${patches.to.join(",")}`);
  return { failed: differing.length > 0, pictures, lines: lines.length ? [`${name}: ${differing.length ? `${differing.length} differ` : "match"}`, ...lines] : [] };
}

const outcomes: Outcome[] = [];
const print = (lines: string[]) => {
  if (lines.length) console.log(lines.join("\n"));
};

const baseURL = process.env.FIDELITY_URL ?? "http://localhost:3000";
const up = await fetch(baseURL, { method: "HEAD", redirect: "manual" }).catch(() => undefined);
if (!up) {
  console.error(`No docs server at ${baseURL}. Start one with pnpm dev, or set FIDELITY_URL.`);
  process.exit(1);
}
const jobs = configs.flatMap((config) =>
  config.targets
    .filter(({ slug }) => !only.length || only.includes(slug))
    .flatMap((target) => themesOf(config).map((theme) => ({ config, target, theme })))
    .filter(({ target, theme }) => existsSync(referenceFile(config.style, target, theme, "json"))),
);

// Styles measured at the screen's true scale need a browser started that way.
const browsers = new Map<string, Promise<Browser>>();
const browserFor = (config: StyleTargets) => {
  const options = launchOptions(config);
  const key = JSON.stringify(options);
  if (!browsers.has(key)) browsers.set(key, chromium.launch(options));
  return browsers.get(key)!;
};

async function check(job: Job): Promise<Outcome> {
  const { config, target, theme } = job;
  const context = await (await browserFor(config)).newContext({ baseURL, viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 });
  try {
    const page = await context.newPage();
    await applyTheme(page, config, theme, "replica");
    const shot = path.join(matchDir, "fidelity/shots", config.style, target.slug, `${fileOf(target, theme)}.png`);
    const reference: Capture = JSON.parse(readFileSync(referenceFile(config.style, target, theme, "json"), "utf8"));
    return report(job, await captureSide(page, config, target, theme, "replica", shot, reference), shot);
  } catch (error) {
    return { failed: true, lines: [`${config.style} ${target.slug} ${target.state} ${theme}: ${(error as Error).message.split("\n")[0]}`] };
  } finally {
    await context.close();
  }
}

let next = 0;
let printed = 0;
try {
  await Promise.all(
    Array.from({ length: Number(process.env.FIDELITY_WORKERS ?? 6) }, async () => {
      while (next < jobs.length) {
        const index = next++;
        outcomes[index] = await check(jobs[index]);
        // Finished out of order, printed in order.
        for (; outcomes[printed]; printed++) print(outcomes[printed].lines);
      }
    }),
  );
} finally {
  await Promise.all([...browsers.values()].map(async (browser) => (await browser).close()));
}
const failed = outcomes.filter((outcome) => outcome.failed).length;
const pictures = outcomes.filter((outcome) => outcome.pictures && !outcome.failed).length;
console.log(`${outcomes.length} checked: ${failed} failed, ${pictures} passed but their pictures differ`);
process.exit(failed ? 1 : 0);
