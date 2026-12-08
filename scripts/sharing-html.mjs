import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
function decode(s) {
  return s
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}
function meta(html, name) {
  const tag = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map((x) => x[0])
    .find((x) =>
      new RegExp(
        `(?:name|property)=["']${name.replaceAll(":", "\\:")}["']`,
      ).test(x),
    );
  return decode(tag?.match(/\bcontent=(["'])(.*?)\1/)?.[2] || "");
}
function jpegSize(buffer) {
  for (let i = 2; i < buffer.length;) {
    const marker = buffer[i + 1],
      length = buffer.readUInt16BE(i + 2);
    if ([0xc0, 0xc1, 0xc2].includes(marker))
      return [buffer.readUInt16BE(i + 7), buffer.readUInt16BE(i + 5)];
    i += length + 2;
  }
  throw new Error("JPEG size not found");
}
export function auditSharingHtml({ directory = "dist", siteUrl, routes }) {
  const images = new Set();
  for (const route of [...routes, "/page-not-found"]) {
    const file = path.join(
      directory,
      route === "/page-not-found"
        ? "404.html"
        : route === "/"
          ? "index.html"
          : route.slice(1) + "/index.html",
    );
    const html = fs.readFileSync(file, "utf8"),
      url = siteUrl + (route === "/" ? "/" : route);
    assert.equal(meta(html, "og:url"), url, `${route}: Open Graph URL`);
    const canonical = decode(
      html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1] || "",
    );
    assert.equal(canonical, url, `${route}: canonical URL`);
    assert.ok(
      meta(html, "description").length > 40,
      `${route}: meaningful description`,
    );
    assert.equal(meta(html, "og:description"), meta(html, "description"));
    assert.equal(meta(html, "twitter:description"), meta(html, "description"));
    assert.equal(meta(html, "twitter:card"), "summary_large_image");
    const image = meta(html, "og:image");
    assert.ok(
      image.startsWith(siteUrl + "/images/social/"),
      `${route}: sharing image base`,
    );
    assert.equal(meta(html, "twitter:image"), image);
    assert.ok(meta(html, "og:image:alt").length > 30);
    assert.equal(meta(html, "twitter:image:alt"), meta(html, "og:image:alt"));
    assert.equal(meta(html, "og:image:width"), "1200");
    assert.equal(meta(html, "og:image:height"), "630");
    images.add(image.slice(siteUrl.length));
  }
  for (const image of images) {
    const bytes = fs.readFileSync(path.join(directory, image));
    assert.deepEqual(jpegSize(bytes), [1200, 630], image);
    assert.ok(bytes.length < 250000, `${image}: sharing asset size`);
  }
  console.log(
    `Sharing metadata audit passed: ${routes.length + 1} HTML files, ${images.size} images at 1200×630, canonical/OG/Twitter URLs and descriptions.`,
  );
  return images.size;
}
