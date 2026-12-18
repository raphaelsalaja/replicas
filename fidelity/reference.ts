import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { applyTheme, captureSide, matchDir, referenceFile, themesOf } from "./lib/capture.ts";
import { loadStyle } from "./lib/load.ts";

const [id, only, state] = process.argv.slice(2);
const config = await loadStyle(id);
if (!config || config.platform !== "web") {
  console.error("Usage: node fidelity/reference.ts <web style> [slug] [state]\nCaptures references from the real app in headless Chromium.");
  process.exit(1);
}

const session = path.join(matchDir, "fidelity/auth", `${config.style}.json`);
const profile = path.join(matchDir, "fidelity/profiles", config.style);
const jobs = config.targets
  .filter((target) => (!only || target.slug === only) && (!state || target.state === state))
  .flatMap((target) => themesOf(target).map((theme) => ({ target, theme })));
// A target that renders the app's own public runtime on a data: page needs no login.
const public_ = ({ target }: (typeof jobs)[number]) => target.reference.url?.startsWith("data:");
if (config.auth && !existsSync(session) && !existsSync(profile)) {
  const skipped = jobs.filter((job) => !public_(job)).length;
  if (skipped === jobs.length) {
    console.error(`${config.style} needs a login session. Run pnpm fidelity:login ${config.style} first.`);
    process.exit(1);
  }
  if (skipped) console.log(`No ${config.style} login session, so ${skipped} captures that need one are skipped.`);
  jobs.splice(0, jobs.length, ...jobs.filter(public_));
}

const browser = await chromium.launch();
// A saved profile can only be open once, so those styles capture one at a time.
const workers = existsSync(profile) ? 1 : Number(process.env.FIDELITY_WORKERS ?? 4);
let failed = 0;

async function capture({ target, theme }: (typeof jobs)[number]) {
  const options = { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 };
  const context = existsSync(profile)
    ? await chromium.launchPersistentContext(profile, options)
    : await browser.newContext({ ...options, storageState: existsSync(session) ? session : undefined });
  if (existsSync(profile) && existsSync(session)) await context.addCookies(JSON.parse(readFileSync(session, "utf8")).cookies);
  const page = await context.newPage();
  try {
    await applyTheme(page, config!, theme, "reference");
    const captured = await captureSide(page, config!, target, theme, "reference", referenceFile(config!.style, target, theme, "png"));
    const missing = target.parts.filter(({ name }) => !captured.parts[name]).map(({ name }) => name);
    if (missing.length) throw new Error(`not found: ${missing.join(", ")}`);
    const file = referenceFile(config!.style, target, theme, "json");
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, `${JSON.stringify(captured, null, 2)}\n`);
    console.log(`captured ${target.slug} ${target.state} ${theme}`);
  } catch (error) {
    failed++;
    console.log(`failed ${target.slug} ${target.state} ${theme}: ${(error as Error).message.split("\n")[0]}`);
  }
  await context.close();
}

try {
  await Promise.all(
    Array.from({ length: workers }, async () => {
      for (let job = jobs.shift(); job; job = jobs.shift()) await capture(job);
    }),
  );
} finally {
  await browser.close();
}
process.exit(failed ? 1 : 0);
