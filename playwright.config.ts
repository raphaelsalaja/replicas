import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "visual",
  snapshotPathTemplate: ".match/visual/{arg}{ext}",
  outputDir: ".match/visual-results",
  fullyParallel: true,
  reporter: [["html", { outputFolder: ".match/visual-report", open: "never" }]],
  expect: { toHaveScreenshot: { animations: "disabled", maxDiffPixelRatio: 0.002 } },
  use: { baseURL: "http://localhost:3000", ...devices["Desktop Chrome"], deviceScaleFactor: 2 },
  webServer: { command: "pnpm dev", url: "http://localhost:3000", reuseExistingServer: true },
});
