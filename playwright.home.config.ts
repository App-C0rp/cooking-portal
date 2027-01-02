import { defineConfig, devices } from "@playwright/test";

const appUrl = "http://127.0.0.1:3015";
const fixtureUrl = "http://127.0.0.1:3016";

export default defineConfig({
  testDir: "./tests/features",
  testMatch: ["home.e2e.ts", "recipe-detail.e2e.ts", "explore.e2e.ts"],
  // The suites share one fixture server with a mutable scenario and request log.
  workers: 1,
  use: { ...devices["Desktop Chrome"], baseURL: appUrl },
  webServer: [
    {
      command: "node tests/features/home-api-fixture.mjs",
      url: `${fixtureUrl}/_health`,
    },
    {
      command: "node tests/features/start-home-dev.mjs",
      url: appUrl,
      gracefulShutdown: { signal: "SIGTERM", timeout: 5_000 },
      env: {
        COOKING_API_BASE_URL: `${fixtureUrl}/api/v1`,
        COOKING_SITE_URL: "https://cooking.example",
      },
      timeout: 120_000,
    },
  ],
});
