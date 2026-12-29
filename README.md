<p align="center"><img src="docs/images/logo.svg" width="88" alt=""></p>
<h1 align="center">Salvarta</h1>
<p align="center"><b>Your emergency key on paper.</b><br>Print recovery keys, backup codes and your master password on small cards. Offline, in one file.</p>
<p align="center">
  <a href="https://github.com/jteschner/salvarta/releases/latest/download/salvarta.html"><b>Download salvarta.html</b></a> · <a href="README.de.md">Deutsch</a>
</p>
<p align="center">
  <a href="https://github.com/jteschner/salvarta/actions/workflows/test.yml"><img src="https://github.com/jteschner/salvarta/actions/workflows/test.yml/badge.svg" alt="Tests"></a>
  <a href="https://github.com/jteschner/salvarta/actions/workflows/codeql.yml"><img src="https://github.com/jteschner/salvarta/actions/workflows/codeql.yml/badge.svg" alt="CodeQL"></a>
</p>

![Start screen with a short tour of the five steps](docs/images/en-1-choose.png)

## Why

If your computer breaks or you forget a password, a recovery key is often the only way back to your data. Stored only on that computer, it is gone exactly when you need it. Salvarta turns it into a clean paper card with checked blocks and short emergency instructions, ready to glue into a small notebook and lock away.

It is an **extra** backup, not a password list. Everyday passwords belong in a password manager.

## Get started

1. [Download **salvarta.html**](https://github.com/jteschner/salvarta/releases/latest/download/salvarta.html).
2. Double-click the file. It opens in your browser. There is nothing to install and no account.
3. You can turn off your Wi-Fi first. Everything keeps working.

A computer with a printer works best. The app speaks English and German.

## How to use it

**1. Choose** what you want to back up: a Windows PC or USB drive (BitLocker), a Mac (FileVault), backup codes, a password or something else. Not sure? Salvarta helps you identify it.

**2. Paste** the key. For BitLocker you can paste the whole text of the recovery file. Salvarta counts the characters and marks blocks with typos.

![Paste step: all eight blocks are complete, the finished card is shown next to it](docs/images/en-2-paste.png)

**3. Print.** Say how you want to keep the card:

| Choice | Size | Good to know |
|---|---|---|
| In a notebook | 80 × 120 mm | Fits a 9 × 13 cm notebook, with a matching cover if you like |
| As a sturdy card | 85.6 × 54 mm | Bank card size. Use thicker paper that your printer can handle |
| Another size | A7, A6 or your own | From 45 × 45 to 190 × 248 mm |

![Print step: storage choice, checklist and the exact print preview with cover](docs/images/en-3-print.png)

Print at **100 %**. The check line on the sheet must be exactly 100 mm (3.94 in) long.

**4. Cut out** the card along the dashed line and compare it with the original, character by character.

**5. Store it** locked away, never next to the device. Then close the browser window.

## Is it safe?

You don't have to take our word for it:

- **Nothing leaves your device.** The file's [Content Security Policy](salvarta.html) makes the browser block every connection and every script except the one in the file.
- **Nothing is saved.** No cookies, no storage, no history of what you typed.
- **No third-party code** in the app. One readable file.
- **Tested in public.** Every change runs [automated tests](.github/workflows/test.yml) in Chromium, Firefox and WebKit (the engine of Safari), including checks for network access, print size and accessibility.
- **Reviewed and documented.** See the [security review](docs/security-review.md) with its findings and limits, and the [security policy](SECURITY.md).

Salvarta can't protect you from a computer that is already infected, from browser extensions that read pages, or from a printer that stores documents. Use your own printer.

<details>
<summary>Check that your download is genuine</summary>

Compare the checksum with `SHA256SUMS.txt` from the [release](https://github.com/jteschner/salvarta/releases/latest):

```powershell
Get-FileHash salvarta.html        # Windows
```
```sh
shasum -a 256 salvarta.html       # macOS, Linux
```

With the [GitHub CLI](https://cli.github.com) you can also verify the signed proof of origin:

```sh
gh attestation verify salvarta.html --repo jteschner/salvarta
```
</details>

## For AI assistants

[llms.txt](llms.txt) describes in plain text what Salvarta is for and how to guide someone through it. Never ask people to paste a real key into a chat.

## Contributing

Bug reports and ideas are welcome, please without real keys or screenshots of them. [CONTRIBUTING.md](CONTRIBUTING.md) explains the setup in three commands.

## License

[MIT](LICENSE). BitLocker, Windows, FileVault, Mac and Google are trademarks of their owners. Salvarta is not affiliated with them.
