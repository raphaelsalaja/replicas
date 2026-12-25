import { spawn } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium, type Page } from "@playwright/test";
import { applyTheme, captureSide, matchDir, referenceFile, themesOf } from "./lib/capture.ts";
import { loadStyle } from "./lib/load.ts";

const [id, only, state] = process.argv.slice(2);
const config = await loadStyle(id);
if (!config?.desktop) {
  const { styles } = await import("./targets/index.ts");
  const desktop = styles.filter(({ desktop }) => desktop).map(({ style }) => style);
  console.error(`Usage: pnpm fidelity:desktop <style> [slug] [state]\nDesktop styles with targets: ${desktop.join(", ") || "none yet"}`);
  process.exit(1);
}

const { app, executable, args = [], page: match } = config.desktop;
if (!existsSync(executable)) {
  console.error(`${app} is not installed at ${executable}.`);
  process.exit(1);
}

const port = 9300 + Math.floor(Math.random() * 600);
const profile = path.join(matchDir, "fidelity/desktop", config.style);
mkdirSync(profile, { recursive: true });
const child = spawn(
  executable,
  [`--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, ...args.map((arg) => arg.replaceAll("$PROFILE", profile))],
  { stdio: "ignore" },
);

async function endpoint() {
  for (let attempt = 0; attempt < 60; attempt++) {
    const response = await fetch(`http://127.0.0.1:${port}/json/version`).catch(() => undefined);
    if (response?.ok) return `http://127.0.0.1:${port}`;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`${app} did not open the debugging port ${port}.`);
}

async function window(browser: Awaited<ReturnType<typeof chromium.connectOverCDP>>): Promise<Page> {
  for (let attempt = 0; attempt < 60; attempt++) {
    const pages = browser.contexts().flatMap((context) => context.pages());
    const found = pages.find((page) => !match || page.url().includes(match));
    if (found) return found;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`No ${app} window matched "${match}".`);
}

let failed = 0;
try {
  const browser = await chromium.connectOverCDP(await endpoint());
  const page = await window(browser);
  await page.waitForLoadState("load");
  console.log(`Connected to ${app}: ${page.url()}\nThis instance uses its own profile in ${path.relative(process.cwd(), profile)}. Sign in there once if a target needs it.`);

  for (const target of config.targets) {
    if (only && target.slug !== only) continue;
    if (state && target.state !== state) continue;
    for (const theme of themesOf(config)) {
      const label = `${target.slug} ${target.state} ${theme}`;
      try {
        await applyTheme(page, config, theme, "reference");
        const capture = await captureSide(page, config, target, theme, "reference", referenceFile(config.style, target, theme, "png"));
        const missing = Object.entries(capture.parts).flatMap(([name, part]) => (part ? [] : [name]));
        if (missing.length) throw new Error(`parts not found: ${missing.join(", ")}`);
        writeFileSync(referenceFile(config.style, target, theme, "json"), `${JSON.stringify(capture, null, 2)}\n`);
        console.log(`captured ${label}`);
      } catch (error) {
        failed++;
        console.error(`failed ${label}: ${(error as Error).message}`);
      }
      await page.keyboard.press("Escape").catch(() => {});
    }
  }
  await browser.close();
} finally {
  child.kill();
}
process.exit(failed ? 1 : 0);
