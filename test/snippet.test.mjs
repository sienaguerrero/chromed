import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readLibrary } from "../site/js/library.js";
import { buildCss, buildHtml } from "../site/js/snippet.js";
import { COLORS, SHINES, SIZES, SWEEP } from "../site/js/styles.js";

const library = readLibrary(readFileSync(new URL("../site/y2k.css", import.meta.url), "utf8"));
const every = Object.keys(COLORS).flatMap((color) =>
  Object.keys(SHINES).flatMap((shine) =>
    Object.keys(SIZES).flatMap((size) => [true, false].map((keep) => ({ color, shine, size, keep }))),
  ),
);

test("every snippet stands alone, with no variables, library names or missing values", () => {
  for (const choice of every) assert.doesNotMatch(buildCss(choice, library), /var\(|y2k|undefined|null/, JSON.stringify(choice));
});

test("the ice logo keeps its own colors and letters, and takes its narrow stripe from the library", () => {
  const css = buildCss({ color: "ice", shine: "narrow", size: "medium", keep: false }, library);
  assert.ok(css.includes("linear-gradient(180deg, #0a86a8 0%, #d2f5fb 36%, #ffffff 47%, #05506e 50%, #097394 64%, #5fd8ee 88%, #ffffff 100%)"));
  assert.ok(css.includes("-webkit-text-stroke: 1px #05506e;"));
  assert.ok(css.includes(`"Arial Black", "Trebuchet MS", Impact, sans-serif;`));
  assert.ok(css.includes(library.stripe));
});

test("every shine turns off for readers who asked for less motion", () => {
  for (const choice of every.filter(({ shine }) => shine !== "none")) {
    assert.match(buildCss(choice, library), /prefers-reduced-motion: reduce\) \{\n  \.chrome-logo \{ animation: none; \}/);
  }
});

test("a shine stops within five seconds unless it was asked to keep going", () => {
  assert.ok(SWEEP.seconds * SWEEP.times < 5);
  const css = (keep) => buildCss({ color: "gold", shine: "smooth", size: "big", keep }, library);
  assert.match(css(false), /animation: chrome-logo-shine 2\.4s linear 2;/);
  assert.match(css(true), /animation: chrome-logo-shine 2\.4s linear infinite;/);
  assert.match(css(true), /Give your readers a way to pause it/);
});

test("a name that wraps gets the whole chrome on every line", () => {
  for (const choice of every) {
    const css = buildCss(choice, library);
    const [, line] = css.match(/px\/([\d.]+) /);
    assert.ok(css.includes(`0 0 / 100% ${line}em;`), JSON.stringify(choice));
  }
});

test("no shine means no animation at all", () => {
  assert.doesNotMatch(buildCss({ color: "ice", shine: "none", size: "small", keep: true }, library), /animation|keyframes|@media/);
});

test("typed markup is copied as text", () => {
  assert.equal(buildHtml(`<img src=x onerror="a">&'`), `<span class="chrome-logo">&lt;img src=x onerror=&quot;a&quot;&gt;&amp;&#39;</span>`);
});

test("a library without the wordmark is refused", () => {
  assert.throws(() => readLibrary(":root { --a: b; }"), /no \.y2k-wordmark/);
});
