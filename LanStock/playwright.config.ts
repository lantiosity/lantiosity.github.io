import { defineConfig } from '@playwright/test';

const remoteUrl = process.env.SITE_URL;

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list']],
  use: {
    baseURL: remoteUrl || 'http://127.0.0.1:4173',
    channel: 'chrome',
    headless: true,
    reducedMotion: 'reduce',
    trace: 'retain-on-failure'
  },
  webServer: remoteUrl
    ? undefined
    : {
        command: 'pnpm run preview',
        url: 'http://127.0.0.1:4173',
        reuseExistingServer: true,
        timeout: 60_000
      }
});
