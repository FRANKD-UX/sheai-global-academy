import fs from "node:fs";
import { chromium } from "playwright";
const origin = process.env.QA_ORIGIN || "http://127.0.0.1:5173";
const out = `docs/screenshots/phase-3.1/${process.env.QA_STAGE || "final"}`;
const routeUrl = (path) => {
  const url = new URL(origin + path);
  if (!url.pathname.endsWith("/")) url.pathname += "/";
  return url.href;
};
const surfaces = [
  ["home", "/"],
  ["passport", "/passport"],
  ["join", "/join?plan=founding&currency=BWP"],
  ["launch", "/launch"],
  ["contact", "/contact?interest=workshops"],
  ["pathways", "/learn/pathways"],
  ["books", "/learn/books"],
  ["book-one", "/learn/books/the-future-belongs-to-her"],
  ["workshops", "/learn/workshops"],
  ["membership", "/membership"],
  ["founder", "/about/founder"],
  ["girls", "/community/girls"],
  ["high-tea", "/events/high-tea"],
  ["conference", "/events/conference"],
  ["voices", "/community/her-voices"],
  ["partnerships", "/partnerships"],
];
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ reducedMotion: "reduce" });
const errors = [],
  broken = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("response", (response) => {
  if (response.status() >= 400)
    broken.push({ url: response.url(), status: response.status() });
});
const report = [];
try {
  for (const [name, path] of surfaces) {
    for (const [device, width, height] of [
      ["desktop", 1440, 1000],
      ["mobile", 390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(routeUrl(path));
      await page.locator("h1").waitFor();
      await page.evaluate(() => document.fonts.ready);
      // Trigger every native lazy image before full-page photography, without changing production loading behaviour.
      await page.evaluate(async () => {
        for (const image of document.images) {
          image.loading = "eager";
        }
        await Promise.all(
          [...document.images].map((i) => i.decode().catch(() => {})),
        );
      });
      for (
        let y = 0;
        y < (await page.evaluate(() => document.body.scrollHeight));
        y += 750
      ) {
        await page.evaluate((y) => scrollTo(0, y), y);
        await page.waitForTimeout(20);
      }
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(120);
      const result = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        brokenImages: [...document.images]
          .filter((i) => !i.complete || i.naturalWidth === 0)
          .map((i) => i.src),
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
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(origin + "/");
  await page.getByRole("button", { name: "Learn", exact: true }).click();
  await page.screenshot({ path: `${out}/navigation-desktop.jpg`, quality: 84 });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + "/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.screenshot({ path: `${out}/navigation-mobile.jpg`, quality: 84 });
  for (const width of [320, 375, 390, 430, 768, 1024, 1920]) {
    await page.setViewportSize({ width, height: width === 768 ? 1024 : 844 });
    await page.goto(origin + "/");
    await page.locator("h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${out}/home-${width}.jpg`, quality: 84 });
  }
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto(routeUrl("/passport"));
  await page.locator("h1").waitFor();
  await page.screenshot({
    path: `${out}/passport-tablet.jpg`,
    fullPage: true,
    quality: 84,
  });
  for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width <= 650 ? 844 : 1000 });
    await page.goto(origin + "/");
    const headerGuide = page
      .locator(".header-actions")
      .getByRole("button", { name: "Ask Kitso" });
    if (await headerGuide.isVisible()) await headerGuide.click();
    else if (
      await page.getByRole("button", { name: "Open navigation" }).isVisible()
    ) {
      await page.getByRole("button", { name: "Open navigation" }).click();
      await page
        .getByRole("navigation", { name: "Mobile navigation" })
        .getByRole("button", { name: "Ask Kitso", exact: true })
        .click();
    } else await page.locator(".footer-guide").click();
    await page.getByRole("dialog", { name: "Kitso", exact: true }).waitFor();
    await page
      .getByRole("button", {
        name: "I am new to AI. Where should I begin?",
        exact: true,
      })
      .click();
    report.push({
      name: "kitso",
      device: `${width}px`,
      overflow: await page
        .getByRole("dialog", { name: "Kitso", exact: true })
        .evaluate((d) => d.scrollWidth > d.clientWidth + 1),
      brokenImages: [],
    });
    await page.screenshot({ path: `${out}/kitso-${width}.jpg`, quality: 84 });
    await page.keyboard.press("Escape");
  }
  fs.writeFileSync(
    `${out}/visual-audit.json`,
    JSON.stringify(
      { origin, report, errors, failedRequests: broken },
      null,
      2,
    ) + "\n",
  );
  if (
    errors.length ||
    broken.length ||
    report.some((r) => r.overflow || r.brokenImages.length)
  )
    throw new Error(
      "Visual audit found runtime, asset or overflow regressions.",
    );
} finally {
  await browser.close();
}
