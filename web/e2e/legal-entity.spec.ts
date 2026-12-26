import { expect, test } from '@playwright/test';

const legalEntity = 'PT ENPII DIGITAL STUDIO';

test.describe('legal entity disclosure', () => {
  for (const route of ['/legal/privacy', '/legal/terms', '/legal/security']) {
    test(`${route} identifies the service operator`, async ({ page }) => {
      await page.goto(route);
      await expect(page.getByText(legalEntity, { exact: false }).first()).toBeVisible();
    });
  }

  test('public footer identifies the copyright holder', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText(legalEntity, { exact: false }).last()).toBeVisible();
  });
});
