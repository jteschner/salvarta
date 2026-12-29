import { test as base, expect } from '@playwright/test';

export const APP = new URL('../salvarta.html', import.meta.url).href;
// Invented values. The BitLocker key only follows the public checksum rule and belongs to no device.
export const WIN = '123453-220000-333333-444444-555555-666666-000011-720885';
export const MAC = 'ABCD-EFGH-2JKL-MNOP-QRTU-VWXY';

// Every test also fails on script errors and on any request other than the file itself.
export const test = base.extend({
  app: async ({ page }, use) => {
    const errors = [], requests = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('request', r => { if (r.url() !== APP && !r.url().startsWith('data:')) requests.push(r.url()); });
    await page.goto(APP);
    await use(page);
    expect(requests, 'network requests').toEqual([]);
    expect(errors, 'script errors').toEqual([]);
  },
});
export { expect };

export const tile = (page, type) => page.locator('.tile').nth(['win', 'mac', 'codes', 'pass', 'other', 'auto'].indexOf(type)).click();
export async function toPrint(page, type = 'win', key = WIN) {
  await tile(page, type);
  await page.locator('#key').fill(key);
  await page.locator('#next').click();
  await expect(page.locator('#s3')).toBeVisible();
}
