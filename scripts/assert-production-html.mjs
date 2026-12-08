import { auditProductionHtml } from "./production-html.mjs";
import { routes } from "./routes.mjs";
const count = auditProductionHtml({
  basePath: process.env.BASE_PATH || "/sheai-global-academy/",
  siteUrl:
    process.env.SITE_URL || "https://frankd-ux.github.io/sheai-global-academy",
  routes,
});
console.log(
  `Production HTML audit passed: ${count} HTML files (${routes.length} routes plus 404), valid deployment asset paths, no local development URLs.`,
);
