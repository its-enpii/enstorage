// @ts-nocheck
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: 'legal-entity.spec.ts',
  use: {
    baseURL: 'http://127.0.0.1:3197',
  },
  webServer: {
    command: 'npm run dev -- --port 3197',
    url: 'http://127.0.0.1:3197',
    reuseExistingServer: true,
  },
});
