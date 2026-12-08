import { test } from "node:test";
import assert from "node:assert/strict";
import { deployment } from "../deployment.config.mjs";
test("supports repository hosting and a future root-domain configuration", () => {
  assert.equal(deployment({}).basePath, "/sheai-global-academy/");
  assert.deepEqual(
    deployment({
      SITE_URL: "https://academy.example",
      BASE_PATH: "/",
      INDEXING_MODE: "preview",
    }),
    {
      siteUrl: "https://academy.example",
      basePath: "/",
      indexing: "preview",
      robots: "noindex, nofollow",
    },
  );
});
test("rejects inconsistent origins, local references and invalid indexing modes", () => {
  for (const env of [
    { SITE_URL: "http://localhost:4180" },
    { SITE_URL: "https://127.0.0.1" },
    { SITE_URL: "https://academy.example:4180" },
    { SITE_URL: "https://academy.example", BASE_PATH: "/wrong/" },
    { INDEXING_MODE: "secret" },
  ])
    assert.throws(() => deployment(env));
});

test("deployment audit rejects stale sitemap origins and wrong page indexing policies", async () => {
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  const { routes } = await import("./routes.mjs");
  const { auditDeployment } = await import("./verify-deployment.mjs");
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "sheai-deployment-"));
  const settings = deployment({
    SITE_URL: "https://academy.example",
    BASE_PATH: "/",
  });
  try {
    for (const route of [...routes, "/page-not-found"]) {
      const file = path.join(
        directory,
        route === "/page-not-found"
          ? "404.html"
          : route === "/"
            ? "index.html"
            : route.slice(1) + "/index.html",
      );
      fs.mkdirSync(path.dirname(file), { recursive: true });
      const noindex = [
        "/search",
        "/join",
        "/sign-in",
        "/page-not-found",
      ].includes(route);
      fs.writeFileSync(
        file,
        `<meta name="robots" content="${noindex ? "noindex, nofollow" : "index, follow"}"><script type="application/ld+json">{"url":"${settings.siteUrl}/"}</script>`,
      );
    }
    const sitemap = `<urlset>${routes
      .filter((r) => !["/search", "/sign-in", "/join"].includes(r))
      .map((r) => `<url><loc>${settings.siteUrl}${r}</loc></url>`)
      .join("")}</urlset>`;
    fs.writeFileSync(path.join(directory, "sitemap.xml"), sitemap);
    fs.writeFileSync(
      path.join(directory, "robots.txt"),
      `Sitemap: ${settings.siteUrl}/sitemap.xml`,
    );
    auditDeployment(directory, settings);
    const index = path.join(directory, "index.html"),
      html = fs.readFileSync(index, "utf8");
    fs.writeFileSync(index, html.replace("index, follow", "noindex, follow"));
    assert.throws(
      () => auditDeployment(directory, settings),
      /indexing policy/,
    );
    fs.writeFileSync(index, html);
    fs.writeFileSync(
      path.join(directory, "sitemap.xml"),
      sitemap.replaceAll("academy.example", "wrong.example"),
    );
    assert.throws(() => auditDeployment(directory, settings), /Sitemap/);
    fs.writeFileSync(path.join(directory, "sitemap.xml"), sitemap);
    const previewSettings = deployment({
      SITE_URL: "https://academy.example",
      BASE_PATH: "/",
      INDEXING_MODE: "preview",
    });
    const { seoContents } = await import("./seo.mjs");
    fs.writeFileSync(
      path.join(directory, "robots.txt"),
      seoContents(previewSettings).robots,
    );
    for (const route of [...routes, "/page-not-found"]) {
      const file = path.join(
        directory,
        route === "/page-not-found"
          ? "404.html"
          : route === "/"
            ? "index.html"
            : route.slice(1) + "/index.html",
      );
      fs.writeFileSync(
        file,
        fs
          .readFileSync(file, "utf8")
          .replace(
            /<meta name="robots" content="[^"]+">/,
            '<meta name="robots" content="noindex, nofollow">',
          ),
      );
    }
    auditDeployment(directory, previewSettings);
    fs.writeFileSync(index, html);
    assert.throws(
      () => auditDeployment(directory, previewSettings),
      /indexing policy/,
    );
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test("preview SEO permits fetching noindex HTML without advertising a preview sitemap", async () => {
  const { seoContents } = await import("./seo.mjs");
  const preview = seoContents(
    deployment({
      SITE_URL: "https://academy.example",
      BASE_PATH: "/",
      INDEXING_MODE: "preview",
    }),
  );
  assert.match(preview.robots, /Allow: \//);
  assert.doesNotMatch(preview.robots, /Disallow:|Sitemap:/);
  const live = seoContents(deployment({}));
  assert.match(
    live.robots,
    /Sitemap: https:\/\/frankd-ux.github.io\/sheai-global-academy\/sitemap.xml/,
  );
});
