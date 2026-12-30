import type { ReporterDescription } from '@playwright/test';
import { defineConfig, devices } from '@playwright/test';

const isCI = Boolean(process.env.CI);
const enableBlob = isCI || process.env.PLAYWRIGHT_BLOB === '1';
const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:4173';
const useBuiltInDemoApp = baseURL.startsWith('http://127.0.0.1:4173');
const defaultTimeout = Number(process.env.DEFAULT_TIMEOUT_MS ?? 30_000);

const reporters: ReporterDescription[] = [
  ['list'],
  ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ['allure-playwright', { resultsDir: 'allure-results' }],
];

if (enableBlob) {
  reporters.push(['blob', { outputDir: 'blob-report' }]);
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  timeout: defaultTimeout,
  expect: {
    timeout: 5_000,
    toHaveScreenshot: {
      animations: 'disabled',
      maxDiffPixelRatio: 0.02,
    },
  },
  reporter: reporters,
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
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium',
      testMatch: /e2e\/.*\.spec\.ts/,
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      testMatch: /e2e\/.*\.spec\.ts/,
      dependencies: ['setup'],
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      testMatch: /e2e\/.*\.spec\.ts/,
      dependencies: ['setup'],
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'api',
      testMatch: /integration\/.*\.spec\.ts/,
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
