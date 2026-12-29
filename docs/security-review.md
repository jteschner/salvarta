# Security review

**Version:** 1.0.0 · **Date:** December 2026 · **Type:** self-review

This review was done during development by the author together with an AI assistant (Claude by Anthropic): reading the whole script, static checks and automated tests in several browsers. **It is not an independent audit.** Everything below can be checked with the file and the tests in this repository.

## What is protected

The key a person types in. It should appear on their paper, exactly as entered, and nowhere else.

| Threat | Protection | Checked by |
|---|---|---|
| The page sends the key somewhere | Content Security Policy `default-src 'none'`: the browser blocks every connection. No links, no forms, no external files | `security.spec.js`; every test fails on any request |
| Foreign code runs in the page | `script-src` allows exactly one script by its SHA-256 hash. No libraries. No event handler attributes | `security.spec.js`, `npm run check` |
| Input is executed as code | Input is written only with `textContent` and `value`. The few uses of `innerHTML` contain only fixed texts and icons from the file | `security.spec.js`, CodeQL |
| A chosen picture contains active content | It is loaded as an image, where scripts don't run, and redrawn as PNG. This also removes metadata | `flow.spec.js` |
| The key stays behind | No cookies, no storage, no form history, no spell check. "Start over" clears page, fields and print area | `security.spec.js`, ESLint bans the interfaces |
| The card is wrong | Checksum of BitLocker blocks, characters Apple never uses, warning about invisible characters, print blocked if something doesn't fit, check line of 100 mm | `flow.spec.js`, `print.spec.js` |
| The download was tampered with | SHA-256 checksum and signed build provenance for every release. Build steps are pinned to exact versions | `release.yml` |

## Findings in this review

| # | Finding | Severity | Status |
|---|---|---|---|
| 1 | Spaces at the beginning or end of a password were dropped without notice, so the card could be wrong | High | Fixed: text is kept exactly, invisible characters are reported |
| 2 | The policy allowed any inline script (`'unsafe-inline'`) | Medium | Fixed: one script, allowed by hash, `base-uri 'none'` added |
| 3 | Two text fields allowed the browser's spell check. With some browser settings it sends text to the vendor | Medium | Fixed: turned off in all fields |
| 4 | The print area was cleared on `afterprint`, which Safari on iOS can fire too early. The print could be empty | Medium | Fixed: cleared when leaving the step |
| 5 | Example keys came from `Math.random()`. Someone might use an example as a real password | Low | Fixed: cryptographic random source |
| 6 | The random numbers for example keys were slightly uneven (found by CodeQL) | Low | Fixed: values are drawn again instead of using a remainder |
| 7 | The project's own check script recognised script elements imprecisely (found by CodeQL). Not part of the app | Low | Fixed |
| 8 | The label of the language button did not match its visible text for screen readers and voice control | Low | Fixed |

## Known limits

- **An infected computer or a browser extension with access to pages** can read the key. A web page can't prevent that.
- **Printers and print queues** may keep a copy. "Save as PDF" creates a file with the key.
- **The clipboard** still holds the key after pasting. Copy something else afterwards.
- **Memory:** JavaScript can't reliably wipe memory. Close the window when you're done.
- **Styles are allowed inline** (`style-src 'unsafe-inline'`) because the layout is calculated in millimetres. Styles can't load anything either, since all sources are blocked.
- **FileVault keys have no public checksum.** Salvarta finds wrong characters and lengths, but not every typo. Always compare the printed card.
- **The card itself is the key.** Whoever finds it can use it.
