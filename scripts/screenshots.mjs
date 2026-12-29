// Creates the pictures for the README. All keys in them are invented.
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const app = new URL('../salvarta.html', import.meta.url).href;
const out = n => new URL(`../docs/images/${n}.png`, import.meta.url);

const key = '123453-220000-333333-444444-555555-666666-000011-720885';
const browser = await chromium.launch();
for (const [locale, lang, name, code] of [['en-GB', 'en', 'Anna’s laptop', 'Google account'], ['de-DE', 'de', 'Laptop von Anna', 'Google-Konto']]) {
  const context = await browser.newContext({ locale, viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(app);
  const shot = n => page.screenshot({ path: fileURLToPath(out(`${lang}-${n}`)) });
  await page.locator('#tabs button').nth(2).click();
  await shot('1-choose');
  await page.locator('.tile').nth(2).click();
  await page.locator('#key').fill('k7fm-2xqp\nw9ta-c4hd\nr3ve-8nzb\ny6gu-5mks\nh2jp-t7wc\nb4xd-q9ra');
  await page.locator('#name').fill(code);
  await page.locator('#next').click();
  await page.locator('#another').click();
  await page.locator('.tile').nth(0).click();
  await page.locator('#key').fill(key);
  await page.locator('#name').fill(name);
  await page.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0); });
  await shot('2-paste');
  await page.locator('#next').click();
  await page.locator('#cover').check();
  await page.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0); });
  await shot('3-print');
  await context.close();
}
await browser.close();
