import { test as base, type BrowserContext } from "@playwright/test";
import { lendBlank } from "./fingerprint.ts";

/**
 * Each test gets a page of its own in one context per worker, so the scripts, styles and fonts every fixture shares are
 * fetched and compiled once instead of 1,400 times. A test sets everything it depends on itself: the address picks the
 * style, and `applyTheme` the theme.
 */
export const test = base.extend<object, { shared: BrowserContext }>({
  shared: [
    async ({ browser }, use, { project }) => {
      const { viewport, deviceScaleFactor, baseURL, userAgent } = project.use;
      const context = await browser.newContext({ viewport, deviceScaleFactor, baseURL, userAgent });
      await lendBlank(context);
      await use(context);
      await context.close();
    },
    { scope: "worker" },
  ],
  page: async ({ shared }, use) => {
    const page = await shared.newPage();
    await use(page);
    await page.close();
  },
});
