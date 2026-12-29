import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 5,
  timeout: 30000,
  reporter: process.env.CI ? [['github'], ['list']] : [['line']],
  use: { locale: 'en-GB', viewport: { width: 1280, height: 860 } },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
    { name: 'iphone', testMatch: /flow|layout/, use: { ...devices['iPhone 15'], locale: 'en-GB' } },
  ],
});
