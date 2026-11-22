import { defineConfig, devices } from "@playwright/test";

const browser = { ...devices["Desktop Chrome"], deviceScaleFactor: 2 };

export default defineConfig({
  outputDir: ".match/visual-results",
  fullyParallel: true,
  reporter: [["html", { outputFolder: ".match/visual-report", open: "never" }], ["list"]],
  expect: { toHaveScreenshot: { animations: "disabled", maxDiffPixelRatio: 0.002 } },
  use: { baseURL: "http://localhost:3000", ...browser },
  projects: [
    { name: "visual", testDir: "visual", snapshotPathTemplate: ".match/visual/{arg}{ext}" },
    { name: "capture", testDir: "fidelity/capture", timeout: 60_000, use: { ...browser, baseURL: undefined } },
    { name: "fidelity", testDir: "fidelity/diff", timeout: 60_000 },
  ],
  webServer: process.env.FIDELITY_NO_SERVER
    ? undefined
    : {
        command: process.env.CI ? "pnpm build && pnpm --filter docs start" : "pnpm dev",
        url: "http://localhost:3000",
        reuseExistingServer: !process.env.CI,
        stdout: "pipe",
        timeout: 300_000,
      },
});
