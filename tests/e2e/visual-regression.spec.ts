import { expect, test } from '@components/TestFixture';

test.describe('Visual Regression (toHaveScreenshot)', () => {
  test('demo login page matches visual baseline @visual', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Visual baseline is maintained on Chromium for deterministic CI diffs.');

    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: 'Demo Login' })).toBeVisible();

    await expect(page).toHaveScreenshot('demo-login.png', {
      fullPage: true,
    });
  });
});
