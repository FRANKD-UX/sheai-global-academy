import fs from "node:fs";
import { routes } from "./routes.mjs";
const origin = (
  process.env.SITE_URL || "https://sheaiglobalacademy.netlify.app"
).replace(/\/$/, "");
fs.writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .filter((r) => !["/search", "/sign-in", "/join"].includes(r))
    .map((r) => `<url><loc>${origin}${r}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);
fs.writeFileSync(
  "public/robots.txt",
  `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
);
console.log(
  `Generated sitemap for ${routes.length} public routes. Set SITE_URL to change the deployment origin.`,
);
