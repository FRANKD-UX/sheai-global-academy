import fs from "node:fs";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { deployment } from "../deployment.config.mjs";
import { routes } from "./routes.mjs";
export function auditDeployment(directory = "dist", settings = deployment()) {
  const { siteUrl, indexing } = settings;
  const sitemap = fs.readFileSync(`${directory}/sitemap.xml`, "utf8");
  const actual = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((x) => x[1]);
  const expected = routes
    .filter((r) => !["/search", "/sign-in", "/join"].includes(r))
    .map((r) => siteUrl + r);
  assert.deepEqual(
    actual,
    expected,
    "Sitemap must match configured origin and route inventory",
  );
  const robots = fs.readFileSync(`${directory}/robots.txt`, "utf8");
  assert.ok(
    indexing === "preview"
      ? robots.includes("Allow: /") &&
          !robots.includes("Disallow:") &&
          !robots.includes("Sitemap:")
      : robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`),
    "Indexing policy must match build",
  );
  for (const route of [...routes, "/page-not-found"]) {
    const file =
      route === "/page-not-found"
        ? "404.html"
        : route === "/"
          ? "index.html"
          : route.slice(1) + "/index.html";
    const html = fs.readFileSync(`${directory}/${file}`, "utf8");
    const policy = html.match(/<meta name="robots" content="([^"]+)"/)?.[1];
    assert.equal(
      policy,
      indexing === "preview" ||
        ["/search", "/join", "/sign-in", "/page-not-found"].includes(route)
        ? "noindex, nofollow"
        : "index, follow",
      `${route}: indexing policy`,
    );
    const data = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    )?.[1];
    assert.equal(JSON.parse(data).url, siteUrl + "/", "Structured data origin");
  }
  console.log(
    `Deployment audit passed: ${routes.length + 1} HTML files, sitemap, structured data and ${indexing} indexing policy.`,
  );
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  auditDeployment();
