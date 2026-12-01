import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";
const offlineDatabaseURL = "postgresql://test:test@127.0.0.1:1/test?connect_timeout=1";

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL,
    colorScheme: "light",
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3100",
    url: baseURL,
    // Public pages use their built-in fallback content during browser tests.
    env: { DATABASE_URL: offlineDatabaseURL, DIRECT_URL: offlineDatabaseURL },
  },
});
