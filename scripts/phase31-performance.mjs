import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const externalOrigin = process.env.QA_ORIGIN;
const origin = externalOrigin || "https://phase31.local";
const routes = [
  ["home", "/"],
  ["passport", "/passport"],
  ["books", "/learn/books"],
  ["membership", "/membership"],
  ["institutions", "/institutions"],
];
const browser = await chromium.launch({
  executablePath:
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const results = [];
const mimeTypes = {
  ".css": "text/css",
  ".html": "text/html",
  ".jpg": "image/jpeg",
  ".js": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

try {
  for (const [name, routePath] of routes) {
    const runs = [];
    for (let run = 1; run <= 3; run++) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 1,
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      if (!externalOrigin) {
        await page.route(`${origin}/**`, async (route) => {
          const pathname = decodeURIComponent(
            new URL(route.request().url()).pathname,
          );
          const requested = pathname === "/" ? "index.html" : pathname.slice(1);
          const candidate = path.resolve("dist", requested);
          const dist = path.resolve("dist");
          const file =
            candidate.startsWith(dist) &&
            fs.existsSync(candidate) &&
            fs.statSync(candidate).isFile()
              ? candidate
              : path.join(dist, "index.html");
          const extension = path.extname(file);
          await route.fulfill({
            path: file,
            contentType: mimeTypes[extension] || "application/octet-stream",
          });
        });
      }
      const cdp = await context.newCDPSession(page);
      await cdp.send("Network.enable");
      await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await cdp.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 150,
        downloadThroughput: 1600000 / 8,
        uploadThroughput: 750000 / 8,
      });
      let transferredBytes = 0;
      let requests = 0;
      cdp.on(
        "Network.loadingFinished",
        (event) => (transferredBytes += event.encodedDataLength),
      );
      cdp.on("Network.requestWillBeSent", () => requests++);
      await page.addInitScript(() => {
        window.__metrics = { lcp: 0, cls: 0, longTaskBlocking: 0 };
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries())
            window.__metrics.lcp = entry.startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries())
            if (!entry.hadRecentInput) window.__metrics.cls += entry.value;
        }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries())
            window.__metrics.longTaskBlocking += Math.max(
              0,
              entry.duration - 50,
            );
        }).observe({ type: "longtask", buffered: true });
      });
      await page.goto(origin + routePath, {
        waitUntil: "load",
        timeout: 60000,
      });
      await page.waitForTimeout(3000);
      const metrics = await page.evaluate(() => ({
        ...window.__metrics,
        fcp: performance.getEntriesByName("first-contentful-paint")[0]
          ?.startTime,
        ttfb: performance.getEntriesByType("navigation")[0]?.responseStart,
      }));
      runs.push({ run, ...metrics, transferredBytes, requests });
      await context.close();
    }
    results.push({ name, path: routePath, runs });
    console.log("Measured", name, runs);
  }
  fs.mkdirSync("docs/screenshots/phase-3.1", { recursive: true });
  fs.writeFileSync(
    "docs/screenshots/phase-3.1/performance-final.json",
    JSON.stringify(
      {
        origin,
        method:
          "Chrome CDP lab: three fresh 390×844 contexts per route, cache disabled, CPU 4× slowdown, 1.6Mbps down/750Kbps up/150ms latency; metrics collected through network idle plus three seconds. These are local lab observations, not field Core Web Vitals or Lighthouse scores.",
        historicalComparison:
          "The equivalent Phase 3 homepage median was LCP 3,260ms, FCP 1,372ms, observed CLS 0.00025 and long-task blocking 174ms.",
        results,
      },
      null,
      2,
    ) + "\n",
  );
} finally {
  await browser.close();
}
