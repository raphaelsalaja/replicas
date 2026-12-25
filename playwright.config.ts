import { defineConfig, devices } from "@playwright/test";

const browser = {
  ...devices["Desktop Chrome"],
  deviceScaleFactor: 2,
};

// A docs server that is already running, so nothing builds or compiles for this run.
const server = process.env.FIDELITY_URL;
const url = server ?? "http://localhost:3000";

// The diff only opens fixtures, and prerendering every docs page takes minutes. The workflow's docs job builds the whole site.
const fixtures = "FIXTURES_ONLY=1 pnpm --filter docs build --debug-build-paths='app/[style]/fixture/**,app/styles/**'";

export default defineConfig({
  outputDir: ".match/visual-results",
  fullyParallel: true,
  reporter: [["html", { outputFolder: ".match/visual-report", open: "never" }], ["list"]],
  expect: { toHaveScreenshot: { animations: "disabled", maxDiffPixelRatio: 0.002 } },
  use: { baseURL: url, ...browser },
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
  webServer: server
    ? undefined
    : {
        command: process.env.CI ? `${fixtures} && FIXTURES_ONLY=1 pnpm --filter docs start` : "pnpm dev",
        // A build of only the fixtures has no home page to wait for.
        url: `${url}/styles/linear.css`,
        reuseExistingServer: !process.env.CI,
        stdout: "pipe",
        timeout: 600_000,
      },
});
