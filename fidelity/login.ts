import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { chromium } from "@playwright/test";
import { matchDir } from "./lib/capture.ts";
import { styles } from "./targets/index.ts";

const id = process.argv[2];
const config = styles.find(({ style }) => style === id);
if (!config) {
  console.error(`Usage: pnpm fidelity:login <style>\nStyles with targets: ${styles.map(({ style }) => style).join(", ")}`);
  process.exit(1);
}

const url = config.login ?? config.targets.find(({ reference }) => reference.url)?.reference.url;
const file = path.join(matchDir, "fidelity/auth", `${config.style}.json`);
mkdirSync(path.dirname(file), { recursive: true });

const browser = await chromium.launch({ headless: false });
const context = await browser.newContext();
const page = await context.newPage();
if (url && !url.includes("$")) await page.goto(url);

const prompt = createInterface({ input: process.stdin, output: process.stdout });
await prompt.question(`Sign in to ${config.source} in the browser window, then press Enter here. `);
prompt.close();

await context.storageState({ path: file });
await browser.close();

const secret = `STORAGE_STATE_${config.style.toUpperCase()}`;
console.log(`\nSaved the session to ${path.relative(process.cwd(), file)}. Store it for the capture job with:\n`);
console.log(`  base64 < ${path.relative(process.cwd(), file)} | gh secret set ${secret}\n`);
if (config.env?.length) {
  console.log("The targets also read these variables. FIDELITY_ENV holds every style's variables, one per line, so set it with all of them at once:\n");
  console.log(`  printf '${config.env.map((name) => `${name}=...`).join("\\n")}\\n' | gh secret set FIDELITY_ENV\n`);
}
console.log(`The session file holds live cookies (${readFileSync(file).length} bytes). It stays in .match, which git ignores.`);
