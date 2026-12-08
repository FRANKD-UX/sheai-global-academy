import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import { routes } from "./routes.mjs";
if (!fs.existsSync("dist/index.html"))
  throw new Error("Run npm run build before prerendering.");
const port = Number(process.env.PRERENDER_PORT || 4174);
const basePath = (process.env.BASE_PATH || "/").replace(/\/?$/, "/");
const origin = (
  process.env.SITE_URL || "https://sheaiglobalacademy.netlify.app"
).replace(/\/$/, "");
const server = spawn(
  process.execPath,
  [
    "node_modules/vite/bin/vite.js",
    "preview",
    "--port",
    String(port),
    "--strictPort",
    "--host",
    "127.0.0.1",
  ],
  { stdio: "ignore" },
);
let browser;
try {
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(`http://127.0.0.1:${port}${basePath}`);
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 150));
    }
  }
  const executablePath =
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ||
    (fs.existsSync("/usr/bin/google-chrome")
      ? "/usr/bin/google-chrome"
      : undefined);
  browser = await chromium.launch({
    headless: true,
    executablePath,
    args: ["--no-sandbox"],
  });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  });
  for (const route of routes) {
    await page.goto(
      `http://127.0.0.1:${port}${basePath}${route.replace(/^\//, "")}`,
      {
        waitUntil: "networkidle",
      },
    );
    await page.locator("h1").waitFor();
    await page.evaluate((url) => {
      let link = document.querySelector("link[rel=canonical]");
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.append(link);
      }
      link.href = url;
      document
        .querySelectorAll("style[data-vite-dev-id]")
        .forEach((x) => x.remove());
    }, origin + route);
    // Browser snapshots provide crawlable initial HTML. React creates the interactive client tree on load.
    const html = await page.content();
    const destination = path.join(
      "dist",
      route === "/" ? "index.html" : `${route.slice(1)}/index.html`,
    );
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, html);
  }
  await page.goto(`http://127.0.0.1:${port}${basePath}page-not-found`, {
    waitUntil: "networkidle",
  });
  await page.locator("h1").waitFor();
  fs.writeFileSync("dist/404.html", await page.content());
  fs.writeFileSync("dist/.nojekyll", "");
  console.log(
    `Prerendered ${routes.length} routes and a custom 404 into dist/.`,
  );
} finally {
  await browser?.close();
  server.kill();
}
