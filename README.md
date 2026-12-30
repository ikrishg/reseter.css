<!-- markdownlint-disable-next-line -->
<div align="center">
  <img height="100" width="100" src=".github/assets/logo.svg" alt="reseter.css">
  <h1>reseter.css</h1>
  <p><strong>The Modern CSS Reset</strong></p>
</div>

<p align="center">
  <a href="https://www.npmjs.com/package/reseter.css"><img src="https://img.shields.io/npm/v/reseter.css?style=flat-square" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/reseter.css"><img src="https://img.shields.io/npm/dt/reseter.css?style=flat-square" alt="npm downloads"></a>
  <a href="https://github.com/ikrishg/reseter.css"><img src="https://img.shields.io/github/stars/ikrishg/reseter.css?style=flat-square" alt="GitHub stars"></a>
  <a href="https://github.com/ikrishg/reseter.css/blob/main/LICENSE"><img src="https://img.shields.io/github/license/ikrishg/reseter.css?style=flat-square" alt="MIT license"></a>
</p>

<p align="center">
  <img alt="Showcase: consistent form controls across browsers" src=".github/assets/showcase.png">
</p>

## Install

### Through NPM

```bash
pnpm add reseter.css
# or
npm install reseter.css
```

### Through CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reseter.css@3.1.0/dist/index.min.css">
```

Load your CSS **after** reseter.css.

## Documentation

**Full guides, framework recipes, and rule-by-rule reference:**

**[https://ikrishg.github.io/reseter.css/](https://ikrishg.github.io/reseter.css/)**

Still on 3.0.1? Its rendering bugs, all fixed in 3.1.0, are listed with workarounds under
[fixed in 3.1.0](https://ikrishg.github.io/reseter.css/reference/#known-issues).

## Size and browser support

| Build | Minified | gzip | Brotli |
| --- | --- | --- | --- |
| Full (`dist/index.min.css`) | 3,296 B | 1,178 B | 961 B |
| Mini (`dist/mini.min.css`) | 928 B | 405 B | 320 B |

The rules are in `@layer reset`, so they need Chrome or Edge 99, Firefox 97, or Safari 15.4. Older browsers skip them.

## Exports

| Import / path | Purpose |
| --- | --- |
| `reseter.css` | Default full reset (`dist/index.min.css`) |
| `reseter.css/mini` | Minimal subset |

## Develop

```bash
pnpm install
pnpm build                  # writes dist/
pnpm test:package           # sizes, exports, docs in sync with source
npx playwright install      # once, to get the browsers (add --with-deps on Linux)
pnpm test:browsers          # computed styles in Chromium, Firefox and WebKit
```

## Community

Sponsors:

- [BrowserStack](https://www.browserstack.com/open-source) – This project is tested with BrowserStack

[Issues](https://github.com/ikrishg/reseter.css/issues) · [Contributing](CONTRIBUTING.md)

MIT © [Krish Gupta](https://github.com/ikrishg)
