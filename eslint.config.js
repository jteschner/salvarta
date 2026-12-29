// Lints the script inside salvarta.html without an extra plugin: the processor hands the script to ESLint and shifts line numbers back.
let offset = 0;
const inline = {
  processors: {
    script: {
      preprocess(text) {
        const start = text.indexOf('<script>') + '<script>'.length;
        offset = text.slice(0, start).split('\n').length - 1;
        return [{ text: text.slice(start, text.indexOf('</script>', start)), filename: 'app.js' }];
      },
      postprocess: lists => lists.flat().map(m => ({ ...m, line: m.line + offset, endLine: m.endLine && m.endLine + offset })),
    },
  },
};
const rules = {
  'no-undef': 'error', 'no-unused-vars': 'error', 'no-redeclare': 'error', 'no-var': 'error', 'prefer-const': ['error', { destructuring: 'all' }], eqeqeq: ['error', 'always', { null: 'ignore' }],
  'no-eval': 'error', 'no-implied-eval': 'error', 'no-new-func': 'error', 'no-script-url': 'error', 'no-unsafe-finally': 'error', 'no-unreachable': 'error', 'no-dupe-keys': 'error', 'no-irregular-whitespace': 'error', 'no-misleading-character-class': 'error',
};
const names = list => Object.fromEntries(list.split(' ').map(n => [n, 'readonly']));
export default [
  { ignores: ['node_modules/', 'test-results/', 'playwright-report/'] },
  { files: ['salvarta.html'], plugins: { inline }, processor: 'inline/script' },
  {
    files: ['salvarta.html/app.js'],
    languageOptions: { sourceType: 'script', globals: names('window document navigator matchMedia crypto performance setTimeout clearTimeout scrollTo Event FileReader Image IntersectionObserver') },
    rules: {
      ...rules,
      // The app must stay offline and must not store anything.
      'no-restricted-globals': ['error', 'fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'localStorage', 'sessionStorage', 'indexedDB', 'caches'],
      'no-restricted-properties': ['error', { object: 'document', property: 'cookie' }, { object: 'document', property: 'write' }, { object: 'navigator', property: 'sendBeacon' }, { object: 'Math', property: 'random' }],
    },
  },
  { files: ['**/*.js', '**/*.mjs'], ignores: ['salvarta.html/**'], languageOptions: { globals: names('process console URL Buffer document window getComputedStyle Event fetch setTimeout localStorage sessionStorage') }, rules },
];
