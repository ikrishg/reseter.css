"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");
const { execFileSync } = require("node:child_process");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const pkg = JSON.parse(read("package.json"));

// Brotli ceilings in bytes. The docs quote the full build's size, so raise a
// limit deliberately, not to make a build pass.
const limits = {
  "dist/index.css": 1100,
  "dist/index.min.css": 1000,
  "dist/mini.css": 350,
  "dist/mini.min.css": 300,
};

for (const [file, limit] of Object.entries(limits)) {
  test(`${file} stays within ${limit} B Brotli`, () => {
    const size = zlib.brotliCompressSync(Buffer.from(read(file))).length;
    assert.ok(size <= limit, `${file} is ${size} B`);
  });
}

test("every exports target is in the published tarball", () => {
  // `npm pack` runs prepack, which generates the css/ aliases.
  const out = execFileSync("npm", ["pack", "--dry-run", "--json"], {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
    shell: process.platform === "win32",
  });
  const packed = new Set(
    [...out.matchAll(/"path":\s*"([^"]+)"/g)].map((match) => match[1])
  );
  const targets = Object.values(pkg.exports).flatMap((target) =>
    typeof target === "string" ? [target] : Object.values(target)
  );
  for (const target of [pkg.main, pkg.style, ...targets]) {
    const file = target.replace(/^\.\//, "");
    assert.ok(packed.has(file), `${file} is missing from the package`);
  }
  // Loaded directly from npm CDNs by existing sites. Removing one breaks them.
  for (const file of [
    "dist/index.css",
    "dist/index.min.css",
    "dist/mini.css",
    "dist/mini.min.css",
    "css/reseter.css",
    "css/reseter.min.css",
  ]) {
    assert.ok(packed.has(file), `${file} is a public CDN path`);
  }
});

test("documented import paths resolve", () => {
  const entries = {
    "reseter.css": "dist/index.min.css",
    "reseter.css/mini": "dist/mini.min.css",
    "reseter.css/dist/index.css": "dist/index.css",
    "reseter.css/dist/index.min.css": "dist/index.min.css",
    "reseter.css/dist/mini.css": "dist/mini.css",
    "reseter.css/dist/mini.min.css": "dist/mini.min.css",
  };
  for (const [specifier, file] of Object.entries(entries)) {
    // Node resolves a package's own name through its exports map.
    assert.equal(require.resolve(specifier), path.join(root, file));
  }
});

// The sources are flat rules, so splitting on braces is enough.
const rulesOf = (css) =>
  [...css.replace(/@charset[^;]+;|@import[^;]+;/g, "").matchAll(/[^{}]+\{[^}]*\}/g)].map(
    ([rule]) => rule.replace(/\s+/g, " ").trim()
  );

test("rules quoted in the reference match the source", () => {
  const dir = path.join(root, "src/components");
  const source = new Set(
    fs.readdirSync(dir).flatMap((file) => rulesOf(read(`src/components/${file}`)))
  );
  const reference = read("docs/reference/index.md");
  const start = reference.indexOf('id="known-issues"');
  const blocks = [...reference.matchAll(/```css\n([\s\S]*?)```/g)]
    // Known issues quotes workarounds, not rules from the source.
    .filter((match) => start === -1 || match.index < start)
    .map((match) => match[1]);
  assert.ok(blocks.length > 20, "expected the reference to quote the rules");
  for (const rule of blocks.flatMap(rulesOf)) {
    assert.ok(source.has(rule), `not in src/components:\n${rule}`);
  }
});

test("docs point at the current version", () => {
  const config = read("docs/_config.yml");
  assert.match(config, new RegExp(`reseter_version: "${pkg.version}"`));
  assert.ok(config.includes(`reseter.css@${pkg.version}`));
  assert.ok(read("README.md").includes(`reseter.css@${pkg.version}/`));
});
