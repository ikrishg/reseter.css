// @ts-check
"use strict";

const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

const load = (name) =>
  fs.readFileSync(path.join(__dirname, "..", "dist", `${name}.min.css`), "utf8");
const builds = { full: load("index"), mini: load("mini") };

const render = (page, css, body, extra = "") =>
  page.setContent(
    `<!doctype html><html lang="en"><style>${css}</style><style>${extra}</style><body>${body}</body></html>`
  );

const style = (page, selector, property, pseudo) =>
  page
    .locator(selector)
    .evaluate(
      (el, [prop, pse]) =>
        getComputedStyle(el, pse || undefined).getPropertyValue(prop),
      [property, pseudo]
    );

/** Distance between the element's centre and the viewport's, in px. */
const offCentre = (page, selector) =>
  page.locator(selector).evaluate((el) => {
    const box = el.getBoundingClientRect();
    return Math.abs(box.x + box.width / 2 - document.documentElement.clientWidth / 2);
  });

const PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

for (const [name, css] of Object.entries(builds)) {
  test.describe(`${name} build`, () => {
    test("uses border-box and clears default spacing", async ({ page }) => {
      await render(page, css, "<blockquote>quote</blockquote>");
      expect(await style(page, "blockquote", "box-sizing")).toBe("border-box");
      expect(await style(page, "blockquote", "margin")).toBe("0px");
    });

    test("author styles win at zero specificity", async ({ page }) => {
      await render(
        page,
        css,
        "<h1>a</h1><ul><li>a</li></ul>",
        ":where(h1, ul) { margin: 7px; padding: 7px }"
      );
      for (const el of ["h1", "ul"]) {
        expect(await style(page, el, "margin")).toBe("7px");
        expect(await style(page, el, "padding")).toBe("7px");
      }
    });

    test("keeps the heading scale the same inside sections", async ({ page }) => {
      await render(page, css, "<h1 id=a>a</h1><section><h1 id=b>a</h1></section><h2>a</h2>");
      expect(await style(page, "#a", "font-size")).toBe("32px");
      expect(await style(page, "#b", "font-size")).toBe("32px");
      expect(await style(page, "h2", "font-size")).toBe("24px");
      // The universal rule clears these, so they come from the heading rules.
      for (const [el, margin] of [["#a", 21.44], ["#b", 21.44], ["h2", 19.92]]) {
        const actual = parseFloat(await style(page, el, "margin-block-start"));
        expect(actual).toBeCloseTo(margin, 1);
      }
    });

    test("keeps list markers, except on role=list", async ({ page }) => {
      await render(page, css, "<ul id=a><li>a</ul><ul id=b role=list><li>a</ul>");
      expect(await style(page, "#a", "padding-inline-start")).toBe("40px");
      expect(await style(page, "#a", "list-style-type")).toBe("disc");
      expect(await style(page, "#b", "padding-inline-start")).toBe("0px");
      expect(await style(page, "#b", "list-style-type")).toBe("none");
    });

    test("fits media to its container without losing intrinsic size", async ({ page }) => {
      await render(
        page,
        css,
        `<div style="width:100px"><img src="${PIXEL}" width="400" height="200" alt=""></div>
         <svg width="24" height="24"></svg><canvas width="200" height="50"></canvas>`
      );
      const box = (sel) => page.locator(sel).boundingBox();
      expect((await box("img"))?.width).toBe(100);
      expect(await box("svg")).toMatchObject({ width: 24, height: 24 });
      expect(await box("canvas")).toMatchObject({ width: 200, height: 50 });
    });

    test("hides a closed dialog and shows an open one", async ({ page }) => {
      await render(page, css, "<dialog>hi</dialog>");
      await expect(page.locator("dialog")).toBeHidden();
      await page.locator("dialog").evaluate((el) => /** @type {any} */ (el).showModal());
      await expect(page.locator("dialog")).toBeVisible();
    });
  });
}

test.describe("full build", () => {
  test("form controls inherit the page font", async ({ page }) => {
    await render(
      page,
      builds.full,
      "<button>a</button><input><select><option>a</select><textarea></textarea>",
      "body { font: italic 21px/2 Georgia }"
    );
    for (const el of ["button", "input", "select", "textarea"]) {
      expect(await style(page, el, "font-size")).toBe("21px");
      expect(await style(page, el, "font-style")).toBe("italic");
    }
  });

  test("borders text fields and leaves other inputs alone", async ({ page }) => {
    await render(page, builds.full, "<input id=t><input id=c type=checkbox>", "body { color: rgb(1, 2, 3) }");
    expect(await style(page, "#t", "border-top-width")).toBe("1px");
    expect(await style(page, "#t", "border-top-style")).toBe("solid");
    await render(page, "", "<input id=c type=checkbox>");
    const native = await page.locator("#c").boundingBox();
    await render(page, builds.full, "<input id=c type=checkbox>");
    const reset = await page.locator("#c").boundingBox();
    expect(reset?.width).toBe(native?.width);
  });

  test("only enabled buttons get the pointer cursor", async ({ page }) => {
    await render(page, builds.full, "<button id=a>a</button><button id=b disabled>a</button>");
    expect(await style(page, "#a", "cursor")).toBe("pointer");
    // Engines report either "default" or "auto" here.
    expect(await style(page, "#b", "cursor")).not.toBe("pointer");
  });

  test("hidden beats a class that sets display", async ({ page }) => {
    await render(page, builds.full, "<div class=x hidden>a</div>", ".x { display: flex }");
    await expect(page.locator(".x")).toBeHidden();
  });

  test("a closed dialog stays hidden when a type selector sets display", async ({ page }) => {
    await render(page, builds.full, "<dialog>hi</dialog>", "dialog { display: flex }");
    await expect(page.locator("dialog")).toBeHidden();
  });

  test("centres a modal dialog", async ({ page }) => {
    await render(page, builds.full, "<dialog>hi</dialog>");
    await page.locator("dialog").evaluate((el) => /** @type {any} */ (el).showModal());
    expect(await offCentre(page, "dialog")).toBeLessThanOrEqual(1);
  });
});

/**
 * Bugs in the published 3.0.1. Fixing them changes rendered output, so they
 * wait for a release that says so. `test.fail` asserts that each one still
 * happens: when a fix lands the test goes red until the marker is removed.
 * Each workaround is the one in the docs, under Known issues.
 */
const show = (el) => el.showPopover();
const known = [
  {
    title: "full: a dialog popover becomes visible",
    css: builds.full,
    body: "<dialog popover>hi</dialog>",
    workaround: "dialog:popover-open { display: block }",
    check: async (page) => {
      await page.locator("dialog").evaluate(show);
      expect(await style(page, "dialog", "display")).toBe("block");
    },
  },
  {
    title: "full: input buttons get the same padding as button",
    css: builds.full,
    body: "<input type=submit value=Go>",
    workaround: "[type='button'], [type='reset'], [type='submit'] { padding: 1px 6px }",
    check: async (page) => {
      expect(await style(page, "input", "padding")).toBe("1px 6px");
    },
  },
  {
    title: "full: placeholder contrast reaches 4.5:1 for black on white",
    css: builds.full,
    body: "<input placeholder=hi>",
    workaround: "::placeholder { opacity: 0.6 }",
    check: async (page) => {
      const alpha = Number(await style(page, "input", "opacity", "::placeholder"));
      const c = 1 - alpha;
      const luminance = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      expect(1.05 / (luminance + 0.05)).toBeGreaterThanOrEqual(4.5);
    },
  },
  {
    title: "mini: hidden hides an image",
    css: builds.mini,
    body: `<img hidden src="${PIXEL}" width="50" height="50" alt="">`,
    workaround: "[hidden]:not([hidden='until-found' i]) { display: none }",
    check: async (page) => {
      expect(await style(page, "img", "display")).toBe("none");
    },
  },
  ...Object.entries(builds).map(([name, css]) => ({
    title: `${name}: a popover is centred`,
    css,
    body: "<div popover>hi</div>",
    workaround: "[popover], dialog { margin: auto }",
    check: async (page) => {
      await page.locator("div").evaluate(show);
      expect(await offCentre(page, "div")).toBeLessThanOrEqual(1);
    },
  })),
  {
    title: "mini: a modal dialog is centred",
    css: builds.mini,
    body: "<dialog>hi</dialog>",
    workaround: "[popover], dialog { margin: auto }",
    check: async (page) => {
      await page.locator("dialog").evaluate((el) => el.showModal());
      expect(await offCentre(page, "dialog")).toBeLessThanOrEqual(1);
    },
  },
];

for (const { title, css, body, workaround, check } of known) {
  test.describe("known issue", () => {
    test(title, async ({ page }) => {
      test.fail();
      await render(page, css, body);
      await check(page);
    });

    test(`${title} (documented workaround)`, async ({ page }) => {
      await render(page, css, body, workaround);
      await check(page);
    });
  });
}
