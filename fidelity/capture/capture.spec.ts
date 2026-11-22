import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { applyTheme, captureSide, matchDir, referenceFile, themesOf } from "../lib/capture.ts";
import { selected } from "../targets/index.ts";

for (const config of selected().filter(({ platform }) => platform === "web")) {
  test.describe(config.style, () => {
    const session = path.join(matchDir, "fidelity/auth", `${config.style}.json`);
    if (config.auth && existsSync(session)) test.use({ storageState: session });

    for (const target of config.targets) {
      for (const theme of themesOf(target)) {
        test(`${target.slug} ${target.state} ${theme}`, async ({ page }) => {
          test.skip(Boolean(config.auth) && !existsSync(session), `No login session at ${session}`);
          await applyTheme(page, config, theme, "reference");
          const capture = await captureSide(page, config, target, theme, "reference", referenceFile(config.style, target, theme, "png"));
          const missing = Object.entries(capture.parts).flatMap(([name, part]) => (part ? [] : [name]));
          expect(missing, "parts not found in the reference").toEqual([]);
          writeFileSync(referenceFile(config.style, target, theme, "json"), `${JSON.stringify(capture, null, 2)}\n`);
        });
      }
    }
  });
}
