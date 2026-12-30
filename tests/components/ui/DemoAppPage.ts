import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { UiBase } from '@ui/UiBase';

export interface LoginCredentials {
  email: string
  password: string
}

export class DemoAppPage extends UiBase {
  // Shared locators (used across multiple ATCs)
  private readonly emailInput = () => this.page.getByLabel('Email');
  private readonly passwordInput = () => this.page.getByLabel('Password');
  private readonly submitButton = () => this.page.getByRole('button', { name: 'Sign in' });

  constructor(page: Page) {
    super(page);
  }

  /**
   * ATC: Complete valid login mini-flow and verify welcome banner.
   */
  async loginSuccessfully(credentials: LoginCredentials): Promise<void> {
    await this.gotoPath('/');
    await this.fillField(this.emailInput(), credentials.email);
    await this.fillField(this.passwordInput(), credentials.password);
    await this.clickElement(this.submitButton());

    await expect(this.page.getByRole('status')).toContainText(`Welcome, ${credentials.email}`);
  }

  /**
   * ATC: Submit invalid/empty credentials and verify validation feedback.
   */
  async loginWithInvalidCredentials(credentials: LoginCredentials): Promise<void> {
    await this.gotoPath('/');
    await this.fillField(this.emailInput(), credentials.email);
    await this.fillField(this.passwordInput(), credentials.password);
    await this.clickElement(this.submitButton());

    await expect(this.page.getByRole('alert')).toBeVisible();
  }
}
