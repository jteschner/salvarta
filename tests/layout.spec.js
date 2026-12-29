import AxeBuilder from '@axe-core/playwright';
import { test, expect, tile, WIN } from './helpers.js';

const steps = [
  async () => {},
  async p => { await tile(p, 'win'); await p.locator('#key').fill(WIN.replace('220000', '220001')); },
  async p => { await p.locator('#key').fill(WIN); await p.locator('#next').click(); await p.locator('#cover').check(); },
];

for (const scheme of ['light', 'dark']) test(`no accessibility violations (WCAG 2.2 AA, ${scheme})`, async ({ app }) => {
  test.slow();
  await app.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
  await app.reload();
  await app.locator('details').evaluateAll(l => l.forEach(d => { d.open = true; }));
  for (const go of steps) {
    await go(app);
    // axe is injected by the test driver and is not affected by the page's policy; the printed card preview is a scaled picture of the paper
    const { violations } = await new AxeBuilder({ page: app }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).exclude('#view').analyze();
    expect(violations.map(v => `${v.id}: ${v.nodes.map(n => n.target).join(' ')}`)).toEqual([]);
  }
});

test('nothing overflows from phone to desktop, in both languages', async ({ app }) => {
  test.slow();
  for (const lang of ['en', 'de']) {
    if (lang === 'de') { await app.locator('#steps button').first().click(); await app.locator('#lang').click(); }
    for (const [i, go] of steps.entries()) {
      await go(app);
      for (const width of [320, 390, 768, 1024, 1920]) {
        await app.setViewportSize({ width, height: 800 });
        expect(await app.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${lang} step ${i + 1} at ${width}px`).toBeLessThanOrEqual(0);
      }
    }
  }
});

test('the tour can be paused in mid-motion and resumed', async ({ app }) => {
  const play = app.locator('#play'), freeze = () => app.evaluate(() => [...document.querySelectorAll('.tour .b, .tour .k, .tour .line')].map(e => { const c = getComputedStyle(e); return c.opacity + c.transform + c.strokeDashoffset; }).join());
  await app.locator('#tabs button').nth(1).click();
  await app.waitForTimeout(900);
  await play.click();
  await expect(play).toContainText('Resume');
  await app.waitForTimeout(150); // pausing takes effect with the next frame
  const before = await freeze();
  await app.waitForTimeout(700);
  expect(await freeze()).toBe(before);
  await play.click();
  await expect(play).toContainText('Pause');
  await expect(play).toContainText('Play', { timeout: 6000 });
});

test('with reduced motion the tour does not start by itself', async ({ app }) => {
  await app.emulateMedia({ reducedMotion: 'reduce' });
  await app.reload();
  await app.waitForTimeout(500);
  await expect(app.locator('#play')).toContainText('Play');
});
