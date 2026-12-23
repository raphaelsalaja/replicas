import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const slugs = readdirSync("apps/docs/demos").map((file) => file.replace(/\.tsx$/, ""));
const styles = readdirSync("packages").filter((id) => id !== "ui");
const has = Object.fromEntries(styles.map((id) => [id, JSON.parse(readFileSync(`packages/${id}/fidelity.json`, "utf8"))]));

for (const theme of ["light", "dark"]) {
  for (const slug of slugs) {
    test(`${slug} ${theme}`, async ({ page, context, baseURL }) => {
      for (const style of styles.filter((id) => slug in has[id])) {
        await context.addCookies([
          { name: "theme", value: theme, url: baseURL },
          { name: "style", value: style, url: baseURL },
        ]);
        await page.goto(`/fixture/${slug}?page`);
        await page.evaluate(() => document.fonts.ready);
        await expect.soft(page.locator("#demo .demo-stage")).toHaveScreenshot(`${style}/${slug}-${theme}.png`);
      }
    });
  }
}
