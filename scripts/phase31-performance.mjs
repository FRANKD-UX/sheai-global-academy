import fs from "node:fs";
import { chromium } from "playwright";
const origin =
  process.env.QA_ORIGIN || "http://127.0.0.1:4176/sheai-global-academy";
const stage = process.env.QA_STAGE || "final";
const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const runs = [];
const routes = [
  "/",
  "/passport",
  "/learn/books",
  "/membership",
  "/institutions",
];
try {
  for (const route of routes)
    for (let i = 0; i < 3; i++) {
      const context = await browser.newContext({
          viewport: { width: 390, height: 844 },
          reducedMotion: "reduce",
        }),
        page = await context.newPage(),
        cdp = await context.newCDPSession(page);
      await cdp.send("Network.enable");
      await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await cdp.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 150,
        downloadThroughput: 1600000 / 8,
        uploadThroughput: 750000 / 8,
      });
      let bytes = 0,
        requests = 0;
      cdp.on("Network.loadingFinished", (e) => (bytes += e.encodedDataLength));
      cdp.on("Network.requestWillBeSent", () => requests++);
      await page.addInitScript(() => {
        window.__metrics = { lcp: 0, cls: 0, longTaskBlocking: 0 };
        new PerformanceObserver((l) => {
          for (const e of l.getEntries()) {
            window.__metrics.lcp = e.startTime;
            window.__metrics.lcpElement = {
              tag: e.element?.tagName,
              class: e.element?.className,
              text: e.element?.textContent?.slice(0, 100),
              url: e.url,
            };
          }
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((l) => {
          for (const e of l.getEntries())
            if (!e.hadRecentInput) window.__metrics.cls += e.value;
        }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((l) => {
          for (const e of l.getEntries())
            window.__metrics.longTaskBlocking += Math.max(0, e.duration - 50);
        }).observe({ type: "longtask", buffered: true });
      });
      await page.goto(origin + (route === "/" ? "/" : route + "/"), {
        waitUntil: "networkidle",
      });
      await page.waitForTimeout(3000);
      const metrics = await page.evaluate(() => ({
        ...window.__metrics,
        resources: performance.getEntriesByType("resource").map((r) => ({
          name: new URL(r.name).pathname,
          type: r.initiatorType,
          bytes: r.encodedBodySize,
          start: r.startTime,
          end: r.responseEnd,
        })),
        fcp: performance.getEntriesByName("first-contentful-paint")[0]
          ?.startTime,
        ttfb: performance.getEntriesByType("navigation")[0].responseStart,
        domContentLoaded:
          performance.getEntriesByType("navigation")[0]
            .domContentLoadedEventEnd,
      }));
      runs.push({
        route,
        run: i + 1,
        ...metrics,
        transferredBytes: bytes,
        requests,
      });
      await context.close();
    }
  fs.writeFileSync(
    `docs/screenshots/phase-3.1/performance-${stage}.json`,
    JSON.stringify(
      {
        origin,
        method:
          "Chrome CDP lab: fresh context, cache disabled, 390×844, CPU 4× slowdown, 1.6Mbps down/750Kbps up/150ms latency; metrics collected through network idle plus 3 seconds. Observed CLS and long-task blocking are lab-window values, not field Core Web Vitals or a Lighthouse score.",
        runs,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(runs);
} finally {
  await browser.close();
}
