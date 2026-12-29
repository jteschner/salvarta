# Notes for coding agents

Salvarta is one file, `salvarta.html`, with styles, texts (German and English) and script. Everything else is documentation and tooling. To help someone *use* the app, read [llms.txt](llms.txt).

Rules that must hold:

- The app stays one file without libraries, network access or storage. Do not loosen the Content Security Policy.
- User input reaches the page only through `textContent`, `value` or a redrawn PNG, never through `innerHTML`.
- Printed text must equal the input exactly. If something can't be shown, say so instead of changing it.
- Every text exists in both languages under the same key in `TEXT`.
- Millimetres on paper are the contract: cards keep their size, the check line is 100 mm.
- Only invented keys in code, tests, issues and pictures.

After changing the script run `npm run csp` (updates the policy hash), then `npm run check` and `npm test`. After visible changes run `npm run screenshots`.
