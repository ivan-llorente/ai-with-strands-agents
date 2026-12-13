import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
const url = "http://127.0.0.1:3114";
export default defineConfig({
  testDir: "tests",
  timeout: 60000,
  use: {
    baseURL: process.env.BASE_URL || url,
    launchOptions: {
      executablePath:
        process.env.CHROMIUM ||
        (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    },
  },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command:
          "node node_modules/@aws-amplifygen3/deployment-manifest/dist/cjs/emulator/hosting-emulator.js --output-dir .amplify --port 3114",
        url,
      },
});
