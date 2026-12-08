import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { routes } from "./routes.mjs";
import { deployment } from "../deployment.config.mjs";
export function seoContents(settings = deployment()) {
  const { siteUrl: origin, indexing } = settings;
  return {
    sitemap: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
      .filter((r) => !["/search", "/sign-in", "/join"].includes(r))
      .map((r) => `<url><loc>${origin}${r}</loc></url>`)
      .join("\n")}\n</urlset>\n`,
    // Crawlers must be allowed to fetch HTML to see noindex. Neither setting is an access control.
    robots: `User-agent: *\nAllow: /\n${indexing === "public" ? `Sitemap: ${origin}/sitemap.xml\n` : ""}`,
  };
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const { sitemap, robots } = seoContents();
  fs.writeFileSync("public/sitemap.xml", sitemap);
  fs.writeFileSync("public/robots.txt", robots);
  console.log(
    `Generated sitemap for ${routes.length} public routes. Set SITE_URL to change the deployment origin.`,
  );
}
