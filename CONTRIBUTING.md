# Contributing

You only need Node.js 24 or later.

```sh
npm ci
npx playwright install chromium firefox webkit
npm run check && npm test
```

- The app is the single file `salvarta.html`. There is no build step.
- If you change its script, run `npm run csp`. It updates the script hash in the Content Security Policy. Otherwise the browser refuses to run the script.
- Please add or adjust a test for every change in behaviour.
- **A new language** needs one more block in `TEXT` with the same keys, and a choice in the language button.
- Never use real keys, not even expired ones.

[AGENTS.md](AGENTS.md) lists the rules every change must respect.

**Releasing:** raise the version in `package.json` and `salvarta.html`, update `CHANGELOG.md`, then push a tag such as `v1.0.1`. GitHub runs all tests, creates the checksum and the signed proof of origin and publishes the release.
