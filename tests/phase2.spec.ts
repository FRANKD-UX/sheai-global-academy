import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
const source: { name: string; face: string }[] = JSON.parse(
  fs.readFileSync("src/data/curriculum-themes.json", "utf8"),
);
test("Passport editions preserve every original level and support keyboard selection", async ({
  page,
}) => {
  await page.goto("/passport");
  for (const level of source) {
    await page.getByRole("tab", { name: new RegExp(level.name) }).click();
    const panel = page.getByRole("tabpanel");
    await expect(
      panel.getByRole("heading", { name: level.name, exact: true }),
    ).toBeVisible();
    await expect(panel.locator(".passport-record")).toHaveCSS(
      "background-color",
      hexRgb(level.face),
    );
    await expect(panel).toContainText("NO RECORDS ISSUED");
    await expect(
      panel.getByRole("link", { name: "Explore this learning level" }),
    ).toHaveAttribute("href", /\/learn\/pathways\//);
  }
  await page.getByRole("tab", { name: /AI Mastery and Influence/ }).focus();
  await page.keyboard.press("Home");
  await expect(
    page.getByRole("tab", { name: /Digital Awareness/ }),
  ).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("tabpanel")).toContainText("Digital Literacy");
});
test("ecosystem controls expose purpose, availability and working routes", async ({
  page,
}) => {
  await page.goto("/passport");
  const ecosystem = page.locator(".ecosystem");
  for (const name of [
    "Books & levels",
    "Workshops & High Teas",
    "Capstones & credentials",
    "The Passport",
    "The four houses",
    "Community & institutions",
  ]) {
    const control = ecosystem.getByRole("button", {
      name: new RegExp(name.replace("&", "&")),
    });
    await control.focus();
    await page.keyboard.press("Enter");
    await expect(control).toHaveAttribute("aria-pressed", "true");
    await expect(ecosystem.locator(".ecosystem-detail .eyebrow")).toHaveText(
      name,
    );
    await expect(ecosystem.locator(".ecosystem-status")).not.toBeEmpty();
    await expect(ecosystem.locator(".ecosystem-detail a")).toHaveAttribute(
      "href",
      /^\//,
    );
  }
});
test("book collections filter the existing catalogue and expose verified outlines", async ({
  page,
}) => {
  await page.goto("/learn/books");
  await page
    .getByRole("button", { name: "Collection 9: AI Innovation", exact: true })
    .click();
  await expect(page.locator(".book-card")).toHaveCount(10);
  await expect(page.getByLabel("Learning level", { exact: true })).toHaveValue(
    "9",
  );
  await page
    .getByRole("button", { name: "Show all 100 titles", exact: true })
    .click();
  await expect(page.locator(".book-card")).toHaveCount(100);
  await page
    .getByRole("button", { name: "Explore the opening questions", exact: true })
    .click();
  await expect(page.locator("#featured-book-chapters")).toContainText(
    "The Story of Exclusion",
  );
});
test("new product and publishing interfaces meet automated accessibility checks", async ({
  page,
}) => {
  test.setTimeout(90000);
  for (const route of [
    "/passport",
    "/learn/books",
    "/membership",
    "/community/girls",
  ]) {
    await page.goto(route);
    await page.locator("h1").waitFor();
    const a = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      a.violations,
      JSON.stringify(
        a.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
      ),
    ).toEqual([]);
  }
});
test("refined surfaces fit all requested viewport widths and homepage action is above the fold", async ({
  page,
}) => {
  test.setTimeout(120000);
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 700 ? 844 : 1000 });
    for (const path of [
      "/",
      "/passport",
      "/learn/books",
      "/membership",
      "/partnerships",
    ]) {
      await page.goto(path);
      await page.locator("h1").waitFor();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        `${path} ${width}`,
      ).toBe(true);
      if (path === "/") {
        const box = await page.locator(".hero .button").boundingBox();
        expect(box!.y + box!.height, `hero CTA ${width}`).toBeLessThan(
          width < 700 ? 844 : 1000,
        );
      }
    }
  }
});
function hexRgb(hex: string) {
  return `rgb(${[1, 3, 5].map((n) => parseInt(hex.slice(n, n + 2), 16)).join(", ")})`;
}

test("mobile curriculum numbers and adjacent editorial links stay visually separate", async ({
  page,
}) => {
  for (const width of [320, 375, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/learn/pathways");
    const row = page.locator(".pathway-list article").first();
    const number = await row.locator(".row-number").boundingBox(),
      title = await row.locator("h2").boundingBox();
    expect(number!.x + number!.width).toBeLessThanOrEqual(title!.x);
    expect(
      await page
        .locator(".pathway-list h2")
        .evaluateAll((elements) =>
          elements.every((el) => el.scrollWidth <= el.clientWidth + 1),
        ),
    ).toBe(true);
    await page.goto("/community/her-voices");
    const first = page.getByRole("link", {
        name: "Explore a nomination",
        exact: true,
      }),
      second = page.getByRole("link", {
        name: "Reflect on your own story",
        exact: true,
      });
    const a = await first.boundingBox(),
      b = await second.boundingBox();
    expect(b!.y).toBeGreaterThan(a!.y + a!.height);
  }
});
