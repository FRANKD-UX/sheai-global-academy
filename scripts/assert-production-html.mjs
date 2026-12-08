import { auditProductionHtml } from "./production-html.mjs";
import { routes } from "./routes.mjs";
import { deployment } from "../deployment.config.mjs";
const { basePath, siteUrl } = deployment();
const count = auditProductionHtml({ basePath, siteUrl, routes });
console.log(
  `Production HTML audit passed: ${count} HTML files (${routes.length} routes plus 404), valid deployment asset paths, no local development URLs.`,
);
