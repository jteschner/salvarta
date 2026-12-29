import { test, expect, tile, toPrint, WIN, MAC } from './helpers.js';

test('BitLocker key: counts, finds typos, completes', async ({ app }) => {
  await tile(app, 'win');
  const key = app.locator('#key'), state = app.locator('#state');
  await app.locator('#next').click();
  await expect(state).toContainText('Paste your key first');
  await key.fill('123453-22');
  await expect(app.locator('#num')).toHaveText('8');
  await expect(state).toContainText('40 digits are missing');
  await key.fill(WIN.replace('220000', '220001'));
  await expect(state).toContainText('typo in block 2');
  await expect(app.locator('#segs .err')).toHaveCount(1);
  await app.locator('#next').click();
  await expect(app.locator('#s3')).toBeHidden();
  await key.fill(WIN);
  await expect(state).toContainText('no typos found');
});

test('every example is valid and differs from the last one', async ({ app }) => {
  for (const type of ['win', 'mac', 'codes', 'pass', 'other']) {
    await tile(app, type);
    const seen = new Set();
    for (let i = 0; i < 15; i++) {
      await app.locator('#sample').click();
      seen.add(await app.locator('#key').inputValue());
      if (type === 'win' || type === 'mac') await expect(app.locator('#state')).toContainText('Complete');
    }
    expect(seen.size).toBe(15);
    expect([...seen].join()).not.toContain('undefined');
    await app.locator('#back').click();
  }
});

test('takes the key and its ID out of a whole BitLocker file', async ({ app }) => {
  await tile(app, 'win');
  await app.locator('#key').fill(`Identifier:\n01234567-89AB-CDEF-0123-456789ABCDEF\nRecovery Key:\n${WIN}\nEnd`);
  await expect(app.locator('#key')).toHaveValue(WIN);
  await expect(app.locator('#view .c-id')).toContainText('01234567-89AB-CDEF-0123-456789ABCDEF');
});

test('FileVault key: letters Apple never uses are reported', async ({ app }) => {
  await tile(app, 'mac');
  await app.locator('#key').fill(MAC.replace('2JKL', '1JKL'));
  await expect(app.locator('#state')).toContainText('block 3');
  await app.locator('#key').fill(MAC.toLowerCase());
  await expect(app.locator('#state')).toContainText('Complete');
  await expect(app.locator('#view .c-key')).toContainText('VWXY');
});

test('recognises the type and offers to switch', async ({ app }) => {
  await tile(app, 'auto');
  await app.locator('#key').fill(WIN);
  await expect(app.locator('#h2')).toContainText('Windows');
  await app.locator('#key').fill(MAC);
  await app.getByRole('button', { name: 'Switch card' }).click();
  await expect(app.locator('#h2')).toContainText('Mac');
});

test('an unusual key can be printed anyway, unchanged', async ({ app }) => {
  await tile(app, 'win');
  const odd = WIN.replace('220000', '220001');
  await app.locator('#key').fill(odd);
  await app.getByRole('button', { name: 'Print it anyway' }).click();
  await expect(app.locator('#view .c-key')).toHaveText(odd);
});

test('passwords stay exactly as typed, invisible characters are reported', async ({ app }) => {
  await tile(app, 'pass');
  const key = app.locator('#key'), state = app.locator('#state'), text = () => app.locator('#view .c-key').evaluate(e => e.textContent);
  for (const v of ['aB  3·<b>&amp;', ' lead', 'trail ', 'tab\tin', 'zero\u200bwidth']) {
    await key.fill(v);
    expect(await text()).toBe(v);
    if (v.startsWith('aB')) await expect(state).not.toContainText('invisible');
    else await expect(state).toContainText('invisible character');
  }
  await key.fill('from a file\n');
  expect(await text()).toBe('from a file');
  await expect(state).not.toContainText('invisible');
});

test('notebook, sturdy card and own size', async ({ app }) => {
  await toPrint(app);
  const mm = () => app.locator('#view .card').last().evaluate(e => [e.style.width, e.style.height]);
  expect(await mm()).toEqual(['80mm', '120mm']);
  await app.locator('#cover').check();
  await expect(app.locator('#view .card')).toHaveCount(2);
  await app.locator('[data-use=solid]').click();
  expect(await mm()).toEqual(['85.6mm', '54mm']);
  await expect(app.locator('#view .card')).toHaveCount(1);
  await app.locator('[data-use=own]').click();
  await app.locator('#size').selectOption('own');
  await app.locator('#wr').fill('300');
  await expect(app.locator('#print')).toBeDisabled();
  await app.locator('#wr').fill('100.5');
  await expect(app.locator('#print')).toBeEnabled();
  expect((await mm())[0]).toBe('100.5mm');
});

test('switching the language keeps the input', async ({ app }) => {
  await tile(app, 'win');
  await app.locator('#key').fill(WIN);
  await app.locator('#name').fill('Anna');
  await app.locator('#lang').click();
  await expect(app.locator('html')).toHaveAttribute('lang', 'de');
  await expect(app.locator('#key')).toHaveValue(WIN);
  await expect(app.locator('#name')).toHaveValue('Anna');
  await expect(app.locator('#state')).toContainText('Vollständig');
});

test('both languages contain the same texts', async ({ app }) => {
  const [de, en] = await app.evaluate(() => {
    // eslint-disable-next-line no-undef
    const texts = TEXT, keys = (o, p = '') => Object.keys(o).flatMap(k => o[k] && typeof o[k] === 'object' ? keys(o[k], `${p}${k}.`) : [p + k]);
    return [keys(texts.de), keys(texts.en)];
  });
  expect(en).toEqual(de);
});

test('works with the keyboard alone', async ({ app, browserName }) => {
  test.skip(browserName === 'webkit', 'WebKit skips buttons on Tab unless the system setting is on');
  for (let i = 0; i < 20; i++) { await app.keyboard.press('Tab'); if (await app.evaluate(() => document.activeElement.classList.contains('tile'))) break; }
  await app.keyboard.press('Enter');
  await expect(app.locator('#s2')).toBeVisible();
});

test('own picture is redrawn as a small PNG, broken files are refused', async ({ app }) => {
  await tile(app, 'win');
  await app.locator('#s2 details').last().evaluate(d => { d.open = true; });
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 20"><script>window.hacked=1</script><rect width="10" height="20" fill="blue"/></svg>';
  await app.locator('#pic').setInputFiles({ name: 'a.svg', mimeType: 'image/svg+xml', buffer: Buffer.from(svg) });
  const img = app.locator('#view .c-head img');
  await expect(img).toHaveAttribute('src', /^data:image\/png/);
  expect(await app.evaluate(() => window.hacked)).toBeUndefined();
  await app.locator('#pic').setInputFiles({ name: 'b.png', mimeType: 'image/png', buffer: Buffer.from('no picture') });
  await expect(app.locator('#picN')).toContainText('can’t be read');
});
