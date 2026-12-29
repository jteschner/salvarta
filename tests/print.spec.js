import { test, expect, tile, toPrint, WIN } from './helpers.js';

const MM = 96 / 25.4;
const formats = { heft: [80, 120], a7: [74, 105], a6: [148, 105], bank: [85.6, 54] };

test('cards print at their true size, do not overlap and stay above the ruler', async ({ app }) => {
  await toPrint(app);
  await app.locator('#another').click();
  await toPrint(app, 'codes', 'aaaa-1111\nbbbb-2222\ncccc-3333');
  await app.locator('[data-use=own]').click();
  await app.locator('#cover').check();
  await app.emulateMedia({ media: 'print' });
  for (const paper of ['a4', 'letter']) for (const [name, [w, h]] of Object.entries(formats)) {
    await app.emulateMedia({ media: 'screen' });
    await app.locator(`#${paper}`).click();
    await app.locator('#size').selectOption(name);
    await app.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    await app.emulateMedia({ media: 'print' });
    const sheets = await app.evaluate(() => [...document.querySelectorAll('#out .sheet')].map(s => {
      const box = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; };
      return { sheet: box(s), ruler: box(s.querySelector('.ruler')), cards: [...s.querySelectorAll('.card')].map(box) };
    }));
    expect(sheets.flatMap(s => s.cards)).toHaveLength(3);
    for (const { sheet, ruler, cards } of sheets) {
      expect((ruler[2] - ruler[0]) / MM).toBeCloseTo(100, 0);
      cards.forEach((c, i) => {
        expect(Math.abs((c[2] - c[0]) / MM - w)).toBeLessThan(.3);
        expect(Math.abs((c[3] - c[1]) / MM - h)).toBeLessThan(.3);
        expect(c[2]).toBeLessThanOrEqual(sheet[2]);
        expect(c[3]).toBeLessThanOrEqual(ruler[1] + 1);
        for (const o of cards.slice(i + 1)) expect(c[0] < o[2] - 1 && o[0] < c[2] - 1 && c[1] < o[3] - 1 && o[1] < c[3] - 1).toBe(false);
      });
    }
  }
});

test('Ctrl+P prints no key before step 3 or while something does not fit', async ({ app }) => {
  const printed = async () => { await app.evaluate(() => window.dispatchEvent(new Event('beforeprint'))); return app.locator('#out').textContent(); };
  await tile(app, 'win');
  await app.locator('#key').fill(WIN);
  expect(await printed()).toContain('finish all three steps');
  await app.locator('#next').click();
  expect(await printed()).toContain('720885');
  await app.locator('[data-use=own]').click();
  await app.locator('#size').selectOption('own');
  await app.locator('#wr').fill('45');
  await app.locator('#hr').fill('45');
  await expect(app.locator('#stop')).toBeVisible();
  expect(await printed()).not.toContain('720885');
});

test('the print area survives an early afterprint event (Safari on iOS)', async ({ app }) => {
  await app.evaluate(() => { window.print = () => window.dispatchEvent(new Event('afterprint')); });
  await toPrint(app);
  await app.locator('#print').click();
  await expect(app.locator('#out')).toContainText('720885');
});

test('PDF has one page per sheet', async ({ app, browserName }) => {
  test.skip(browserName !== 'chromium', 'only Chromium can create a PDF here');
  await toPrint(app);
  const pages = async () => (await app.pdf({ preferCSSPageSize: true })).toString('latin1').match(/\/Type\s*\/Page\b/g).length;
  expect(await pages()).toBe(1);
  await app.locator('[data-use=own]').click();
  await app.locator('#size').selectOption('a6');
  await app.locator('#cover').check();
  expect(await pages()).toBe(1);
});
