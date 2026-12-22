import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { type BrowserContext, chromium } from "@playwright/test";
import { matchDir } from "./lib/capture.ts";
import { styles } from "./targets/index.ts";

const id = process.argv[2];
const config = styles.find(({ style }) => style === id);
if (!config) {
  console.error(`Usage: pnpm fidelity:login <style>\nStyles with targets: ${styles.map(({ style }) => style).join(", ")}`);
  process.exit(1);
}

const url = config.login ?? config.targets.find(({ reference }) => reference.url)?.reference.url;
const start = url && !url.includes("$") ? url : undefined;
const file = path.join(matchDir, "fidelity/auth", `${config.style}.json`);
mkdirSync(path.dirname(file), { recursive: true });

// Google refuses to sign in to a browser that Playwright launched. An installed browser that nothing controls while
// you sign in gets past that honestly, so use one when there is one, in its own profile, and connect only afterwards.
const installed = [
  process.env.FIDELITY_BROWSER,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Vivaldi.app/Contents/MacOS/Vivaldi",
  "/Applications/Dia.app/Contents/MacOS/Dia",
].find((executable) => executable && existsSync(executable));

async function ask(question: string) {
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  await prompt.question(question);
  prompt.close();
}

async function save(context: BrowserContext) {
  await context.storageState({ path: file, indexedDB: true });
}

if (installed) {
  const port = 9300 + Math.floor(Math.random() * 600);
  const profile = path.join(matchDir, "fidelity/login", config.style);
  mkdirSync(profile, { recursive: true });
  const child = spawn(
    installed,
    [`--user-data-dir=${profile}`, `--remote-debugging-port=${port}`, "--no-first-run", "--no-default-browser-check", ...(start ? [start] : [])],
    { stdio: "ignore" },
  );
  try {
    const name = path.basename(installed);
    await ask(
      `${name} is open in its own profile. Sign in to ${config.source}${start ? "" : " (open the site yourself)"}, wait until the app has loaded, then press Enter here. `,
    );
    let browser: Awaited<ReturnType<typeof chromium.connectOverCDP>> | undefined;
    for (let attempt = 0; attempt < 20 && !browser; attempt++) {
      browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`).catch(() => undefined);
      if (!browser) await new Promise((resolve) => setTimeout(resolve, 500));
    }
    if (!browser) throw new Error(`Couldn't connect to ${name}. Was its window closed before pressing Enter?`);
    await save(browser.contexts()[0]);
    await browser.close();
  } finally {
    child.kill();
  }
} else {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  if (start) await page.goto(start);
  await ask(`Sign in to ${config.source} in the browser window, then press Enter here. `);
  await save(context);
  await browser.close();
}

console.log(`\nSaved the session to ${path.relative(process.cwd(), file)}.`);
if (config.env?.length) console.log(`The targets also read ${config.env.join(", ")}. Set them in FIDELITY_ENV.`);
console.log(`The session file holds live cookies (${readFileSync(file).length} bytes). It stays in .match, which git ignores.`);
