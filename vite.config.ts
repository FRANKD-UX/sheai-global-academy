import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
const siteUrl = (
  process.env.SITE_URL || "https://sheaiglobalacademy.netlify.app"
).replace(/\/$/, "");
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  define: { "import.meta.env.VITE_SITE_URL": JSON.stringify(siteUrl) },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "deployment-metadata",
      transformIndexHtml(html) {
        return html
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
});
