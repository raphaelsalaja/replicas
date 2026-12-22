import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { applyTheme, captureSide, fileOf, launchOptions, matchDir, referenceFile, themesOf } from "./lib/capture.ts";
import { compare, pixels } from "./lib/diff.ts";
import { readDump } from "./lib/dump.ts";
import type { Capture, Target, Theme } from "./lib/types.ts";
import { styles } from "./targets/index.ts";

const [id, ...rest] = process.argv.slice(2);
const file = rest.find((arg) => arg.endsWith(".json"));
const only = rest.filter((arg) => arg !== file);
const config = styles.find(({ style }) => style === id);
if (!config) {
  console.error(
    [
      "Usage: node fidelity/check.ts <style> [slug...] [dump.json]",
      "Without a dump, the replica is captured from the docs server at FIDELITY_URL (default http://localhost:3000).",
      "A dump is window.__fidelity.dump() from fidelity/snippet.ts, run on the replica.",
    ].join("\n"),
  );
  process.exit(1);
}

let differs = 0;

function report(target: Target, theme: Theme, rebuild: Capture, shot?: string) {
  const json = referenceFile(config!.style, target, theme, "json");
  if (!existsSync(json)) {
    console.log(`${target.slug} ${target.state} ${theme}: no reference`);
    return;
  }
  const reference: Capture = JSON.parse(readFileSync(json, "utf8"));
  const differing = compare(target, reference, rebuild).filter(({ status }) => status === "Differs");
  differs += differing.length;
  console.log(`${target.slug} ${target.state} ${theme}: ${differing.length ? `${differing.length} differ` : "match"}`);
  for (const value of differing) console.log(`  ${value.property}: ${value.rebuild} (reference ${value.reference})`);
  // A few small patches are text drawn at another subpixel offset.
  const patches = shot && pixels(referenceFile(config!.style, target, theme, "png"), shot)?.patches;
  if (patches && patches.count >= 10) console.log(`  pictures differ in ${patches.count} patches between ${patches.from.join(",")} and ${patches.to.join(",")}`);
}

if (file) {
  for (const entry of readDump(file)) {
    const target = config.targets.find(({ slug, state }) => slug === entry.slug && state === entry.state);
    if (target) report(target, entry.theme, { style: config.style, ...entry });
    else console.log(`${entry.slug} ${entry.state} ${entry.theme}: no target`);
  }
} else {
  const browser = await chromium.launch(launchOptions(config));
  try {
    for (const target of config.targets)
      for (const theme of themesOf(target)) {
        if (only.length && !only.includes(target.slug)) continue;
        if (!existsSync(referenceFile(config.style, target, theme, "json"))) continue;
        const context = await browser.newContext({
          baseURL: process.env.FIDELITY_URL ?? "http://localhost:3000",
          viewport: { width: 1280, height: 720 },
          deviceScaleFactor: 2,
        });
        const page = await context.newPage();
        await applyTheme(page, config, theme, "replica");
        const shot = path.join(matchDir, "fidelity/shots", config.style, target.slug, `${fileOf(target, theme)}.png`);
        try {
          const reference: Capture = JSON.parse(readFileSync(referenceFile(config.style, target, theme, "json"), "utf8"));
          report(target, theme, await captureSide(page, config, target, theme, "replica", shot, reference), shot);
        } catch (error) {
          differs++;
          console.log(`${target.slug} ${target.state} ${theme}: ${(error as Error).message.split("\n")[0]}`);
        }
        await context.close();
      }
  } finally {
    await browser.close();
  }
}
process.exit(differs ? 1 : 0);
