import type { PlaywrightTestConfig } from "@playwright/test";

const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;

const config: PlaywrightTestConfig = {
  timeout: 60_000,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run dev",
    port: PORT,
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      PORT: String(PORT),
      HOST: "127.0.0.1",
      HOSTNAME: "127.0.0.1",
    },
  },
  testDir: "tests/e2e",
};

export default config;
