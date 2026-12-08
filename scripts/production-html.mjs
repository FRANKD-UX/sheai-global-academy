import fs from "node:fs";
import path from "node:path";

const assetTags = /<(script|link|img|source|video|audio|track|input)\b[^>]*>/gi;
const attribute = (tag, name) =>
  tag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, "i"))?.[1];

function assetAttributes(tag, name) {
  if (
    name.toLowerCase() === "link" &&
    !/^(?:stylesheet|modulepreload|preload|icon|apple-touch-icon)$/i.test(
      attribute(tag, "rel") || "",
    )
  )
    return [];
  return name.toLowerCase() === "link" ? ["href"] : ["src", "poster", "srcset"];
}

/** Only the known preview origin is rewritten. Unknown hosts/paths fail validation. */
export function normalizeSnapshotAssets(html, previewOrigin, basePath) {
  return html.replace(assetTags, (tag, name) => {
    for (const attr of assetAttributes(tag, name)) {
      tag = tag.replace(
        new RegExp(`(\\b${attr}\\s*=\\s*)(["'])(.*?)\\2`, "gi"),
        (match, prefix, quote, value) => {
          const normalized = value.replace(
            /https?:\/\/[^\s,"'<>]+/gi,
            (raw) => {
              const url = new URL(raw);
              if (url.origin !== previewOrigin) return raw;
              if (!url.pathname.startsWith(basePath))
                throw new Error(
                  `Preview asset outside deployment base: ${raw}`,
                );
              return url.pathname + url.search + url.hash;
            },
          );
          return prefix + quote + normalized + quote;
        },
      );
    }
    return tag;
  });
}

export function assertProductionHtml(
  html,
  { basePath, siteUrl, label = "HTML", assetRoot },
) {
  if (
    /\b(?:localhost|127(?:\.\d{1,3}){3}|0\.0\.0\.0)\b|\[::1\]|file:\/\/|\/@(?:vite|fs|id)\//i.test(
      html,
    )
  )
    throw new Error(`${label}: local development reference found`);
  const site = new URL(siteUrl);
  for (const match of html.matchAll(/(?:https?:)?\/\/[^\s"'<>]+/gi)) {
    const url = new URL(match[0].replaceAll("&amp;", "&"), site);
    if (
      url.port ||
      /^(?:10\.|192\.168\.|169\.254\.|172\.(?:1[6-9]|2\d|3[01])\.)|\.(?:local|localhost|internal|test|invalid)$|^\[(?:fc|fd|fe80)/i.test(
        url.hostname,
      )
    )
      throw new Error(`${label}: environment-specific URL ${url.href}`);
  }
  for (const match of html.matchAll(assetTags)) {
    const [tag, name] = match;
    for (const attr of assetAttributes(tag, name)) {
      const value = attribute(tag, attr);
      if (!value) continue;
      const urls =
        attr === "srcset"
          ? value.split(",").map((v) => v.trim().split(/\s+/)[0])
          : [value];
      for (const raw of urls) {
        if (raw.startsWith("data:")) continue;
        const url = new URL(raw.replaceAll("&amp;", "&"), site);
        if (
          !raw.startsWith(basePath) ||
          raw.startsWith("//") ||
          url.origin !== site.origin ||
          !url.pathname.startsWith(basePath)
        )
          throw new Error(
            `${label}: asset must use deployment base ${basePath}: ${raw}`,
          );
        if (assetRoot) {
          const root = path.resolve(assetRoot),
            file = path.resolve(
              root,
              decodeURIComponent(url.pathname.slice(basePath.length)),
            );
          if (
            !file.startsWith(root + path.sep) ||
            !fs.statSync(file, { throwIfNoEntry: false })?.isFile()
          )
            throw new Error(`${label}: missing or invalid asset ${raw}`);
        }
      }
    }
  }
}

export function auditProductionHtml({
  directory = "dist",
  basePath,
  siteUrl,
  routes,
}) {
  const required = [
    ...routes.map((route) =>
      route === "/" ? "index.html" : `${route.replace(/^\//, "")}/index.html`,
    ),
    "404.html",
  ];
  for (const file of required)
    if (!fs.existsSync(path.join(directory, file)))
      throw new Error(`Missing prerendered route: ${file}`);
  const files = fs
    .readdirSync(directory, { recursive: true })
    .filter((file) => file.endsWith(".html"));
  for (const file of files)
    assertProductionHtml(fs.readFileSync(path.join(directory, file), "utf8"), {
      basePath,
      siteUrl,
      label: file,
      assetRoot: directory,
    });
  return files.length;
}
