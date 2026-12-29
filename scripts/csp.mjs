// Keeps the script hash in the Content Security Policy in step with the script.
// node scripts/csp.mjs          check only, exits with 1 on a mismatch
// node scripts/csp.mjs --write  update the hash after a change
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../salvarta.html', import.meta.url);
const html = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const count = html.toLowerCase().split('<script').length - 1;
const start = html.indexOf('<script>') + '<script>'.length, end = html.indexOf('</script>', start);
if (count !== 1 || start < '<script>'.length || end < 0) throw new Error(`Expected exactly one plain <script> element, found ${count}`);
const hash = `sha256-${createHash('sha256').update(html.slice(start, end)).digest('base64')}`;
const found = html.match(/script-src '([^']+)'/)?.[1];

if (process.argv.includes('--write')) {
  writeFileSync(file, html.replace(/script-src '[^']+'/, `script-src '${hash}'`));
  console.log(`CSP hash written: ${hash}`);
} else if (found !== hash) {
  console.error(`CSP hash is out of date.\n  in file:  ${found}\n  expected: ${hash}\nRun: npm run csp`);
  process.exit(1);
} else console.log('CSP hash matches the script.');
