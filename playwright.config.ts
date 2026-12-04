import { defineConfig } from "@playwright/test";

const url = "http://127.0.0.1:4171";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL: url, viewport: { width: 1120, height: 540 } },
  projects: [
    { name: "Chromium", use: { browserName: "chromium" } },
    { name: "Firefox", use: { browserName: "firefox" } },
    { name: "WebKit", use: { browserName: "webkit" } },
  ],
  webServer: {
    command: "npm run dev -- --port 4171 --strictPort",
    url: `${url}/demo/`,
  },
});
