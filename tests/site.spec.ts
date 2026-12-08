import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
const source = JSON.parse(fs.readFileSync("src/data/library.json", "utf8"));
const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const routes = [
  "/",
  "/about",
  "/about/founder",
  "/about/institute",
  "/impact",
  "/learn",
  "/learn/pathways",
  "/learn/books",
  "/learn/workshops",
  "/learn/read-it-earn-it",
  "/learn/future-map",
  "/passport",
  "/community",
  "/community/girls",
  "/community/her-voices",
  "/community/her-story",
  "/community/ventures",
  "/events",
  "/events/high-tea",
  "/events/conference",
  "/institutions",
  "/institutions/corporate",
  "/institutions/education",
  "/partnerships",
  "/sponsorship",
  "/membership",
  "/membership/founding",
  "/join",
  "/launch",
  "/sign-in",
  "/shop",
  "/contact",
  "/faq",
  "/search",
  "/privacy",
  "/terms",
  "/accessibility",
];
test("every public route renders with no runtime errors or broken local links", async ({
  page,
}) => {
  test.setTimeout(180000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const found = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("h1")).not.toContainText("There is still");
    for (const url of await page
      .locator('a[href^="/"]')
      .evaluateAll((xs) =>
        xs.map((x) => (x as HTMLAnchorElement).getAttribute("href")!),
      ))
      found.add(url.split(/[?#]/)[0]);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      route,
    ).toBe(true);
  }
  for (const url of found)
    expect(
      routes.includes(url) ||
        /^\/learn\/(books|pathways|workshops)\//.test(url) ||
        /^\/community\/her-voices\//.test(url),
      url,
    ).toBe(true);
  expect(errors).toEqual([]);
});
test("all 100 book pages and ten pathway pages resolve", async ({ page }) => {
  test.setTimeout(180000);
  for (const b of source.books) {
    await page.goto("/learn/books/" + slug(b.t));
    await expect(page.locator("h1")).toHaveText(b.t);
  }
  for (const l of source.levels) {
    await page.goto("/learn/pathways/" + slug(l.t));
    await expect(page.locator("h1")).toHaveText(l.t);
  }
});
test("desktop navigation, keyboard, audience tabs and curriculum", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.getByRole("button", { name: "Learn", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Learn", exact: true }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Learn", exact: true }),
  ).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("tab", { name: "Beginning my AI journey" }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("tab", { name: "Growing my career" }),
  ).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("Bring confidence");
  await page
    .getByRole("button", { name: "Level 07: AI Entrepreneurship", exact: true })
    .click();
  await expect(page.locator(".level-feature")).toContainText(
    "AI Entrepreneurship",
  );
});
test("mobile menu opens, navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  await nav.getByText("Learn", { exact: true }).click();
  await nav.getByRole("link", { name: "The Hundred Books" }).click();
  await expect(page).toHaveURL(/\/learn\/books/);
  await expect(nav).toHaveCount(0);
});
test("books search, filter, save and empty state", async ({ page }) => {
  await page.goto("/learn/books");
  await page.getByLabel("Search books").fill("digital confidence");
  await expect(page.locator(".book-card")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Save Digital Confidence", exact: true })
    .click();
  await page.reload();
  await page.getByLabel("Saved interests").check();
  await expect(page.locator(".book-card")).toHaveCount(1);
  await page.getByLabel("Availability").selectOption("Available now");
  await expect(page.getByText("A different direction?")).toBeVisible();
  await page.getByRole("button", { name: "Reset filters" }).last().click();
  await expect(page.locator(".book-card")).toHaveCount(100);
});
test("pathway objective and level filters work", async ({ page }) => {
  await page.goto("/learn/pathways");
  await page
    .getByLabel("Learning objective")
    .selectOption("Professional growth");
  await expect(page.locator(".pathway-list article")).toHaveCount(3);
  await page.getByLabel("Learning level").selectOption("6");
  await expect(page.locator(".pathway-list article")).toHaveCount(1);
  await page.getByRole("link", { name: "AI Leadership", exact: true }).click();
  await expect(page.locator("h1")).toHaveText("AI Leadership");
});
test("workshops category, search and detail", async ({ page }) => {
  await page.goto("/learn/workshops");
  await page.getByLabel("Category").selectOption("Position");
  await expect(page.locator(".workshop-list article")).toHaveCount(5);
  await page.getByLabel("Search workshops").fill("Personal Future Mapping");
  await expect(page.locator(".workshop-list article")).toHaveCount(1);
  await page
    .getByRole("link", { name: "Personal Future Mapping", exact: true })
    .click();
  await expect(page.locator("h1")).toHaveText("Personal Future Mapping");
  await expect(
    page.getByText("Planned workshop · Dates and facilitators unconfirmed"),
  ).toBeVisible();
});
test("Future Map gives transparent recommendations and allows revision", async ({
  page,
}) => {
  await page.goto("/learn/future-map");
  for (const answer of [
    "Starting out",
    "Lead responsibly",
    "Education and learning",
    "I am curious",
    "Explore innovation",
    "Under an hour",
  ]) {
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page
      .getByRole("button", { name: /Continue|Reveal my direction/ })
      .click();
  }
  await expect(page.locator(".map-result")).toContainText("Digital Awareness");
  await page.getByText("Why this recommendation?").click();
  await expect(
    page.getByText("Starting out always points to Level One.", {
      exact: false,
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Revise my answers" }).click();
  await expect(page.getByRole("radio", { name: "Starting out" })).toBeChecked();
  await page
    .getByRole("radio", { name: "Some experience", exact: true })
    .check();
  await page.getByRole("button", { name: "Continue" }).click();
});
test("membership selection and honest form validation", async ({ page }) => {
  await page.goto("/membership");
  await page.getByRole("button", { name: "Select founding" }).click();
  await expect(page).toHaveURL(/join\?plan=founding/);
  await expect(page.locator(".join-identity h2")).toHaveText(
    "Founding membership.",
  );
  await expect(
    page.getByRole("link", {
      name: "Ask about founding membership",
      exact: true,
    }),
  ).toHaveAttribute("href", /wa.me\/26778594449\?text=/);
  await page.goto("/contact?interest=founding");
  await page
    .getByText("Preview the future enquiry form", { exact: true })
    .click();
  await page.getByRole("button", { name: "Review my interest" }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  await page.getByLabel("Your name", { exact: true }).fill("Test Reader");
  await page
    .getByLabel("Email address", { exact: true })
    .fill("reader@example.com");
  await page
    .getByRole("checkbox", { name: /I understand this form is a preview/ })
    .check();
  await page.getByRole("button", { name: "Review my interest" }).click();
  await expect(page.getByRole("status")).toContainText("Nothing has been sent");
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain(
    "reader@example.com",
  );
});
test("newsletter modal traps focus and closes with Escape", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: /A little intelligence/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(
    page.getByRole("button", { name: /A little intelligence/ }),
  ).toBeFocused();
});
test("search finds catalogue content and recovers from no results", async ({
  page,
}) => {
  await page.goto("/search");
  await page
    .getByRole("searchbox", { name: "Search the Academy", exact: true })
    .fill("Digital Confidence");
  await expect(page.locator(".search-results")).toContainText(
    "Digital Confidence",
  );
  await page
    .getByRole("searchbox", { name: "Search the Academy", exact: true })
    .fill("zzz-no-such-book");
  await expect(page.getByText("No results yet.")).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.getByText("Follow your curiosity.")).toBeVisible();
});
test("story stays private and legacy routes redirect", async ({ page }) => {
  await page.goto("/community/her-story");
  await page
    .getByLabel("Your story, in your own words")
    .fill("This is a private story about knowledge and participation.");
  await page.getByLabel("Age confirmation").selectOption("child");
  await page.getByRole("button", { name: "Review my story" }).click();
  await expect(page.getByRole("alert")).toContainText(/under 18/i);
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain(
    "private story",
  );
  await page.goto("/#book-002");
  await expect(page).toHaveURL(/digital-confidence/);
  await page.goto("/a-page-that-does-not-exist");
  await expect(page.locator("h1")).toContainText("There is still");
});
for (const width of [320, 375, 390, 768, 1024, 1440, 1920])
  test(`responsive layouts at ${width}px`, async ({ page }) => {
    test.setTimeout(90000);
    await page.setViewportSize({ width, height: 1000 });
    for (const route of [
      "/",
      "/learn/books",
      "/learn/pathways",
      "/membership",
      "/institutions",
      "/community/her-voices",
      "/learn/future-map",
    ]) {
      await page.goto(route);
      await expect(page.locator("h1")).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        route,
      ).toBe(true);
    }
  });
for (const route of [
  "/",
  "/learn/books",
  "/learn/future-map",
  "/membership",
  "/institutions",
  "/community/girls",
  "/community/her-voices",
  "/contact",
])
  test(`accessibility ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      results.violations.map((x) => ({
        id: x.id,
        impact: x.impact,
        nodes: x.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  });

test("shared actions retain the original rounded button identity and keyboard states", async ({
  page,
}) => {
  await page.goto("/");
  const primary = page.getByRole("link", {
    name: "Explore your learning journey",
    exact: true,
  });
  await expect(primary).toHaveCSS("border-radius", "999px");
  await expect(primary).toHaveCSS("justify-content", "center");
  await expect(primary).toHaveCSS("min-height", "50px");
  const before = await primary.evaluate(
    (el) => getComputedStyle(el).backgroundColor,
  );
  await primary.hover();
  await expect
    .poll(() => primary.evaluate((el) => getComputedStyle(el).backgroundColor))
    .not.toBe(before);
  await primary.focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(primary).toBeFocused();
  await expect(primary).toHaveCSS("outline-style", "solid");
  await primary.click();
  await expect(page).toHaveURL(/learn\/pathways/);
  await page.goto("/learn/future-map");
  await expect(
    page.getByRole("button", { name: "Continue", exact: true }),
  ).toBeDisabled();
  await page.getByRole("radio", { name: "Starting out", exact: true }).check();
  await expect(
    page.getByRole("button", { name: "Continue", exact: true }),
  ).toBeEnabled();
});

test("decorative diagonal arrows are absent from executable source and rendered controls", async ({
  page,
}) => {
  test.setTimeout(120000);
  for (const file of fs
    .readdirSync("src", { recursive: true })
    .filter((file) => /\.(tsx?|css)$/.test(String(file)))) {
    const contents = fs.readFileSync(`src/${file}`, "utf8");
    expect(contents, String(file)).not.toMatch(
      /ArrowUpRight|MoveUpRight|ExternalLink|\u2197|&#(?:8599|x2197);|\\2197/i,
    );
  }
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("body")).not.toContainText("\u2197");
    await expect(
      page.locator(
        ".lucide-arrow-up-right,.lucide-move-up-right,.lucide-external-link",
      ),
    ).toHaveCount(0);
    const purposes = await page
      .locator("button,a.icon-button,a.catalogue-explore")
      .evaluateAll((elements) =>
        elements.map(
          (element) =>
            element.getAttribute("aria-label") || element.textContent?.trim(),
        ),
      );
    expect(
      purposes.every(Boolean),
      `All controls on ${route} need an accessible purpose`,
    ).toBe(true);
  }
});
