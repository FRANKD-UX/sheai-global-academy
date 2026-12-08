import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Kitso opens, answers verified topics and handles unknown questions", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "AI guide Ask Kitso", exact: true })
    .click();
  const dialog = page.getByRole("dialog", { name: "Ask Kitso" });
  await expect(dialog).toBeVisible();
  await dialog
    .getByRole("button", {
      name: "I am completely new to AI. Where should I begin?",
    })
    .click();
  await expect(dialog).toContainText("Begin with Digital Awareness");
  await expect(
    dialog.getByRole("link", { name: "Create a Future Map" }),
  ).toBeVisible();
  await dialog
    .getByRole("textbox", { name: "What would you like to know?" })
    .fill("quantum weather on mars");
  await dialog.getByRole("button", { name: "Find an answer" }).click();
  await expect(dialog).toContainText(
    "I do not have that answer in these rooms yet.",
  );
  await expect(dialog).toContainText("will not invent an answer");
  await dialog.getByRole("button", { name: "Close Ask Kitso" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "AI guide Ask Kitso", exact: true }),
  ).toBeFocused();
});

test("Kitso remains a compact chat panel on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Ask Kitso" }).click();
  const dialog = page.getByRole("dialog", { name: "Ask Kitso" });
  const bounds = await dialog.boundingBox();
  expect(bounds).not.toBeNull();
  expect(bounds!.x).toBeGreaterThanOrEqual(0);
  expect(bounds!.y).toBeGreaterThanOrEqual(0);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(375);
  expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(844);
  await expect(dialog.getByPlaceholder("Ask Kitso a question…")).toBeVisible();
  await expect(
    dialog.getByText("Suggested questions", { exact: true }),
  ).toBeVisible();
  const composer = await dialog.locator(".kitso-composer").boundingBox();
  const input = await dialog
    .getByPlaceholder("Ask Kitso a question…")
    .boundingBox();
  const send = await dialog
    .getByRole("button", { name: "Find an answer" })
    .boundingBox();
  expect(composer).not.toBeNull();
  expect(input).not.toBeNull();
  expect(send).not.toBeNull();
  expect(composer!.x).toBeGreaterThanOrEqual(bounds!.x);
  expect(composer!.x + composer!.width).toBeLessThanOrEqual(
    bounds!.x + bounds!.width,
  );
  expect(composer!.y + composer!.height).toBeLessThanOrEqual(
    bounds!.y + bounds!.height,
  );
  expect(
    Math.abs(input!.y + input!.height / 2 - (send!.y + send!.height / 2)),
  ).toBeLessThan(2);
});

test("membership selection transfers into the focused Join experience", async ({
  page,
}) => {
  await page.goto("/membership");
  await page.getByLabel("Currency").selectOption("BWP");
  await page.getByRole("button", { name: /Yearly/ }).click();
  await page.getByRole("link", { name: "Continue with founding" }).click();
  await expect(page).toHaveURL(/\/join\?plan=founding&currency=BWP/);
  await expect(page.locator(".join-selection")).toContainText(
    "Founding Member",
  );
  await expect(page.locator(".join-selection")).toContainText("P5,000");
  await expect(
    page.getByText("continue the conversation directly"),
  ).toBeVisible();
  const contact = page.getByRole("link", {
    name: "Ask about Founding Member",
  });
  await expect(contact).toHaveAttribute("href", /wa\.me\/26778594449/);
  await expect(contact).toHaveAttribute("href", /Founding%20Membership/);
});

test("invalid Join parameters fall back without simulating enrolment", async ({
  page,
}) => {
  await page.goto("/join?plan=invented&currency=XYZ&billing=weekly");
  await expect(page.locator(".join-selection")).toContainText("SHE.AI Member");
  await expect(page.locator(".join-selection")).toContainText("$30");
  await expect(
    page.getByText("We’ll confirm availability with you"),
  ).toBeVisible();
});

test("launch overview presents central statuses without invented dates", async ({
  page,
}) => {
  await page.goto("/launch");
  await expect(page.locator(".launch-list > li")).toHaveCount(8);
  await expect(page.locator(".launch-list")).toContainText("In editorial");
  await expect(page.locator(".launch-list")).toContainText("In development");
  await expect(page.locator(".launch-list")).toContainText(
    "Date to be announced",
  );
  await expect(page.locator(".launch-list")).not.toContainText(/202[4-9]/);
});

test("upcoming gatherings use responsive editorial imagery", async ({
  page,
}) => {
  await page.goto("/events");
  const images = page.locator(".event-list .event-image img");
  await expect(images).toHaveCount(2);
  await expect(images.nth(0)).toHaveAttribute("src", /digital-high-tea\.webp/);
  await expect(images.nth(1)).toHaveAttribute("src", /global-conference\.webp/);
  await expect
    .poll(() =>
      images.evaluateAll((items) =>
        items.every(
          (item) => item instanceof HTMLImageElement && item.naturalWidth > 0,
        ),
      ),
    )
    .toBe(true);
});

test("Book One and contact journeys retain accurate assets and actions", async ({
  page,
}) => {
  await page.goto("/learn/books/the-future-belongs-to-her");
  await expect(page.locator(".book-detail img")).toHaveAttribute(
    "src",
    /book-one-original\.jpg/,
  );
  await expect(page.locator(".learning-preview")).toContainText(
    "A public chapter outline",
  );
  await page.goto("/contact?interest=Workshop%20hosting");
  await expect(page.getByText("Prepared message:")).toContainText(
    "SHE.AI workshops",
  );
  await expect(
    page.getByRole("link", { name: "Continue on WhatsApp" }),
  ).toHaveAttribute("href", /wa\.me\/26778594449/);
});

for (const route of ["/launch", "/join?plan=founding", "/"]) {
  test(`Phase 3.1 accessibility ${route}`, async ({ page }) => {
    await page.goto(route);
    if (route === "/") {
      await page.getByRole("button", { name: "Ask Kitso" }).click();
    }
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      results.violations.map((violation) => ({
        id: violation.id,
        nodes: violation.nodes.map((node) => node.target),
      })),
    ).toEqual([]);
  });
}

for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
  test(`Phase 3.1 customer journeys remain responsive at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({
      width,
      height: width >= 768 ? 1000 : 844,
    });
    for (const route of [
      "/",
      "/membership",
      "/join?plan=founding",
      "/launch",
      "/contact",
      "/learn/books/the-future-belongs-to-her",
    ]) {
      await page.goto(route);
      await expect(page.locator("h1")).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        `${route} at ${width}px`,
      ).toBe(true);
    }
  });
}
