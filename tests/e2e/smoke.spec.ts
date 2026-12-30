import { expect, test } from '@components/TestFixture';

test.describe('E2E Smoke Suite (KATA 5-Layer Architecture)', () => {
  test('signs in with valid credentials and shows welcome status', async ({ ui, ctx }) => {
    await ui.demoApp.loginSuccessfully({
      email: ctx.config.testUserEmail,
      password: ctx.config.testUserPassword,
    });
  });

  test('shows validation alert for invalid credentials (equivalence partition)', async ({ ui, ctx }) => {
    await ui.demoApp.loginWithInvalidCredentials({
      email: ctx.faker.internet.email(),
      password: '123',
    });
  });

  test('responds healthy from built-in API health endpoint', async ({ api }) => {
    const response = await api.client.get('/health');
    expect(response.ok()).toBeTruthy();
    const payload = (await response.json()) as { success: boolean, status: string };
    expect(payload.success).toBe(true);
    expect(payload.status).toBe('ok');
  });
});
