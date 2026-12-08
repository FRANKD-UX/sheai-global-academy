import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  normalizeSnapshotAssets,
  assertProductionHtml,
  auditProductionHtml,
} from "./production-html.mjs";
const settings = {
  basePath: "/sheai-global-academy/",
  siteUrl: "https://frankd-ux.github.io/sheai-global-academy",
};
const valid =
  '<script src="/sheai-global-academy/assets/entry.js"></script><link rel="modulepreload" href="/sheai-global-academy/assets/Passport.js"><img src="/sheai-global-academy/images/book.jpg">';
test("normalizes browser-added lazy-route preloads for any preview port without changing production metadata", () => {
  const html =
    '<link rel="canonical" href="https://frankd-ux.github.io/sheai-global-academy/passport"><link rel="modulepreload" as="script" crossorigin="" href="http://127.0.0.1:4180/sheai-global-academy/assets/Passport.js"><script src="/sheai-global-academy/assets/entry.js"></script>';
  const output = normalizeSnapshotAssets(
    html,
    "http://127.0.0.1:4180",
    settings.basePath,
  );
  assert.match(output, /href="\/sheai-global-academy\/assets\/Passport.js"/);
  assert.match(
    output,
    /href="https:\/\/frankd-ux.github.io\/sheai-global-academy\/passport"/,
  );
  assert.doesNotThrow(() => assertProductionHtml(output, settings));
});
test("rejects loopback, private networks, explicit ports and local tool references anywhere in HTML", () => {
  for (const url of [
    "http://127.0.0.1:4180/a",
    "http://localhost:5173/a",
    "//localhost/a",
    "http://[::1]:4174/a",
    "http://192.168.1.9/a",
    "http://10.0.0.8/a",
    "http://172.20.1.2/a",
    "https://preview.example.com:5173/a",
    "http://build.internal/a",
    "file:///home/build/a",
    "/@vite/client",
    "/@fs/tmp/a",
  ]) {
    assert.throws(
      () => assertProductionHtml(`<meta content="${url}">`, settings),
      undefined,
      url,
    );
  }
});
test("does not silently repair unknown servers or assets outside the deployment base", () => {
  assert.throws(() =>
    normalizeSnapshotAssets(
      '<script src="http://127.0.0.1:4180/assets/wrong.js"></script>',
      "http://127.0.0.1:4180",
      settings.basePath,
    ),
  );
  const html = normalizeSnapshotAssets(
    '<link rel="modulepreload" href="http://127.0.0.1:9999/sheai-global-academy/assets/a.js">',
    "http://127.0.0.1:4180",
    settings.basePath,
  );
  assert.throws(() => assertProductionHtml(html, settings));
});
test("requires base-relative resource URLs, including styles, preloads and responsive images", () => {
  assert.doesNotThrow(() => assertProductionHtml(valid, settings));
  for (const tag of [
    '<script src="/assets/a.js"></script>',
    '<link rel="stylesheet" href="assets/a.css">',
    '<link rel="modulepreload" href="https://another-site.example/assets/a.js">',
    '<link rel="preload" href="https://frankd-ux.github.io/sheai-global-academy/assets/a.js">',
    '<source srcset="/sheai-global-academy/images/a.webp 1x, /images/b.webp 2x">',
  ])
    assert.throws(() => assertProductionHtml(tag, settings), undefined, tag);
});
test("audits every generated HTML file, including 404 and otherwise unlisted HTML, and checks asset existence", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "sheai-html-test-"));
  try {
    fs.mkdirSync(path.join(directory, "assets"));
    fs.writeFileSync(path.join(directory, "assets/chunk.js"), "");
    const html =
      '<script src="/sheai-global-academy/assets/chunk.js"></script>';
    fs.writeFileSync(path.join(directory, "index.html"), html);
    fs.writeFileSync(path.join(directory, "404.html"), html);
    const options = { ...settings, directory, routes: ["/"] };
    assert.equal(auditProductionHtml(options), 2);
    fs.writeFileSync(
      path.join(directory, "extra.html"),
      '<link rel="modulepreload" href="http://localhost:4180/asset.js">',
    );
    assert.throws(() => auditProductionHtml(options), /extra.html/);
    fs.rmSync(path.join(directory, "extra.html"));
    fs.rmSync(path.join(directory, "assets/chunk.js"));
    assert.throws(
      () => auditProductionHtml(options),
      /missing or invalid asset/,
    );
    fs.rmSync(path.join(directory, "404.html"));
    assert.throws(
      () => auditProductionHtml(options),
      /Missing prerendered route/,
    );
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
