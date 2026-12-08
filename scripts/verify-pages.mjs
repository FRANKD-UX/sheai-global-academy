import { deployment } from "../deployment.config.mjs";
const { basePath, siteUrl } = deployment();
import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";
import { routes } from "./routes.mjs";
import { assertProductionHtml } from "./production-html.mjs";
const origin = (process.env.PAGES_ORIGIN || siteUrl).replace(/\/$/, "");
const browser = await chromium.launch({
  headless: true,
  executablePath:
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ||
    (fs.existsSync("/usr/bin/google-chrome")
      ? "/usr/bin/google-chrome"
      : undefined),
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
    extraHTTPHeaders: { "Cache-Control": "no-cache" },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (let i = 0; i < routes.length; i += 8) {
    await Promise.all(
      routes.slice(i, i + 8).map(async (route) => {
        const response = await page.request.get(
          origin + (route.endsWith("/") ? route : route + "/"),
          {
            timeout: 60000,
          },
        );
        assert.equal(response.status(), 200, route + " must serve static HTML");
        const html = await response.text();
        assert.ok(
          html.includes(`rel="canonical" href="${siteUrl}${route}"`),
          `${route} must serve its own prerendered HTML, not the homepage fallback`,
        );
        assertProductionHtml(html, {
          basePath,
          siteUrl,
          label: route,
        });
        assert.doesNotMatch(
          html,
          /\u2197|lucide-(?:arrow-up-right|move-up-right|external-link)/,
          route + " must not contain decorative diagonal arrows",
        );
        assert.match(
          html,
          /<h1[ >]/,
          route + " must include prerendered content",
        );
      }),
    );
  }
  const notFound = await page.request.get(origin + "/404.html");
  assert.equal(notFound.status(), 200);
  assertProductionHtml(await notFound.text(), {
    basePath,
    siteUrl,
    label: "404.html",
  });
  for (const route of [
    "/",
    "/about/",
    "/learn/books/",
    "/learn/books/digital-confidence/",
    "/membership/",
    "/institutions/",
    "/community/her-voices/",
    "/learn/future-map/",
    "/passport/",
  ]) {
    await page.goto(origin + (route.endsWith("/") ? route : route + "/"), {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    await page.locator("h1").waitFor();
    assert.doesNotMatch(
      await page.locator("h1").innerText(),
      /There is still/,
      "Unexpected 404 for " + route,
    );
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 900) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 10));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForFunction(
      () =>
        Array.from(document.images).every(
          (img) => img.complete && img.naturalWidth > 0,
        ),
      null,
      { timeout: 30000 },
    );
    assert.deepEqual(
      await page
        .locator("img")
        .evaluateAll((xs) =>
          xs.filter((x) => !x.complete || !x.naturalWidth).map((x) => x.src),
        ),
      [],
      "Broken images on " + route,
    );
  }
  await page.goto(origin + "/");
  assert.equal(
    await page
      .locator("main .button")
      .first()
      .evaluate((element) => getComputedStyle(element).borderRadius),
    "999px",
    "The deployed button system must match the verified original identity",
  );
  await page.goto(origin + "/learn/books/");
  await page.getByLabel("Search books").fill("Digital Confidence");
  assert.equal(await page.locator(".book-card").count(), 1);
  await page
    .getByRole("link", { name: "Digital Confidence", exact: true })
    .click();
  assert.match(page.url(), /\/learn\/books\/digital-confidence/);
  await page.reload();
  assert.equal(await page.locator("h1").innerText(), "Digital Confidence");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + "/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  await nav.getByText("Learn", { exact: true }).click();
  await nav.getByRole("link", { name: "The Hundred Books" }).click();
  assert.match(page.url(), /\/learn\/books/);
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
    true,
  );
  await page.goto(origin + "/passport/");
  await page.getByRole("tab", { name: /AI Innovation/ }).click();
  assert.match(await page.getByRole("tabpanel").innerText(), /AI Innovation/);
  await page
    .locator(".ecosystem")
    .getByRole("button", { name: /The four houses/ })
    .click();
  assert.match(
    await page.locator(".ecosystem-detail").innerText(),
    /SHE.AI Capital/,
  );
  await page
    .getByRole("tabpanel")
    .getByRole("link", { name: "Explore this learning level" })
    .click();
  assert.match(page.url(), /\/learn\/pathways\/ai-innovation/);
  await page.goto(origin + "/join/?plan=founding&currency=BWP");
  assert.match(await page.locator(".join-price").innerText(), /P5,000\s*BWP/);
  assert.match(
    await page
      .getByRole("link", { name: "Ask about Founding Member", exact: true })
      .getAttribute("href"),
    /wa.me\/26778594449/,
  );
  await page.goto(origin + "/launch/");
  assert.match(
    await page.locator(".launch-overview").innerText(),
    /In editorial/,
  );
  await page.goto(origin + "/");
  await page
    .getByRole("button", { name: "AI guide Ask Kitso", exact: true })
    .click();
  const guide = page.getByRole("dialog", { name: "Ask Kitso", exact: true });
  await guide
    .getByRole("textbox", { name: "What would you like to know?" })
    .fill("What is the Entrepreneurship Passport?");
  await guide.getByRole("button", { name: "Find an answer" }).click();
  await guide.locator(".kitso-response").waitFor();
  assert.match(
    await guide.locator(".kitso-response").innerText(),
    /issues no record or credential/,
  );
  await page.keyboard.press("Escape");
  assert.equal(await guide.count(), 0);
  assert.deepEqual(errors, []);
  console.log(
    `Verified ${routes.length} static routes plus 404 HTML URL assertions, images, direct links, reload, catalogue filtering, mobile navigation, Passport editions, ecosystem controls, Join, launch and Kitso at ${origin}/`,
  );
} finally {
  await browser.close();
}
