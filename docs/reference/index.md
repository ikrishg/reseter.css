---
layout: default
title: Reference
seo_title: reseter.css rule reference and 3.0.1 bug fixes
breadcrumb: Reference
description: Every rule in reseter.css __RESETER_VERSION__, what it fixes, which build ships it, and what changed since 3.0.1.
permalink: /reference/
page_class: page-reference
---
<div class="ref-layout" markdown="0">
<nav class="ref-toc" aria-label="Rules on this page">
<p class="ref-toc__title">Rules</p>
<div class="ref-filter" data-ref-filter hidden>
<span id="filter-label">Show</span>
<div role="group" aria-labelledby="filter-label">
<button type="button" aria-pressed="true" data-filter="all">All</button>
<button type="button" aria-pressed="false" data-filter="full">Full build</button>
<button type="button" aria-pressed="false" data-filter="mini">Mini build</button>
</div>
</div>
<ol>
<li data-build="both"><a href="#universal-border-box-and-zero-spacing">Universal border-box and zero spacing</a></li>
<li data-build="full"><a href="#root-line-height-and-system-font">Root line height and system font</a></li>
<li data-build="full"><a href="#no-mobile-text-inflation">No mobile text inflation</a></li>
<li data-build="full"><a href="#block-level-main">Block-level main</a></li>
<li data-build="both"><a href="#heading-sizes-and-logical-margins">Heading sizes and logical margins</a></li>
<li data-build="both"><a href="#balanced-heading-wraps">Balanced heading wraps</a></li>
<li data-build="full"><a href="#paragraph-spacing">Paragraph spacing</a></li>
<li data-build="full"><a href="#anchor-scroll-offset">Anchor scroll offset</a></li>
<li data-build="full"><a href="#transparent-link-backgrounds">Transparent link backgrounds</a></li>
<li data-build="full"><a href="#skip-ink-on-default-links">Skip-ink on default links</a></li>
<li data-build="full"><a href="#dotted-abbreviation-underlines">Dotted abbreviation underlines</a></li>
<li data-build="full"><a href="#monospace-sizing">Monospace sizing</a></li>
<li data-build="full"><a href="#subscript-and-superscript-offsets">Subscript and superscript offsets</a></li>
<li data-build="full"><a href="#inherited-control-typography">Inherited control typography</a></li>
<li data-build="full"><a href="#borders-on-text-fields">Borders on text fields</a></li>
<li data-build="full"><a href="#button-padding">Button padding</a></li>
<li data-build="full"><a href="#pointer-cursor-on-enabled-buttons">Pointer cursor on enabled buttons</a></li>
<li data-build="full"><a href="#vertical-textarea-resize">Vertical textarea resize</a></li>
<li data-build="full"><a href="#placeholder-contrast">Placeholder contrast</a></li>
<li data-build="both"><a href="#list-indentation">List indentation</a></li>
<li data-build="both"><a href="#unstyled-semantic-lists">Unstyled semantic lists</a></li>
<li data-build="both"><a href="#responsive-media">Responsive media</a></li>
<li data-build="full"><a href="#icon-fill-from-current-color">Icon fill from current color</a></li>
<li data-build="full"><a href="#open-dialog-layout">Open dialog layout</a></li>
<li data-build="both"><a href="#centered-dialogs-and-popovers">Centered dialogs and popovers</a></li>
<li data-build="full"><a href="#table-color-and-indent">Table color and indent</a></li>
<li data-build="full"><a href="#hide-closed-dialogs">Hide closed dialogs</a></li>
<li data-build="both"><a href="#the-hidden-attribute">The hidden attribute</a></li>
<li data-build="full"><a href="#other-rules">Other rules</a></li>
<li data-build="mini"><a href="#frameless-iframes">Frameless iframes</a></li>
<li data-build="mini"><a href="#collapsed-table-borders">Collapsed table borders</a></li>
</ol>
<p><a href="#known-issues">Fixed in 3.1.0</a></p>
</nav>
<div class="ref-body" markdown="1">

Each rule below is shown exactly as it appears in the source files under `src/components/`. The build tag says where it ships: **full** is `reseter.css`, **mini** is `reseter.css/mini`. Both put their rules in `@layer reset`, except the two unlayered rules noted below. Rules are written with `:where()` so your own selectors win without a specificity fight.

<section id="universal-border-box-and-zero-spacing" class="rule" data-build="both" markdown="1">

## [Universal border-box and zero spacing](#universal-border-box-and-zero-spacing){:.rule-link} <span class="tag tag--both">Full and mini</span>

User agents size boxes from the content edge, and they add margin and padding that differ by element and browser. This rule switches every element, and both pseudos, to `border-box`, so width and height include padding and border, and it clears that spacing so layout starts from the same empty box. Ships in the full build and in mini.

```css
*,
*::before,
*::after {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}
```

</section>

<section id="root-line-height-and-system-font" class="rule" data-build="full" markdown="1">

## [Root line height and system font](#root-line-height-and-system-font){:.rule-link} <span class="tag tag--full">Full only</span>

Body text inherits line height and font from the root, and those defaults differ between engines. The root sets a 1.5 line height and a system UI stack, including color emoji fonts, so unread text matches the platform. Full build only.

```css
:where(:root) {
  line-height: 1.5;
  font-family: system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
}
```

</section>

<section id="no-mobile-text-inflation" class="rule" data-build="full" markdown="1">

## [No mobile text inflation](#no-mobile-text-inflation){:.rule-link} <span class="tag tag--full">Full only</span>

Mobile browsers enlarge text they consider too small, which changes a layout that set its own type size. `text-size-adjust: none` keeps the font size you wrote. The source also has the WebKit and Firefox prefixes; the build drops the Firefox one, which current versions do not need. Full build only.

```css
:where(html) {
  -webkit-text-size-adjust: none;
  -moz-text-size-adjust: none;
  text-size-adjust: none;
}
```

</section>

<section id="block-level-main" class="rule" data-build="full" markdown="1">

## [Block-level main](#block-level-main){:.rule-link} <span class="tag tag--full">Full only</span>

Older browsers left `main` as inline, so it sat in the line and its margins did not behave like a section. `display: block` makes it a normal block container. Full build only.

```css
:where(main) {
  display: block;
}
```

</section>

<section id="heading-sizes-and-logical-margins" class="rule" data-build="both" markdown="1">

## [Heading sizes and logical margins](#heading-sizes-and-logical-margins){:.rule-link} <span class="tag tag--both">Full and mini</span>

User-agent heading margins use physical `margin-top` and `margin-bottom`, so the rhythm breaks in a vertical writing mode. These rules restore the classic size ladder with logical `margin-block` and zero inline margin. Mini ships this same ladder, and also sets `font-weight: normal` and `line-height: 1.5` on `h1`–`h6`.

```css
:where(h1) {
  font-size: 2em;
  margin-block: 0.67em;
  margin-inline: 0;
}

:where(h2) {
  font-size: 1.5em;
  margin-block: 0.83em;
  margin-inline: 0;
}

:where(h3) {
  font-size: 1.17em;
  margin-block: 1em;
  margin-inline: 0;
}

:where(h4) {
  margin-block: 1.33em;
  margin-inline: 0;
}

:where(h5) {
  font-size: 0.83em;
  margin-block: 1.67em;
  margin-inline: 0;
}

:where(h6) {
  font-size: 0.67em;
  margin-block: 2.33em;
  margin-inline: 0;
}
```

<div data-build="mini" markdown="1">

Mini only:

```css
:where(h1, h2, h3, h4, h5, h6) {
  font-weight: normal;
  line-height: 1.5;
}
```

</div>

</section>

<section id="balanced-heading-wraps" class="rule" data-build="both" markdown="1">

## [Balanced heading wraps](#balanced-heading-wraps){:.rule-link} <span class="tag tag--both">Full and mini</span>

A long heading can wrap so the last line holds one short word. `text-wrap: balance` on `h1`–`h4` evens the line lengths. Ships in the full build and in mini.

```css
:where(h1, h2, h3, h4) {
  text-wrap: balance;
}
```

</section>

<section id="paragraph-spacing" class="rule" data-build="full" markdown="1">

## [Paragraph spacing](#paragraph-spacing){:.rule-link} <span class="tag tag--full">Full only</span>

The universal spacing reset removes the gap between paragraphs. Adjacent paragraphs (`p + p`) get `1rem` of block-start margin, so body copy still separates. Full build only.

```css
:where(p + p) {
  margin-block-start: 1rem;
}
```

</section>

<section id="anchor-scroll-offset" class="rule" data-build="full" markdown="1">

## [Anchor scroll offset](#anchor-scroll-offset){:.rule-link} <span class="tag tag--full">Full only</span>

A fragment link scrolls the `:target` flush with the top of the viewport, where a sticky header covers it. `scroll-margin-block: 5ex` leaves room above the target. Full build only.

```css
:where(:target) {
  scroll-margin-block: 5ex;
}
```

</section>

<section id="transparent-link-backgrounds" class="rule" data-build="full" markdown="1">

## [Transparent link backgrounds](#transparent-link-backgrounds){:.rule-link} <span class="tag tag--full">Full only</span>

Some engines paint a background behind links. Clearing `background-color` keeps the link text on the page background. Full build only.

```css
:where(a) {
  background-color: transparent;
}
```

</section>

<section id="skip-ink-on-default-links" class="rule" data-build="full" markdown="1">

## [Skip-ink on default links](#skip-ink-on-default-links){:.rule-link} <span class="tag tag--full">Full only</span>

Underlines run through descenders such as g, y, and p. `text-decoration-skip-ink: auto` on links that have no class opens a gap at those letters. Links with a class keep the underline the component draws. Full build only.

```css
:where(a:not([class])) {
  text-decoration-skip-ink: auto;
}
```

</section>

<section id="dotted-abbreviation-underlines" class="rule" data-build="full" markdown="1">

## [Dotted abbreviation underlines](#dotted-abbreviation-underlines){:.rule-link} <span class="tag tag--full">Full only</span>

An `abbr` with a `title` has an expansion, and engines disagree on whether they show that. A dotted underline is the cue. Full build only.

```css
:where(abbr[title]) {
  text-decoration: underline dotted;
}
```

</section>

<section id="monospace-sizing" class="rule" data-build="full" markdown="1">

## [Monospace sizing](#monospace-sizing){:.rule-link} <span class="tag tag--full">Full only</span>

WebKit and others shrink `code`, `kbd`, `samp`, and `pre` below `1em` in some parents. Pinning the `ui-monospace` family, with a generic `monospace` fallback, and `font-size: 1em` keeps inline code the same size as the surrounding text. Full build only.

```css
:where(code, kbd, samp, pre) {
  font-family: ui-monospace, monospace;
  font-size: 1em;
}
```

</section>

<section id="subscript-and-superscript-offsets" class="rule" data-build="full" markdown="1">

## [Subscript and superscript offsets](#subscript-and-superscript-offsets){:.rule-link} <span class="tag tag--full">Full only</span>

Default `sub` and `sup` enlarge the line box. A 75% font size, zero line-height, and a relative offset keep the line height of the parent steady. Full build only.

```css
:where(sub, sup) {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

:where(sub) {
  bottom: -0.25em;
}

:where(sup) {
  top: -0.5em;
}
```

</section>

<section id="inherited-control-typography" class="rule" data-build="full" markdown="1">

## [Inherited control typography](#inherited-control-typography){:.rule-link} <span class="tag tag--full">Full only</span>

Form controls use the browser's own font. `font: inherit` and `line-height: inherit` on buttons, inputs, selects, and textareas make them match the surrounding type. Full build only.

```css
:where(button, input, optgroup, select, textarea) {
  font: inherit;
  line-height: inherit;
}
```

</section>

<section id="borders-on-text-fields" class="rule" data-build="full" markdown="1">

## [Borders on text fields](#borders-on-text-fields){:.rule-link} <span class="tag tag--full">Full only</span>

Browsers give text fields different default borders. Text-like inputs and textareas get a consistent `1px` border in `currentColor`. Button, checkbox, color, file, hidden, image, radio, range, reset, and submit inputs are excluded so native chrome is unchanged. Full build only.

```css
:where(
  input:not([type="button"]):not([type="checkbox"]):not([type="color"]):not(
      [type="file"]
    ):not([type="hidden"]):not([type="image"]):not([type="radio"]):not(
      [type="range"]
    ):not([type="reset"]):not([type="submit"]),
  textarea
) {
  border: 1px solid currentColor;
}
```

</section>

<section id="button-padding" class="rule" data-build="full" markdown="1">

## [Button padding](#button-padding){:.rule-link} <span class="tag tag--full">Full only</span>

Zero padding makes native buttons too small to hit comfortably. `button` and the button-like input types are given `1px 6px` of padding back. The rule comes after the `1px` padding for fields, so it also applies to `<input type="submit|button|reset">`. Full build only.

```css
:where(button, [type="button"], [type="reset"], [type="submit"]) {
  padding: 1px 6px;
}
```

</section>

<section id="pointer-cursor-on-enabled-buttons" class="rule" data-build="full" markdown="1">

## [Pointer cursor on enabled buttons](#pointer-cursor-on-enabled-buttons){:.rule-link} <span class="tag tag--full">Full only</span>

Several browsers keep the arrow cursor on buttons. Enabled buttons, and enabled `button`, `reset`, and `submit` inputs, use `cursor: pointer`. Disabled controls stay on the default cursor. Full build only.

```css
:where(button):not(:disabled),
:where([type="button"]):not(:disabled),
:where([type="reset"]):not(:disabled),
:where([type="submit"]):not(:disabled) {
  cursor: pointer;
}
```

</section>

<section id="vertical-textarea-resize" class="rule" data-build="full" markdown="1">

## [Vertical textarea resize](#vertical-textarea-resize){:.rule-link} <span class="tag tag--full">Full only</span>

The default resize handle lets a textarea grow sideways and overflow the layout. `resize: vertical` keeps the handle and limits growth to the vertical direction. Full build only.

```css
:where(textarea) {
  overflow: auto;
  resize: vertical;
  vertical-align: top;
}
```

</section>

<section id="placeholder-contrast" class="rule" data-build="full" markdown="1">

## [Placeholder contrast](#placeholder-contrast){:.rule-link} <span class="tag tag--full">Full only</span>

Browsers paint placeholder text in a fixed gray that can vanish on a dark field. This rule makes it inherit the field color at `opacity: 0.6`, so it follows light and dark themes and still reads as a hint. Black on white comes out near 5.7:1, above the 4.5:1 WCAG AA minimum. A lighter text color gives less, so check your own. The selector is `::placeholder` itself, so `:where()` does not lower its specificity. Full build only.

```css
::placeholder {
  color: inherit;
  opacity: 0.6;
}
```

</section>

<section id="list-indentation" class="rule" data-build="both" markdown="1">

## [List indentation](#list-indentation){:.rule-link} <span class="tag tag--both">Full and mini</span>

Clearing padding on every element also removes the space that holds list markers. `ul`, `ol`, and `menu` get `padding-inline-start: 40px` so markers stay visible in either writing direction ([#382](https://github.com/ikrishg/reseter.css/issues/382)). Ships in the full build and in mini.

```css
:where(ul, ol, menu) {
  padding-inline-start: 40px;
}
```

</section>

<section id="unstyled-semantic-lists" class="rule" data-build="both" markdown="1">

## [Unstyled semantic lists](#unstyled-semantic-lists){:.rule-link} <span class="tag tag--both">Full and mini</span>

Navigation and toolbars often use a list with `role="list"` and should render the items in a line of controls. Those lists drop the marker and the indent. Ships in the full build and in mini.

```css
:where(ul[role="list"], ol[role="list"]) {
  list-style: none;
  padding-inline-start: 0;
}
```

</section>

<section id="responsive-media" class="rule" data-build="both" markdown="1">

## [Responsive media](#responsive-media){:.rule-link} <span class="tag tag--both">Full and mini</span>

`img`, `picture`, `video`, `canvas`, and `svg` are inline by default and can spill out of a narrow parent. They become blocks, cap their inline size at 100%, and the replaced elements keep `block-size: auto` so the aspect ratio holds ([#389](https://github.com/ikrishg/reseter.css/issues/389)). Ships in the full build and in mini.

```css
:where(img, picture, video, canvas, svg) {
  display: block;
  max-inline-size: 100%;
}

:where(img, video, canvas, svg) {
  block-size: auto;
}
```

</section>

<section id="icon-fill-from-current-color" class="rule" data-build="full" markdown="1">

## [Icon fill from current color](#icon-fill-from-current-color){:.rule-link} <span class="tag tag--full">Full only</span>

An inline SVG ignores the text color when it has no fill. SVGs without a `fill` attribute use `currentColor`, so icons follow the surrounding color. Full build only.

```css
:where(svg:not([fill])) {
  fill: currentColor;
}
```

</section>

<section id="open-dialog-layout" class="rule" data-build="full" markdown="1">

## [Open dialog layout](#open-dialog-layout){:.rule-link} <span class="tag tag--full">Full only</span>

An open `dialog` is sized and colored differently across engines. This rule paints it with `Canvas` and `CanvasText`, and fits the box to its content. A closed dialog is hidden by the unlayered rule below. Full build only.

```css
:where(dialog) {
  background-color: Canvas;
  border: solid;
  color: CanvasText;
  display: block;
  block-size: fit-content;
  inline-size: fit-content;
  inset-inline: 0;
  padding: 1em;
}
```

</section>

<section id="centered-dialogs-and-popovers" class="rule" data-build="both" markdown="1">

## [Centered dialogs and popovers](#centered-dialogs-and-popovers){:.rule-link} <span class="tag tag--both">Full and mini</span>

Browsers center modal dialogs and popovers with `margin: auto`, which the universal rule sets to zero. This puts it back. Ships in the full build and in mini.

```css
:where(dialog, [popover]) {
  margin: auto;
}
```

</section>

<section id="table-color-and-indent" class="rule" data-build="full" markdown="1">

## [Table color and indent](#table-color-and-indent){:.rule-link} <span class="tag tag--full">Full only</span>

A table can inherit a text indent from an ancestor, and its border color may stay on the user-agent default. `text-indent: 0` and `border-color: inherit` follow the surrounding text. Full build only. Mini collapses table borders in its own rule, further down.

```css
:where(table) {
  text-indent: 0;
  border-color: inherit;
}
```

<span id="cascade"></span>

</section>

<section id="hide-closed-dialogs" class="rule" data-build="full" markdown="1">

## [Hide closed dialogs](#hide-closed-dialogs){:.rule-link} <span class="tag tag--full">Full only</span>

A `dialog` that is not open has to stay off screen. This rule sets `display: none` on that state. A dialog shown as a popover never gets the `open` attribute, so `:popover-open` is excluded too; it sits inside `:where()` so browsers without it still apply the rule. It lives outside `@layer reset`, so an unlayered author style is what overrides it, and a rule inside the reset layer cannot reveal a closed dialog. Full build only.

```css
:where(dialog):not([open]):not(:where(:popover-open)) {
  display: none;
}
```

</section>

<section id="the-hidden-attribute" class="rule" data-build="both" markdown="1">

## [The hidden attribute](#the-hidden-attribute){:.rule-link} <span class="tag tag--both">Full and mini</span>

The `hidden` attribute has to win against a class that sets `display`. The selector is written without `:where()`, so its specificity is (0, 2, 0). `hidden="until-found"` is left alone so find-in-page can reveal it. In the full build this rule is outside `@layer reset`. In mini it is inside the layer, so it hides media again while any unlayered style of yours still wins.

```css
[hidden]:not([hidden="until-found" i]) {
  display: none;
}
```

</section>

<section id="other-rules" class="rule" data-build="full" markdown="1">

## [Other rules](#other-rules){:.rule-link} <span class="tag tag--full">Full only</span>

Forms: fields get `1px` of padding, a fieldset gets a `1px` border, and a legend wraps and inherits its color.

```css
:where(button) {
  overflow: visible;
  text-transform: none;
}

:where(input) {
  overflow: visible;
}

:where(input, textarea) {
  padding: 1px;
}

:where(fieldset) {
  border: 1px solid currentColor;
  margin-block: 0;
  margin-inline: 2px;
}

:where(legend) {
  color: inherit;
  display: table;
  max-inline-size: 100%;
  white-space: normal;
}

:where(progress) {
  display: inline-block;
  vertical-align: baseline;
}

:where(select) {
  text-transform: none;
}

:where([type="color"]) {
  background: inherit;
}
```

Lists and text: lists get `1em` of block margin, nested lists get none, and bold stays relative to its parent.

```css
:where(dl, ol, ul) {
  margin-block: 1em;
  margin-inline: 0;
}

:where(ol ol, ol ul, ol dl, ul ol, ul ul, ul dl, dl ol, dl ul, dl dl) {
  margin: 0;
}

:where(hr) {
  box-sizing: content-box;
  block-size: 0;
  color: inherit;
  overflow: visible;
}

:where(b, strong) {
  font-weight: bolder;
}
```

Media and interactive elements: mostly restatements of what current browsers already do.

```css
:where(audio) {
  display: inline-block;
}

:where(audio):not([controls]) {
  display: none;
  block-size: 0;
}

:where(img) {
  border: 0;
}

:where(svg):not(:root) {
  overflow: hidden;
}

:where(details) {
  display: block;
}

:where(summary) {
  display: list-item;
}

:where(template) {
  display: none;
}
```

</section>

<section id="frameless-iframes" class="rule" data-build="mini" markdown="1">

## [Frameless iframes](#frameless-iframes){:.rule-link} <span class="tag tag--mini">Mini only</span>

Browsers draw a border around `iframe`. Mini removes it. Mini only.

```css
:where(iframe) {
  border: 0;
}
```

</section>

<section id="collapsed-table-borders" class="rule" data-build="mini" markdown="1">

## [Collapsed table borders](#collapsed-table-borders){:.rule-link} <span class="tag tag--mini">Mini only</span>

Separate table borders leave a gap between cells. Mini collapses the borders and clears the spacing. Mini only.

```css
:where(table) {
  border-collapse: collapse;
  border-spacing: 0;
}
```

</section>

<section id="known-issues" class="issues" markdown="1">

## Fixed in 3.1.0

Each of these was reproduced in Chromium 161, Firefox 162 and WebKit 27.2 against version 3.0.1, and is fixed in 3.1.0. If you stay on 3.0.1, put the workaround in your own stylesheet, after the reset.

### Popover dialogs stay hidden
{:.issue}

<span class="tag tag--full">Full build</span> A `<dialog popover>` never becomes visible. The unlayered rule `:where(dialog):not([open])` sets `display: none`, and a popover dialog is never `[open]`, so it stays hidden even when the popover is showing. Workaround: add `dialog:popover-open { display: block }` to your own unlayered CSS.

### Submit, button and reset inputs get 1px padding
{:.issue}

<span class="tag tag--full">Full build</span> `<input type="submit">`, `type="button"` and `type="reset"` end up with `padding: 1px` instead of `1px 6px`, because the later `input, textarea` padding rule wins. `<button>` elements are not affected. Workaround: set the padding you want on those inputs yourself.

### The hidden attribute on media
{:.issue}

<span class="tag tag--mini">Mini build</span> `hidden` has no effect on `img`, `video`, `canvas` or `picture`. Mini sets `display: block` on them and has no `[hidden]` rule. Workaround: add `[hidden]:not([hidden="until-found" i]) { display: none }`.

### Popovers and modal dialogs lose their centring
{:.issue}

<span class="tag tag--both">Both builds</span> `[popover]` elements lose the browser's default centring, because the universal rule sets `margin: 0`. In the mini build, modal dialogs lose it too. Workaround: add `[popover], dialog { margin: auto }`.

### Placeholder contrast is below WCAG AA
{:.issue}

<span class="tag tag--full">Full build</span> Placeholder text at 50% opacity measures about 3.95:1 for black on white, under the 4.5:1 minimum for normal text. Workaround: set your own `::placeholder` color, or an `opacity` of about 0.6 or higher on light themes, and check the result.

</section>

</div>
</div>
