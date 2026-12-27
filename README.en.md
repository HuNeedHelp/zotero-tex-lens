<h1 align="center">TeX Lens</h1>

<p align="center">
  <a href="./README.md"><img src="./docs/zh.svg" alt="简体中文" width="102" height="32"></a>
  <a href="./README.en.md"><img src="./docs/en-active.svg" alt="English" width="102" height="32"></a>
</p>

<p align="center">Preview LaTeX in Zotero notes and tables. Click any preview to edit the source.</p>

<p align="center">
  <strong><a href="https://github.com/HuNeedHelp/zotero-tex-lens/releases/download/v1.0.0/tex-lens-1.0.0.xpi">Download TeX Lens 1.0.0 (.xpi)</a></strong> ·
  <a href="https://github.com/HuNeedHelp/zotero-tex-lens/releases">Releases</a> ·
  <a href="https://github.com/HuNeedHelp/zotero-tex-lens/issues">Report an issue</a>
</p>

<p align="center">
  <img src="./docs/preview-en.png" width="660" alt="A Zotero note with inline math and a table comparing LaTeX input with rendered equations">
</p>

## Install

Requires **Zotero Desktop 10.0.11 or later in the 10.0.x series**. Tested on Windows with Zotero 10.0.11.

1. Download the `.xpi` file above without unpacking it.
2. In Zotero, open **Tools → Plugins**, click the gear, and choose **Install Plugin From File**.
3. Select the file and confirm. Open a note to see your formulas rendered automatically.

<details>
<summary>Install through Zotero Add-ons</summary>

Note your current source at the bottom of the marketplace. Choose **Custom**, paste this URL, and refresh.

```text
https://raw.githubusercontent.com/HuNeedHelp/zotero-tex-lens/main/catalog.json
```

This catalog lists only TeX Lens. Double-click the entry to install it, then switch back to your original source. [Track the default catalog submission](https://github.com/syt2/zotero-addons-scraper/pull/395)

</details>

## Try it

Paste these two lines into a note as plain text. **Click a formula** to edit its source. **Move the cursor outside it** to see the updated preview.

```text
Inline math \(E=mc^2\)
\[\int_0^1 x^2\,dx = \frac{1}{3}\]
```

You can also use `$...$` and `$$...$$`. If the note includes prices, use `\(...\)` for inline math to avoid ambiguity.

<details>
<summary>Still seeing plain text?</summary>

- Check that both delimiters are in the same paragraph. In a table, keep the entire formula in one cell.
- TeX Lens skips code and links. Zotero handles its own native formulas.
- Previews use Zotero’s built-in KaTeX renderer. Custom macro definitions, some commands, and formulas over 4,096 characters are unsupported.

</details>

## Privacy and pricing

TeX Lens 1.0.0 is free. Rendering works offline without an account. The plugin never uploads notes. The source is public and currently has no open-source license.

Previews leave your notes unchanged. Sync and export keep the underlying text, including any edits you make. Install TeX Lens on each device where you want previews.
