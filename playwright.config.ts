import { defineConfig, devices } from "@playwright/test";

const browser = {
  ...devices["Desktop Chrome"],
  deviceScaleFactor: 2,
};

export default defineConfig({
  outputDir: ".match/visual-results",
  fullyParallel: true,
  reporter: [["html", { outputFolder: ".match/visual-report", open: "never" }], ["list"]],
  expect: { toHaveScreenshot: { animations: "disabled", maxDiffPixelRatio: 0.002 } },
  use: { baseURL: "http://localhost:3000", ...browser },
  projects: [
    { name: "visual", testDir: "visual", snapshotPathTemplate: ".match/visual/{arg}{ext}" },
    { name: "fidelity", testDir: "fidelity/diff", timeout: 60_000, grepInvert: /@true-scale/ },
    {
      name: "fidelity-true-scale",
      testDir: "fidelity/diff",
      timeout: 60_000,
      grep: /@true-scale/,
      use: { ...browser, launchOptions: { args: ["--force-device-scale-factor=2"] } },
    },
  ],
  webServer: {
    command: process.env.CI ? "pnpm build && pnpm --filter docs start" : "pnpm dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    stdout: "pipe",
    timeout: 600_000,
  },
});
