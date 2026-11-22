import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { referenceFile } from "./lib/capture.ts";
import { readDump } from "./lib/dump.ts";
import type { Capture } from "./lib/types.ts";
import { styles } from "./targets/index.ts";

const [id, file] = process.argv.slice(2);
const config = styles.find(({ style }) => style === id);
if (!config || !file) {
  console.error("Usage: node fidelity/import.ts <style> <dump.json>\nThe dump is window.__fidelity.dump() from fidelity/snippet.ts, run on the real app.");
  process.exit(1);
}

let written = 0;
for (const entry of readDump(file)) {
  const target = config.targets.find(({ slug, state }) => slug === entry.slug && state === entry.state);
  if (!target) {
    console.warn(`skipped ${entry.slug} ${entry.state}: no target in fidelity/targets/${config.style}.ts`);
    continue;
  }
  const expected = target.parts.map(({ name }) => name);
  const missing = expected.filter((name) => !entry.parts[name]);
  if (missing.length) console.warn(`${entry.slug} ${entry.state} ${entry.theme}: no capture for ${missing.join(", ")}`);
  const capture: Capture = { style: config.style, ...entry };
  const out = referenceFile(config.style, target, entry.theme, "json");
  mkdirSync(path.dirname(out), { recursive: true });
  writeFileSync(out, `${JSON.stringify(capture, null, 2)}\n`);
  written++;
}
console.log(`wrote ${written} references for ${config.style}`);
