import { defineConfig, devices } from '@playwright/test';

const isCI = Boolean(process.env.CI);
const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:4173';
const useBuiltInDemoApp = baseURL.startsWith('http://127.0.0.1:4173');
const defaultTimeout = Number(process.env.DEFAULT_TIMEOUT_MS ?? 30_000);

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  timeout: defaultTimeout,
  expect: {
    timeout: 5_000,
  },
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  webServer: useBuiltInDemoApp
    ? {
        command: 'bun run tests/utils/demoServer.ts',
        url: 'http://127.0.0.1:4173/health',
        reuseExistingServer: !isCI,
        timeout: 15_000,
      }
    : undefined,
});
