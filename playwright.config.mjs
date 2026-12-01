import fs from "node:fs";
import { defineConfig } from "@playwright/test";

const LOCAL_CACHED_CHROME =
  "/home/admin/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome";

const launchOptions = fs.existsSync(LOCAL_CACHED_CHROME)
  ? { executablePath: LOCAL_CACHED_CHROME }
  : {};

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30_000,
  fullyParallel: true,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:4329",
    headless: true,
    launchOptions,
  },
  webServer: {
    command: "./node_modules/.bin/astro preview --host 127.0.0.1 --port 4329",
    url: "http://127.0.0.1:4329/historia-technologii",
    reuseExistingServer: !process.env.CI,
    timeout: 20_000,
  },
});
