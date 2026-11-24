import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { applyTheme, captureSide, matchDir, referenceFile, themesOf } from "./lib/capture.ts";
import { styles } from "./targets/index.ts";

const [id, only, state] = process.argv.slice(2);
const config = styles.find(({ style }) => style === id);
if (!config || config.platform !== "web") {
  console.error("Usage: node fidelity/reference.ts <web style> [slug] [state]\nCaptures references from the real app in headless Chromium.");
  process.exit(1);
}

const session = path.join(matchDir, "fidelity/auth", `${config.style}.json`);
const profile = path.join(matchDir, "fidelity/profiles", config.style);
if (config.auth && !existsSync(session) && !existsSync(profile)) {
  console.error(`${config.style} needs a login session. Run pnpm fidelity:login ${config.style} first.`);
  process.exit(1);
}

const browser = await chromium.launch();
let failed = 0;
try {
  for (const target of config.targets) {
    if (only && target.slug !== only) continue;
    if (state && target.state !== state) continue;
    for (const theme of themesOf(target)) {
      const options = { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 };
      const context = existsSync(profile)
        ? await chromium.launchPersistentContext(profile, options)
        : await browser.newContext({ ...options, storageState: existsSync(session) ? session : undefined });
      if (existsSync(profile) && existsSync(session)) await context.addCookies(JSON.parse(readFileSync(session, "utf8")).cookies);
      const page = await context.newPage();
      try {
        await applyTheme(page, config, theme, "reference");
        const capture = await captureSide(page, config, target, theme, "reference", referenceFile(config.style, target, theme, "png"));
        const missing = target.parts.filter(({ name }) => !capture.parts[name]).map(({ name }) => name);
        if (missing.length) throw new Error(`not found: ${missing.join(", ")}`);
        const file = referenceFile(config.style, target, theme, "json");
        mkdirSync(path.dirname(file), { recursive: true });
        writeFileSync(file, `${JSON.stringify(capture, null, 2)}\n`);
        console.log(`captured ${target.slug} ${target.state} ${theme}`);
      } catch (error) {
        failed++;
        console.log(`failed ${target.slug} ${target.state} ${theme}: ${(error as Error).message.split("\n")[0]}`);
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
}
process.exit(failed ? 1 : 0);
