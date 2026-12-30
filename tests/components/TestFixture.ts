import { ApiBase } from '@api/ApiBase';
import { TestContext } from '@components/TestContext';
import { test as base, expect } from '@playwright/test';
import { DemoAppPage } from '@ui/DemoAppPage';

export interface UiFixture {
  demoApp: DemoAppPage
}

export interface ApiFixture {
  client: ApiBase
}

interface CustomFixtures {
  ctx: TestContext
  ui: UiFixture
  api: ApiFixture
}

export const test = base.extend<CustomFixtures>({
  // eslint-disable-next-line no-empty-pattern
  ctx: async ({}, use) => {
    await use(new TestContext());
  },
  ui: async ({ page }, use) => {
    await use({
      demoApp: new DemoAppPage(page),
    });
  },
  api: async ({ request }, use) => {
    await use({
      client: new ApiBase(request),
    });
  },
});

export { expect };
