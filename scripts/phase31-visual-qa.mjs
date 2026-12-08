import fs from "node:fs";
import { chromium } from "playwright";

const origin = process.env.QA_ORIGIN || "http://127.0.0.1:5173";
const out = "docs/screenshots/phase-3.1/final";
const surfaces = [
  ["home", "/"],
  ["membership", "/membership"],
  ["join", "/join?plan=founding"],
  ["launch", "/launch"],
  ["contact", "/contact?interest=Workshop%20hosting"],
  ["book-one", "/learn/books/the-future-belongs-to-her"],
  ["books", "/learn/books"],
  ["passport", "/passport"],
  ["institutions", "/institutions"],
];

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ reducedMotion: "reduce" });
const errors = [];
const failedRequests = [];
const report = [];

page.on("pageerror", (error) => errors.push(error.message));
page.on("response", (response) => {
  if (response.status() >= 400)
    failedRequests.push({ url: response.url(), status: response.status() });
});

async function prepare(path, width, height) {
  await page.setViewportSize({ width, height });
  await page.goto(origin + path);
  await page.locator("h1").waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    for (const image of document.images) image.loading = "eager";
    await Promise.all(
      [...document.images].map((image) => image.decode().catch(() => {})),
    );
  });
}

try {
  for (const [name, path] of surfaces) {
    for (const [device, width, height] of [
      ["desktop", 1440, 1000],
      ["mobile", 390, 844],
    ]) {
      await prepare(path, width, height);
      const result = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        brokenImages: [...document.images]
          .filter((image) => !image.complete || image.naturalWidth === 0)
          .map((image) => image.src),
      }));
      report.push({ name, device, ...result });
      await page.screenshot({
        path: `${out}/${name}-${device}.jpg`,
        fullPage: true,
        quality: 84,
      });
    }
    console.log("Captured", name);
  }

  await prepare("/", 1440, 1000);
  await page.getByRole("button", { name: "Ask Kitso" }).click();
  await page.getByRole("dialog", { name: "Ask Kitso." }).waitFor();
  await page.screenshot({
    path: `${out}/kitso-desktop.jpg`,
    fullPage: false,
    quality: 84,
  });

  await page.getByRole("button", { name: "Close Ask Kitso" }).click();
  await prepare("/", 390, 844);
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("button", { name: "Ask Kitso" }).click();
  await page.getByRole("dialog", { name: "Ask Kitso." }).waitFor();
  await page.screenshot({
    path: `${out}/kitso-mobile.jpg`,
    fullPage: false,
    quality: 84,
  });

  fs.writeFileSync(
    `${out}/visual-audit.json`,
    JSON.stringify({ origin, report, errors, failedRequests }, null, 2) + "\n",
  );
  if (
    errors.length ||
    failedRequests.length ||
    report.some((item) => item.overflow || item.brokenImages.length)
  )
    throw new Error("Phase 3.1 visual audit found a regression.");
} finally {
  await browser.close();
}
