import { AuthSteps } from '@components/steps/AuthSteps';
import { expect, test } from '@components/TestFixture';

test.describe('KATA Reusable Steps Module', () => {
  test('uses AuthSteps to establish authenticated state before test assertions', async ({ ui, ctx, page }) => {
    const authSteps = new AuthSteps(ui);

    await authSteps.signInAsValidUser({
      email: ctx.config.testUserEmail,
      password: ctx.config.testUserPassword,
    });

    await expect(page).toHaveTitle(/E2E Framework Boilerplate/);
    await expect(page.getByRole('heading', { name: 'Demo Login' })).toBeVisible();
  });

  test('uses AuthSteps for negative login equivalence partition', async ({ ui, ctx, page }) => {
    const authSteps = new AuthSteps(ui);

    await authSteps.attemptInvalidSignIn({
      email: ctx.faker.internet.email(),
      password: '123',
    });

    await expect(page.getByRole('alert')).toContainText('at least 8 characters');
  });
});
