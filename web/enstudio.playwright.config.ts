// @ts-nocheck
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.ts',
  timeout: 180000,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:3197',
  },
  webServer: {
    command: 'node node_modules/next/dist/bin/next dev --hostname 127.0.0.1 --port 3197',
    url: 'http://127.0.0.1:3197/legal/privacy',
    reuseExistingServer: false,
    timeout: 240000,
    env: {
      NEXT_TELEMETRY_DISABLED: '1',
    },
  },
});
