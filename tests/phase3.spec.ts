import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("mobile first views keep membership visible and main actions within reach", async ({
  page,
}) => {
  for (const width of [320, 375, 390, 430, 768]) {
    await page.setViewportSize({ width, height: width === 768 ? 1024 : 844 });
    await page.goto("/");
    await expect(page.locator(".header-actions .header-join")).toBeVisible();
    const cta = await page.locator(".hero .button").boundingBox();
    expect(cta!.y + cta!.height).toBeLessThan(width === 768 ? 1024 : 844);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    ).toBe(true);
    await page.getByRole("button", { name: "Dismiss announcement" }).click();
    await page.getByRole("button", { name: "Open navigation" }).click();
    const header = await page.locator(".site-header").boundingBox(),
      menu = await page
        .getByRole("navigation", { name: "Mobile navigation" })
        .boundingBox();
    expect(Math.abs(menu!.y - header!.y - header!.height)).toBeLessThanOrEqual(
      2,
    );
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("navigation", { name: "Mobile navigation" }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Open navigation" }),
    ).toBeFocused();
  }
});
test("founder remains authentic and the invitation uses the existing enquiry", async ({
  page,
}) => {
  await page.goto("/about/founder");
  await expect(page.locator("h1")).toHaveText("Pretty Segwai Themba");
  await expect(page.locator(".founder-philosophy")).toContainText(
    "Unfamiliarity with a technology does not cancel existing intelligence.",
  );
  expect(
    await page.locator(".founder-philosophy img").getAttribute("src"),
  ).toContain("book-one-original.jpg");
  await page
    .getByRole("link", { name: "Invite the founder", exact: true })
    .click();
  await expect(page.locator("#participation-enquiry")).toBeInViewport();
  await expect(
    page.getByRole("button", { name: "Review my interest" }),
  ).toBeVisible();
});
test("sharing identity changes with routes and images have the intended dimensions", async ({
  page,
}) => {
  const cases = [
    ["/", "home"],
    ["/learn", "academy"],
    ["/learn/books", "books"],
    ["/passport", "passport"],
    ["/community/girls", "girls"],
    ["/membership", "membership"],
    ["/partnerships", "partnerships"],
    ["/events/high-tea", "high-tea"],
    ["/events/conference", "conference"],
    ["/community/her-voices", "voices"],
  ];
  for (const [route, id] of cases) {
    await page.goto(route);
    await page.locator("h1").waitFor();
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      new RegExp(`/images/social/${id}\\.jpg$`),
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
    expect(
      await page.evaluate(async (id) => {
        const image = new Image();
        image.src = `/images/social/${id}.jpg`;
        await image.decode();
        return [image.naturalWidth, image.naturalHeight];
      }, id),
    ).toEqual([1200, 630]);
  }
});
test("polished founder, books and header remain keyboard and contrast accessible", async ({
  page,
}) => {
  for (const route of ["/about/founder", "/learn/books", "/passport", "/"]) {
    await page.goto(route);
    await page.locator("h1").waitFor();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      results.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  }
});
test("visitor journeys retain clear learning, enterprise, parent and institutional destinations", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("tab", { name: "Building a business" }).click();
  await page
    .getByRole("tabpanel")
    .getByRole("link", { name: "Explore this direction" })
    .click();
  await expect(page.locator("h1")).toHaveText("AI Entrepreneurship");
  await page.goto("/community/ventures");
  await page
    .getByRole("link", { name: "Discover the Passport", exact: true })
    .click();
  await expect(page.locator("h1")).toContainText("Learning.");
  await page.goto("/community/girls");
  await page
    .getByRole("link", { name: "For parents and guardians", exact: true })
    .click();
  await expect(page).toHaveURL(/contact\?interest=/);
  await page.goto("/institutions/corporate");
  await page
    .getByRole("link", { name: "Discuss a programme", exact: true })
    .click();
  await expect(page.locator("#participation-enquiry")).toBeInViewport();
  await page.goto("/membership/founding");
  await expect(page.locator(".membership-intro-summary")).toContainText(
    "US$370 / year",
  );
  await page
    .getByRole("button", { name: "Select founding", exact: true })
    .click();
  await expect(page.locator(".join-identity h2")).toHaveText(
    "Founding membership.",
  );
  await expect(page).toHaveURL(/join\?plan=founding/);
});
