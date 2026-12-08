import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { contact } from "./src/data/contact";
import { deployment } from "./deployment.config.mjs";
const { siteUrl, basePath, indexing, robots } = deployment();
export default defineConfig(({ command, isPreview }) => ({
  base: command === "serve" && !isPreview ? "/" : basePath,
  define: {
    "import.meta.env.VITE_SITE_URL": JSON.stringify(siteUrl),
    "import.meta.env.VITE_INDEXING_MODE": JSON.stringify(indexing),
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "deployment-metadata",
      transformIndexHtml(html) {
        return html
          .replace("__ACADEMY_PHONE__", `+${contact.whatsappNumber}`)
          .replace(
            "<!-- indexing -->",
            `<meta name="robots" content="${robots}">`,
          )
          .replaceAll("https://sheaiglobalacademy.netlify.app/", `${siteUrl}/`)
          .replace(
            'content="/images/social/home.jpg"',
            `content="${siteUrl}/images/social/home.jpg"`,
          );
      },
    },
  ],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules\/(react|react-dom|react-router|scheduler)/,
            },
            {
              name: "motion-vendor",
              test: /node_modules\/(motion|framer-motion)/,
            },
            {
              name: "forms-vendor",
              test: /node_modules\/(zod|react-hook-form|@hookform)/,
            },
          ],
        },
      },
    },
  },
}));
