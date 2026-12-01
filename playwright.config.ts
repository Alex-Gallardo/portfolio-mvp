import { defineConfig } from "@playwright/test";

const port = Number(process.env.PLAYWRIGHT_PORT ?? 3100);
const baseURL = `http://127.0.0.1:${port}`;
const offlineDatabaseURL = "postgresql://test:test@127.0.0.1:1/test?connect_timeout=1";
const databaseURL = process.env.PLAYWRIGHT_DATABASE_URL || offlineDatabaseURL;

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
    command: `npm run start -- --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    // Use a disposable fixture database when testing CMS-driven sections.
    env: { DATABASE_URL: databaseURL, DIRECT_URL: databaseURL },
  },
});
