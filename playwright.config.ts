import { defineConfig, devices } from "@playwright/test";

const staticPreview = process.env.STORYBOOK_STATIC === "1";
const storybookUrl = `http://127.0.0.1:${staticPreview ? 6012 : 6006}`;

export default defineConfig({
  testDir: "./tests",
  use: { ...devices["Desktop Chrome"], baseURL: storybookUrl },
  webServer: {
    command: staticPreview
      ? "npm exec -- vite preview --outDir storybook-static --host 127.0.0.1 --port 6012 --strictPort"
      : "npm run storybook -- --ci --exact-port --host 127.0.0.1",
    url: `${storybookUrl}/iframe.html`,
    env: { CI: "true" },
    timeout: 120_000,
    reuseExistingServer: !staticPreview && !process.env.CI,
  },
});
