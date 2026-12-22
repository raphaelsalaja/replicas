import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { applyTheme, captureSide, fileOf, matchDir, referenceFile, resultsDir, themesOf } from "../lib/capture.ts";
import { compare, pixels } from "../lib/diff.ts";
import type { Capture, Result, Value } from "../lib/types.ts";
import { selected } from "../targets/index.ts";

for (const config of selected()) {
  for (const target of config.targets) {
    for (const theme of themesOf(target)) {
      test(`${config.style} ${target.slug} ${target.state} ${theme}`, { tag: config.trueScale ? "@true-scale" : [] }, async ({ page }) => {
        const name = fileOf(target, theme);
        const out = path.join(resultsDir, config.style, target.slug, `${name}.json`);
        mkdirSync(path.dirname(out), { recursive: true });
        const base = { style: config.style, slug: target.slug, state: target.state, theme };

        const json = referenceFile(config.style, target, theme, "json");
        if (!existsSync(json)) {
          writeFileSync(out, JSON.stringify({ ...base, status: "missing", values: [] } satisfies Result));
          test.skip(true, `No reference capture at ${path.relative(process.cwd(), json)}`);
          return;
        }

        const reference: Capture = JSON.parse(readFileSync(json, "utf8"));
        const shot = path.join(matchDir, "fidelity/shots", config.style, target.slug, `${name}.png`);
        await applyTheme(page, config, theme, "replica");
        const rebuild = await captureSide(page, config, target, theme, "replica", shot, reference);
        const offMac = process.platform !== "darwin";
        const system = (font = "") => offMac && /^(\.SF |SF |Menlo$|Geeza Pro$|Lucida Grande$)/.test(font);
        const foreign = (value: Value) =>
          !!config.proprietaryFonts?.includes(value.reference) || (offMac && config.platform === "desktop") || system(value.reference);
        const substituted =
          offMac && Object.values(reference.parts).some((part) => config.proprietaryFonts?.includes(part?.fonts[0] ?? ""));
        const metric = (value: Value) =>
          (value.property.endsWith(" Height") && substituted) ||
          (value.property.endsWith(" ::placeholder Height") && system(reference.parts[value.property.replace(/ ::placeholder Height$/, "")]?.fonts[0]));
        const values = compare(target, reference, rebuild).map((value) =>
          (value.property.endsWith(" Rendered Font") && foreign(value)) || metric(value) ? { ...value, status: "Not Verified" as const } : value,
        );
        const result: Result = {
          ...base,
          status: values.some(({ status }) => status === "Differs") ? "differs" : "pass",
          values,
          pixels: pixels(referenceFile(config.style, target, theme, "png"), shot),
        };
        writeFileSync(out, JSON.stringify(result, null, 2));

        const differences = values
          .filter(({ status }) => status === "Differs")
          .map(({ property, reference: a, rebuild: b }) => `${property}: ${b} (reference ${a})`);
        expect.soft(differences, `${config.style} ${target.slug} ${target.state} ${theme} differs from ${reference.source}`).toEqual([]);
      });
    }
  }
}
