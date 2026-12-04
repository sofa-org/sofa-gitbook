# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Source for the public SOFA documentation at https://docs.sofa.org/ (remote: `sofa-org/sofa-gitbook`). It is a multilingual [HonKit](https://github.com/honkit/honkit) book (the maintained fork of legacy GitBook): Markdown content plus `book.json`. There is no application code.

It also carries machine-readable contract address lists in `static/*.json`, which are data with external readers, not docs.

## Commands

```bash
npm install
npm run check    # static/*.json (check-data.mjs), Markdown pages (check-content.mjs), translations vs en/ (check-translations.mjs)
npm run serve    # preview at http://localhost:4000
npm run build    # honkit build into _book/ (gitignored), then scripts/postbuild.mjs
```

There are no tests or linter. Validation means `npm run check` plus a clean `npm run build`.

## Structure

- `LANGS.md` lists the languages; each language folder (`en/`, `zh/`, `zh-tw/`, `ko/`, `ja/`, `ru/`, `fr/`, `de/`, `ar/`) is a complete book with its own `SUMMARY.md` and `README.md` (landing page) and the same file layout.
- **`en/` is the source of truth.** Write changes there first. All nine languages were brought in line with English on 2026-12-04 and mirror it block for block; translate a change into every language in the same change, or say which languages it leaves behind. Code blocks, formulas, addresses, API field names and product names (Earn, Surge, Automator…) stay in English in every language; links to `docs.sofa.org` point at the page's own language.
- `SUMMARY.md` is the only navigation source for a language. A page not linked there is not in the sidebar; when adding, renaming, or moving a page, update that language's `SUMMARY.md` in the same change.
- Each section is a folder whose `README.md` is the section page, with sub-pages as sibling `.md` files.
- All images live in the single root `static/` folder, referenced as `../static/x.png` from a language root page and `../../static/x.png` from a section page. Many filenames are opaque hashes from an earlier export; keep them.
- Formulas use `$$…$$` and are rendered by the `katex` plugin.
- The root `README.md` is the GitHub readme only. `.bookignore` keeps it, `CLAUDE.md`, `package.json`, `scripts/` and `.github/` out of the published site; its entries are root-anchored (`/README.md`) because an unanchored `README.md` would also drop every language's landing page.

## Styling and page conventions

- `styles/website.css` is the one stylesheet. In a multilingual book HonKit only loads it from inside each language folder, so `scripts/prebuild.mjs` copies it to `<lang>/styles/` before every build or serve. Those copies are gitignored and re-included for the build by the `!/*/styles/` lines in `.bookignore`; edit only the root file.
- `scripts/check-translations.mjs` fails when a translated page no longer mirrors its English source in heading levels, code blocks, formulas, table row count, image count or contract addresses. So a structural change to an `en/` page has to be made in all nine languages in the same change; prose-only edits pass and still need translating.
- The site is dark by default with a light switch (`html[data-theme]`, colours are CSS variables at the top of `styles/website.css`). The theme's own header and the `fontsettings` plugin are turned off.
- `scripts/ui.mjs` runs right after `honkit build` and adds to every language page the top bar (brand, GitHub, language switch, theme toggle, dApp link), the theme start-up snippet and `assets/site.js`. `assets/site.js` adds copy buttons to code blocks and contract addresses, block-explorer links on `developer/contracts` (explorers are listed in the order of that page's chain sections, so update the list when a chain section is added or moved), right-aligned numeric table cells, and the previous/next cards. HonKit swaps pages without a reload, so it re-runs on `page.change`.
- Each language's `README.md` opens with an HTML landing block (`sofa-hero`, `sofa-cards`, `sofa-facts`); keep each block on one line with no blank lines inside, and link pages by their `.md` path. `SUMMARY.md` is split into four groups with `## ` headings, shown as sidebar section titles.
- `scripts/seo.mjs` runs after `ui.mjs` and before `postbuild.mjs`: it adds canonical, `hreflang` and Open Graph tags to every language page and writes `sitemap.xml` and `robots.txt`. It must run before the redirect stubs exist so they stay out of the sitemap.
- `scripts/postbuild.mjs` also replaces the theme's favicon with `static/brand/favicon.*`.
- `scripts/check-content.mjs` enforces, in every language: the same set of pages as `en/`, balanced code fences, resolvable `SUMMARY.md` links, no bold inside headings, alt text on every image, and local images that exist.
- Pages start with YAML front matter `description:`, which becomes the page's meta description. Headings and `SUMMARY.md` titles carry no emoji or bold. Write multiplication as `×` in prose and tables, since a spaced `*` pair turns into italics. In `zh/`, put a space between Chinese and Latin letters or digits.
- `developer/dapp-open-apis.md` is an overview that links to three sub-pages (`dapp-open-apis-dnt.md`, `-smart-trend.md`, `-generic.md`).
- `zh/_i18n/zh.json` supplies Simplified Chinese interface strings; without it the theme falls back to Traditional for `zh`.
- The `intopic-toc` plugin builds the "On this page" list from `h2`/`h3`, so keep heading levels in order.

## Publishing

- `.github/workflows/deploy.yml` runs on every push to `main`: check, build, then replace the whole `gh-pages` branch with `_book/`. `gh-pages` is build output; never edit it by hand.
- `.github/workflows/ci.yml` runs check and build on pull requests.
- `scripts/postbuild.mjs` writes `CNAME` and redirect stubs so old URLs keep working: root-level English paths (`/tokenomics/` → `/en/tokenomics/`), removed languages (`/la/…`), and the pre-2025 paths in `scripts/legacy-redirects.txt`. When a page is renamed or removed, add a line there.

## `static/*.json`: contract address data

DefiLlama adapters fetch these from `raw.githubusercontent.com/sofa-org/sofa-gitbook/main/static/…`, so a push to `main` is live immediately. Keep paths, key names and nesting stable, and only add or change addresses the user supplies.

- `vaults.json` (TVL adapter): per chain, `vaults`, `aVaults`, and on Ethereum `crvtokens`, `crvUSDVaults`, `dualVaults`. `crvtokens` pairs index-by-index with `crvUSDVaults`, so repeated entries there are intended.
- `contracts_tokens_for_defillama_fees.json` (fees adapter) and `contracts_tokens_for_defillama_premium.json` (options adapter): a top-level `tokens` map (chain → symbol → token address) plus chain → product → collateral token → address list. The two files use different product names (`smt`/`earn_smt`/`automator*` vs `smarttrend`/`lev_earn`/`lev_dnt`).
- `contracts_for_defillama_fees.json`, `contracts_for_defillama_premium.json`, `staking.json`: older variants; no reader was found in the three DefiLlama adapters checked on 2026-12-04.

`developer/contracts.md` lists the same contracts for readers, grouped by chain. The same address can be a different contract on another chain, so compare per chain.

## Content rules

- Airdrop rules in `tokenomics/README.md` describe what the airdrop job currently does. The sell retention section deliberately has no rule history table.
- Fee descriptions are per product type (`technical-design/fees.md`); do not state a single fee rate as universal.
