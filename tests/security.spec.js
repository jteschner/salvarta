import { readFileSync } from 'node:fs';
import { test as raw } from '@playwright/test';
import { test, expect, tile, toPrint, APP, WIN } from './helpers.js';

const html = readFileSync(new URL(APP), 'utf8');

raw('the file loads nothing from outside and has a strict policy', () => {
  const csp = html.match(/Content-Security-Policy" content="([^"]+)"/)[1];
  expect(csp).toContain("default-src 'none'");
  expect(csp).toMatch(/script-src 'sha256-[A-Za-z0-9+/=]+';/);
  expect(csp).not.toMatch(/script-src[^;]*unsafe|https?:|\*/);
  expect(html).not.toMatch(/<(script|img|iframe|object|embed|audio|video|source)\b[^>]*\ssrc=/i);
  expect(html).not.toMatch(/@import|\burl\((?!["']?data:)/);
});

raw('the browser blocks foreign scripts and every connection', async ({ page }) => {
  await page.goto(APP);
  const result = await page.evaluate(async () => {
    const s = document.createElement('script'); s.textContent = 'window.injected = 1'; document.body.append(s);
    const d = document.createElement('div'); d.innerHTML = '<img src="data:image/png,x" onerror="window.handler = 1">'; document.body.append(d);
    let net = 'blocked';
    try { await fetch('https://example.com/?secret'); net = 'open'; } catch { /* expected */ }
    await new Promise(r => setTimeout(r, 300));
    return [window.injected, window.handler, net];
  });
  expect(result).toEqual([undefined, undefined, 'blocked']);
});

test('input is never read as HTML', async ({ app }) => {
  const evil = '<img src=x onerror=alert(1)>';
  await tile(app, 'other');
  await app.locator('#s2 details').last().evaluate(d => { d.open = true; });
  await app.locator('#key').fill(evil);
  for (const f of ['#name', '#guide', '#id', '#date']) await app.locator(f).fill(evil.slice(0, f === '#date' ? 20 : 50));
  await expect(app.locator('#view .c-name')).toHaveText(evil);
  await expect(app.locator('#view img')).toHaveCount(0);
});

test('nothing is stored', async ({ app }) => {
  await toPrint(app);
  // file:// pages may refuse storage access altogether, which is fine too
  const kept = await app.evaluate(() => { try { return [document.cookie, localStorage.length, sessionStorage.length]; } catch { return ['', 0, 0]; } });
  expect(kept).toEqual(['', 0, 0]);
  await app.reload();
  await expect(app.locator('#key')).toHaveValue('');
});

test('starting over removes every trace of the input', async ({ app }) => {
  await tile(app, 'win');
  await app.locator('#key').fill(WIN.replace('720885', '702702'));
  await app.locator('#name').fill('SecretName');
  await app.locator('#next').click();
  await app.locator('#cover').check();
  await app.locator('#owner').fill('SecretOwner');
  await app.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  for (const box of await app.locator('#checks input').all()) await box.check();
  await app.locator('#restart').click();
  const rest = await app.evaluate(() => document.body.textContent.replace(document.querySelector('script').textContent, '') + [...document.querySelectorAll('input,textarea')].map(e => e.value).join('|'));
  for (const secret of ['SecretName', 'SecretOwner', '702702']) expect(rest).not.toContain(secret);
  await expect(app.locator('#key')).toHaveValue('');
  await expect(app.locator('#out')).toBeEmpty();
});

test('text fields do not hand their content to spell checkers or form history', async ({ app }) => {
  const open = await app.locator('input[type=text], textarea').evaluateAll(l => l.filter(e => e.getAttribute('spellcheck') !== 'false' || e.getAttribute('autocomplete') !== 'off').map(e => e.id));
  expect(open).toEqual([]);
});
