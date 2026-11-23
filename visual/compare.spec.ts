import { readdirSync } from "node:fs";
import { expect, test } from "@playwright/test";

const slugs = readdirSync("apps/docs/demos").map((file) => file.replace(/\.tsx$/, ""));

for (const theme of ["light", "dark"]) {
  for (const slug of slugs) {
    test(`${slug} ${theme}`, async ({ page, context, baseURL }) => {
      await context.addCookies([{ name: "theme", value: theme, url: baseURL }]);
      await page.goto(`/components/${slug}/compare`);
      await page.evaluate(() => document.fonts.ready);

      for (const scope of await page.locator(".style-scope").all()) {
        const style = await scope.getAttribute("data-style");
        await expect.soft(scope).toHaveScreenshot(`${style}/${slug}-${theme}.png`);
      }
    });
  }
}
