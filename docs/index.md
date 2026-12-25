---
layout: default
bare: true
title: Home
seo_title: "reseter.css: a CSS reset for modern browsers"
description: reseter.css gives every browser the same styling baseline, in a full build (951 bytes with Brotli) and a mini build (280 bytes with Brotli). Install from npm or a CDN.
---
<section class="intro wrap" aria-labelledby="top">
  <h1 id="top">A CSS reset that gives every browser the same starting point</h1>
  <p class="lede">reseter.css removes the differences between browsers' default styles for box sizing, spacing, type, forms and media. It comes in two builds, <strong>full</strong> and <strong>mini</strong>, and is MIT licensed.</p>
  <div class="install" id="install">
    <div class="cmd">
      <span class="cmd__label">npm</span>
      <code>npm install reseter.css@{{ site.reseter_version }}</code>
    </div>
    <div class="cmd">
      <span class="cmd__label">CDN</span>
      <code>&lt;link rel="stylesheet" href="{{ site.reseter_cdn }}/dist/index.min.css"&gt;</code>
    </div>
    <p class="install__note">Load it before your own CSS. For the mini build import <code>reseter.css/mini</code> or use <code>dist/mini.min.css</code>. <a href="{{ '/getting-started/' | relative_url }}">Recipes for React, Vue, Next.js, Astro and more</a>.</p>
  </div>
  <dl class="facts">
    <div><dt>Version</dt><dd>{{ site.reseter_version }}</dd></div>
    <div><dt>Full build</dt><dd>951 bytes, Brotli</dd></div>
    <div><dt>Mini build</dt><dd>280 bytes, Brotli</dd></div>
    <div><dt>Needs</dt><dd>Chrome 99, Firefox 97, Safari 15.4</dd></div>
  </dl>
</section>

<section class="band wrap" id="specimen" aria-labelledby="specimen-h">
  <div class="band__label">
    <h2 id="specimen-h">What it does to your page</h2>
  </div>
  <div class="band__body">
    <p>This is one fixed piece of HTML, drawn three times by your browser: with no reset, with the full build and with the mini build. Both resets load from the pinned {{ site.reseter_version }} files on jsDelivr, not from screenshots.</p>
    <div class="specimen" data-specimen>
      <fieldset class="specimen__ctl" data-specimen-ctl>
        <legend>Show</legend>
        <label><input type="radio" name="spec" value="all" checked> Side by side</label>
        <label><input type="radio" name="spec" value="browser"> Browser default</label>
        <label><input type="radio" name="spec" value="full"> reseter full</label>
        <label><input type="radio" name="spec" value="mini"> reseter mini</label>
      </fieldset>
      <div class="specimen__panes">
        <figure class="pane" data-pane="browser">
          <figcaption>Browser default</figcaption>
          <iframe src="{{ '/specimen/browser.html' | relative_url }}" title="Specimen with no reset, in browser default styles" loading="lazy" height="520"></iframe>
        </figure>
        <figure class="pane" data-pane="full">
          <figcaption>reseter full</figcaption>
          <iframe src="{{ '/specimen/full.html' | relative_url }}" title="Specimen with reseter.css full build" loading="lazy" height="520"></iframe>
        </figure>
        <figure class="pane" data-pane="mini">
          <figcaption>reseter mini</figcaption>
          <iframe src="{{ '/specimen/mini.html' | relative_url }}" title="Specimen with reseter.css mini build" loading="lazy" height="520"></iframe>
        </figure>
      </div>
    </div>
    <h3>What changes</h3>
    <ul class="changes">
      <li>Every element gets <code>box-sizing: border-box</code> and no margin or padding. Headings and list indents then get their spacing back in both builds; paragraphs and list margins only in full.</li>
      <li>The full build sets a system font stack with a 1.5 line height and turns off mobile text inflation. Both builds balance heading wraps.</li>
      <li>In the full build, form controls inherit the page font. Text fields get a 1px border, enabled buttons a pointer cursor, textareas resize vertically only.</li>
      <li><code>img</code>, <code>picture</code>, <code>video</code>, <code>canvas</code> and <code>svg</code> become blocks that never exceed their parent's width.</li>
      <li>The full build also hides closed dialogs and respects the <code>hidden</code> attribute.</li>
      <li>The mini build keeps box sizing, headings, lists and media, and adds table border collapsing and frameless iframes. It has no rules for forms, links or dialogs, though the universal rule still strips their margin and padding.</li>
    </ul>
    <p>Every rule, with its source: <a href="{{ '/reference/' | relative_url }}">the reference</a>. Rules sit in <code>@layer reset</code> and use <code>:where()</code>, so your own selectors win. Two rules in the full build are deliberately stronger: the ones that hide closed dialogs and <code>hidden</code> elements.</p>
  </div>
</section>

<section class="band wrap" id="sizes" aria-labelledby="sizes-h">
  <div class="band__label">
    <h2 id="sizes-h">Size</h2>
  </div>
  <div class="band__body">
    <p>The full build is the largest reset in this comparison, and mini is the smallest once compressed. The extra bytes in full are the form, dialog, link, text and table rules that the others leave out or handle differently. Check that you need them before choosing it over mini.</p>
    <div class="scroll" role="region" aria-label="Size comparison table" tabindex="0">
      <table class="sizes">
        <caption>Minified size in bytes, sorted by Brotli size</caption>
        <thead>
          <tr><th scope="col">Reset</th><th scope="col" class="num">Minified</th><th scope="col" class="num">Gzip</th><th scope="col" class="num">Brotli</th><th scope="col"><span class="visually-hidden">Brotli size as a bar</span></th></tr>
        </thead>
        <tbody>
          <tr class="is-ours"><th scope="row">reseter.css {{ site.reseter_version }} mini</th><td class="num">841</td><td class="num">364</td><td class="num">280</td><td><span class="bar" style="--w:29.4%" aria-hidden="true"></span></td></tr>
          <tr><th scope="row">reset-css 5.0.2</th><td class="num">810</td><td class="num">461</td><td class="num">337</td><td><span class="bar" style="--w:35.4%" aria-hidden="true"></span></td></tr>
          <tr><th scope="row">the-new-css-reset 1.11.3</th><td class="num">942</td><td class="num">455</td><td class="num">355</td><td><span class="bar" style="--w:37.3%" aria-hidden="true"></span></td></tr>
          <tr><th scope="row">modern-normalize 3.0.1</th><td class="num">1,113</td><td class="num">609</td><td class="num">473</td><td><span class="bar" style="--w:49.7%" aria-hidden="true"></span></td></tr>
          <tr><th scope="row">normalize.css 8.0.1</th><td class="num">1,751</td><td class="num">758</td><td class="num">582</td><td><span class="bar" style="--w:61.2%" aria-hidden="true"></span></td></tr>
          <tr><th scope="row">sanitize.css 13.0.0</th><td class="num">2,092</td><td class="num">916</td><td class="num">733</td><td><span class="bar" style="--w:77.1%" aria-hidden="true"></span></td></tr>
          <tr class="is-ours"><th scope="row">reseter.css {{ site.reseter_version }} full</th><td class="num">3,244</td><td class="num">1,164</td><td class="num">951</td><td><span class="bar" style="--w:100%" aria-hidden="true"></span></td></tr>
        </tbody>
      </table>
    </div>
    <p class="note">Measured 2026-12-25. Every file was minified with the same Lightning CSS 1.33.0, then compressed with gzip -9 and Brotli. Raw minified size is not the whole story: reset-css is 31 bytes smaller than reseter mini before compression, and the order changes after it. These resets also do different jobs, so a smaller file is not a like-for-like saving.</p>
  </div>
</section>

<section class="band wrap" id="support" aria-labelledby="support-h">
  <div class="band__label">
    <h2 id="support-h">Browser support</h2>
  </div>
  <div class="band__body">
    <p>Both builds put their rules in <code>@layer</code>, so they need <strong>Chrome and Edge 99, Firefox 97 or Safari 15.4</strong>, or later. An older browser skips the layered rules completely and falls back to its own defaults. Newer properties such as <code>text-wrap: balance</code> are ignored where they are not supported, and nothing depends on them.</p>
  </div>
</section>

<section class="band wrap" id="next" aria-labelledby="next-h">
  <div class="band__label">
    <h2 id="next-h">Next</h2>
  </div>
  <div class="band__body">
    <ul class="links" role="list">
      <li><a href="{{ '/getting-started/' | relative_url }}">Get started</a><span>Install, import order, framework recipes, full versus mini.</span></li>
      <li><a href="{{ '/reference/' | relative_url }}">Reference</a><span>All 29 rules, the build that ships each, and known issues in {{ site.reseter_version }}.</span></li>
      <li><a href="{{ '/awesome/' | relative_url }}">In the wild</a><span>Sites that use it, and articles and lists that mention it.</span></li>
      <li><a href="{{ site.changelog }}">Changelog</a><span>What changed in each release.</span></li>
      <li><a href="{{ site.npm }}">npm package</a><span>Published versions and downloads.</span></li>
      <li><a href="{{ site.repo }}">GitHub repository</a><span>Source, issues and contributing.</span></li>
    </ul>
    <p class="note">As of 2026-12-25: 1,275 GitHub stars, 213,477 npm downloads since 2021, and 7.57 million jsDelivr hits in the past year (4.81 million on the npm path and 2.76 million on the GitHub path).</p>
  </div>
</section>
