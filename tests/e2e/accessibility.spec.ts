import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@components/TestFixture';

test.describe('Accessibility Compliance (WCAG 2.1 A/AA)', () => {
  test('demo login page has zero critical or serious axe violations', async ({ page }, testInfo) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    await testInfo.attach('axe-results.json', {
      body: JSON.stringify(results, null, 2),
      contentType: 'application/json',
    });

    const blockingViolations = results.violations.filter(
      violation => violation.impact === 'critical' || violation.impact === 'serious',
    );

    expect(
      blockingViolations,
      `Found blocking WCAG violations: ${blockingViolations.map(v => `${v.id} (${v.impact})`).join(', ')}`,
    ).toHaveLength(0);
  });
});
