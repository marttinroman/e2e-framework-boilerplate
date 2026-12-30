import { expect, test } from '@components/TestFixture';

test.describe('Authenticated Session Reuse (storageState)', () => {
  test.use({ storageState: '.auth/user.json' });

  test('opens demo app already signed in without repeating login flow', async ({ page, ctx }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('status')).toContainText(`Welcome, ${ctx.config.testUserEmail}`);
  });
});
