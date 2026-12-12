import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

const server = process.env.PLAYWRIGHT_BASE_URL;
const baseURL = server || "http://127.0.0.1:3100";
const systemChromium = "/usr/bin/chromium";

export default defineConfig({
  testDir: "./tests",
  forbidOnly: !!process.env.CI,
  workers: 2,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL,
    browserName: "chromium",
    locale: "pt-BR",
    launchOptions: {
      executablePath:
        !process.env.CI && existsSync(systemChromium)
          ? systemChromium
          : undefined,
    },
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    actionTimeout: 8_000,
  },
  webServer: server
    ? undefined
    : {
        command: "npm run start -- --hostname 127.0.0.1 --port 3100",
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
});
