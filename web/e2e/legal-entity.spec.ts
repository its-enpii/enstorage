// @ts-nocheck
import { expect, test } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const legalEntity = 'PT ENPII DIGITAL STUDIO';
const legalOperator = 'PT ENPII DIGITAL STUDIO (enpiistudio)';
const year = new Date().getFullYear();
const locales = {
  en: `Copyright ${year} PT ENPII DIGITAL STUDIO (enpiistudio). All rights reserved.`,
  id: `Hak cipta ${year} PT ENPII DIGITAL STUDIO (enpiistudio). Seluruh hak dilindungi.`,
} as const;
const legalRoutes = ['/legal/privacy', '/legal/terms', '/legal/security'];

test.beforeEach(async ({ page, baseURL }) => {
  const localOrigin = new URL(baseURL!).origin;

  await page.route('**/*', async (route) => {
    const requestUrl = new URL(route.request().url());
    if (
      requestUrl.origin === localOrigin ||
      requestUrl.hostname === '127.0.0.1' ||
      requestUrl.hostname === 'localhost' ||
      requestUrl.protocol === 'data:' ||
      requestUrl.protocol === 'blob:'
    ) {
      await route.continue();
    } else {
      await route.abort();
    }
  });
});

async function gotoWithLocale(page: any, route: string, locale: keyof typeof locales) {
  await page.addInitScript((selectedLocale: string) => {
    window.localStorage.setItem('enstorage_locale', selectedLocale);
  }, locale);
  await page.goto(route, { waitUntil: 'domcontentloaded' });
}

test.describe('legal entity disclosure', () => {
  for (const locale of Object.keys(locales) as Array<keyof typeof locales>) {
    for (const route of legalRoutes) {
      test(`${locale} ${route} identifies the service operator`, async ({ page }) => {
        await gotoWithLocale(page, route, locale);
        await expect(page.locator('article')).toContainText(legalOperator);
      });
    }
  }

  test('public footer identifies the copyright holder in both locales', async ({ page }) => {
    for (const locale of Object.keys(locales) as Array<keyof typeof locales>) {
      await gotoWithLocale(page, '/', locale);
      await expect(page.locator('footer')).toContainText(locales[locale]);
    }
  });

  test('captures desktop and mobile legal privacy evidence', async ({ page }) => {
    mkdirSync('/artifacts', { recursive: true });
    await gotoWithLocale(page, '/legal/privacy', 'id');
    await expect(page.locator('article')).toContainText(legalEntity);

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.screenshot({ path: '/artifacts/desktop.png', fullPage: true });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: '/artifacts/mobile.png', fullPage: true });
  });
});
