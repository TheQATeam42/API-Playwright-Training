import { defineConfig, devices } from "@playwright/test";
import { EnvironmentConfig } from "./src/utils/parseEnv.util";
import Timeouts from "./src/utils/timeouts.util";

export default defineConfig({
  testDir: "./src/tests",
  timeout: Timeouts.TESTS_PROJECT_TIMEOUT,
  expect: {
    timeout: Timeouts.ASSERTION_PROJECT_TIMEOUT,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [["html"], ["list"]],

  use: {
    baseURL: EnvironmentConfig.url || "https://jsonplaceholder.typicode.com",

    extraHTTPHeaders: {
      "Content-type": "application/json; charset=UTF-8",
      Accept: "application/json",
    },

    trace: "on-first-retry",
  },

  projects: [
    {
      name: "api-tests",
      testMatch: /.*\.api\.spec\.ts/,
    },
  ],
});
