# Changelog

All notable changes to this project will be documented in this file.

## 3.1.0 (unreleased)

These fixes change how some elements render, so check your forms, dialogs and popovers when you upgrade.

### Fixes

- **Full:** `<dialog popover>` is visible when its popover is showing.
- **Full:** `<input type="submit">`, `type="button"` and `type="reset"` get the same `1px 6px` padding as `<button>`.
- **Full:** placeholder opacity goes from 0.5 to 0.6, so black on white passes the WCAG AA contrast minimum.
- **Mini:** `hidden` works on `img`, `picture`, `video` and `canvas`.
- **Both:** popovers are centered again. In mini, so are modal dialogs.

Brotli size: full 951 B to 961 B, mini 280 B to 320 B.

### Chore

- Add type declarations to every exported CSS path, so `import "reseter.css"` type-checks.
- Test the built CSS in Chromium, Firefox and WebKit, and check sizes, exports and the rules quoted in the docs.
- Document the rendering bugs in 3.0.1, with workarounds for anyone staying on it.
- Redesign the documentation site.
- Remove `bundlewatch` and `brotli-size`; size limits are now a local test.

## 3.0.1 (2026-10-10)

### Performance

- Trim the `:root` system font stack so `dist/index.min.css` is **951 B** Brotli (was ~1008 B); set bundlewatch max to `1000B` ([#397](https://github.com/ikrishg/reseter.css/issues/397), [#401](https://github.com/ikrishg/reseter.css/pull/401)).

### Chore

- Add GitHub Actions CI (`pnpm install --frozen-lockfile` + `pnpm run build`) on pull requests and `main`, with Actions pinned to commit SHAs ([#396](https://github.com/ikrishg/reseter.css/issues/396), [#401](https://github.com/ikrishg/reseter.css/pull/401)).
- Optimize showcase images via ImgBot ([#400](https://github.com/ikrishg/reseter.css/pull/400)).

## 3.0.0 (2026-10-07)

### Features

- Wrap the full and mini resets in `@layer reset` so app styles override predictably.
- Prefer logical properties (`margin-block`, `max-inline-size`, `padding-inline-start`, etc.) over physical equivalents.
- Modern `text-size-adjust: none` on `html` (with `-webkit-` / `-moz-` prefixes where needed).
- Block-level responsive media defaults for `img`, `picture`, `video`, `canvas`, and `svg`; `svg:not([fill])` uses `fill: currentColor`.
- Form controls use `font: inherit`; `textarea` is `resize: vertical` only.
- `text-wrap: balance` on `h1`–`h4`; `text-decoration-skip-ink: auto` on unclassed links; `:target` scroll margin for in-page anchors.
- Accessibility list pattern: `ul[role="list"]` / `ol[role="list"]` drop bullets without removing list semantics.

### Fixes

- Restore list `padding-inline-start` after universal padding reset ([#382](https://github.com/ikrishg/reseter.css/issues/382)).
- Form controls inherit typography via `font: inherit` ([#384](https://github.com/ikrishg/reseter.css/issues/384)).
- Restore UA-like margins (and heading sizes) for `h2`–`h6` ([#385](https://github.com/ikrishg/reseter.css/issues/385)).
- Apply `box-sizing: border-box` on the universal selector instead of inherit ([#386](https://github.com/ikrishg/reseter.css/issues/386)).
- Limit `1px solid currentColor` borders to text-like inputs (not buttons, selects, range, color, or file controls) ([#387](https://github.com/ikrishg/reseter.css/issues/387)).
- Expand system font stack with `system-ui` and emoji families ([#388](https://github.com/ikrishg/reseter.css/issues/388)).
- Responsive media sizing in the full bundle ([#389](https://github.com/ikrishg/reseter.css/issues/389)).

### Documentation

- Remove obsolete Styled Components README section (missing `src/styled-components` path).

### Chore

- Shrink form border selectors; share mini/full source modules (mini-only heading tone stays out of the full bundle); canonical CDN/npm artifact is `dist/index.min.css` (legacy `css/reseter.css` alias is minified).
- Replace Sass, PostCSS, Autoprefixer, and clean-css with Lightning CSS bundling/minification (`scripts/build-css.js`).
- Migrate reset sources from `.scss` to plain `.css` with layered `@import`.
- Switch repository tooling from Yarn to pnpm (`pnpm-lock.yaml`, `packageManager` field).
- Remove legacy IE / vendor-prefixed form and search rules superseded by the `>3%` browserslist target.
- Generate `css/reseter.css` and `css/reseter.min.css` at build/publish time only (`copy-css-aliases.js`); stop tracking `css/` in git.
- Relax bundlewatch Brotli limits after reset growth.
- Drop semantic-release and `.releaserc.js`; publish releases manually (see [CONTRIBUTING](CONTRIBUTING.md#releasing)).
- Document supported `package.json` `exports` paths; deep imports must use listed subpaths (for example `reseter.css/dist/index.min.css`).

## 2.1.0 (2026-10-07)

### Features

- Updated system font stack and package layout (gardevoir → reseter.css continuity).

### Fixes

- Remove unnecessary `:where` selectors ([#273](https://github.com/ikrishg/reseter.css/pull/273)).
- Line-height normalization ([#175](https://github.com/ikrishg/reseter.css/pull/175)).
- Disabled buttons no longer use `cursor: pointer` ([#171](https://github.com/ikrishg/reseter.css/pull/171)).

### Documentation

- README refresh: reseter.css branding, framework guides, logo, and showcase ([#373](https://github.com/ikrishg/reseter.css/pull/373)).

### Chore

- Dependency updates and repository ownership links under [ikrishg](https://github.com/ikrishg).

## 1.0.0 (2022-12-26)

### Features

- gardevoir initial project ([3055ea4](https://github.com/krshkun/gardevoir/commit/3055ea4cf644a2421bf586975e32944af7e86a1e))
