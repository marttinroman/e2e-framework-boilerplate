import type { UiFixture } from '@components/TestFixture';
import type { LoginCredentials } from '@ui/DemoAppPage';

/**
 * Reusable KATA Steps module for authentication preconditions.
 *
 * Orchestrates atomic Page Object ATCs without violating the KATA rule
 * that an ATC must never invoke another ATC directly.
 */
export class AuthSteps {
  private readonly ui: UiFixture;

  constructor(ui: UiFixture) {
    this.ui = ui;
  }

  /**
   * Precondition: Authenticate a user with valid credentials via DemoAppPage.
   */
  async signInAsValidUser(credentials: LoginCredentials): Promise<void> {
    await this.ui.demoApp.loginSuccessfully(credentials);
  }

  /**
   * Precondition: Exercise invalid login feedback flow for negative-path tests.
   */
  async attemptInvalidSignIn(credentials: LoginCredentials): Promise<void> {
    await this.ui.demoApp.loginWithInvalidCredentials(credentials);
  }
}
