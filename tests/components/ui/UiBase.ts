import type { Locator, Page } from '@playwright/test';
import { TestContext } from '@components/TestContext';
import { expect } from '@playwright/test';

export class UiBase extends TestContext {
  protected readonly page: Page;

  constructor(page: Page) {
    super();
    this.page = page;
  }

  async gotoPath(path = '/'): Promise<void> {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    await this.page.goto(normalizedPath, { waitUntil: 'domcontentloaded' });
  }

  async fillField(locator: Locator, value: string): Promise<void> {
    await expect(locator).toBeVisible();
    await locator.fill(value);
  }

  async clickElement(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
    await expect(locator).toBeEnabled();
    await locator.click();
  }
}
