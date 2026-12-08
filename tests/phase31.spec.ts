import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("Kitso offers optional keyboard-accessible guidance and honest search", async ({
  page,
}) => {
  await page.goto("/");
  const opener = page
    .locator(".header-actions")
    .getByRole("button", { name: "Ask Kitso" });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "Kitso", exact: true });
  await expect(dialog).toBeVisible();
  await dialog
    .getByRole("button", {
      name: "Are workshops currently available?",
      exact: true,
    })
    .click();
  await expect(dialog.locator(".kitso-answer")).toContainText("schedules");
  const answerHeading = await dialog.locator(".kitso-answer h3").boundingBox();
  const guideHeader = await dialog.locator(".kitso-heading").boundingBox();
  expect(answerHeading!.y).toBeGreaterThanOrEqual(
    guideHeader!.y + guideHeader!.height,
  );
  await dialog
    .getByLabel("What would you like to explore?")
    .fill("Digital Confidence");
  await dialog
    .getByRole("button", { name: "Find guidance", exact: true })
    .click();
  await expect(dialog.locator(".kitso-answer h3")).toHaveText(
    "Digital Confidence",
  );
  await dialog
    .getByLabel("What would you like to explore?")
    .fill("Tell me about the SHE.AI Entrepreneurship Passport");
  await dialog
    .getByRole("button", { name: "Find guidance", exact: true })
    .click();
  await expect(dialog.locator(".kitso-answer h3")).toHaveText(
    "What is the Entrepreneurship Passport?",
  );
  await dialog
    .getByLabel("What would you like to explore?")
    .fill("quantum banana warranty");
  await dialog
    .getByRole("button", { name: "Find guidance", exact: true })
    .click();
  await expect(dialog.locator(".kitso-answer")).toContainText(
    "do not have a verified answer",
  );
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(result.violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});
test("membership carries validated pricing into a concise intentional enquiry", async ({
  page,
}) => {
  await page.goto("/membership");
  await page.getByLabel("Currency", { exact: true }).selectOption("BWP");
  await page
    .getByRole("button", { name: "Select founding", exact: true })
    .click();
  await expect(page).toHaveURL(/plan=founding&currency=BWP&billing=yearly/);
  await expect(page.locator(".join-price")).toHaveText("P5,000 BWP / year");
  await expect(page.locator(".benefits-table")).toHaveCount(0);
  const href = await page
    .getByRole("link", { name: "Ask about founding membership", exact: true })
    .getAttribute("href");
  expect(decodeURIComponent(href!)).toContain("Founding Membership");
  await page.reload();
  await expect(page.locator(".join-price")).toHaveText("P5,000 BWP / year");
  await page.goto("/join?plan=admin&currency=bad");
  await expect(page.locator(".join-price")).toHaveText("$30 USD / month");
});
test("launch overview and authorised outline preview are transparent and usable", async ({
  page,
}) => {
  await page.goto("/launch");
  await expect(page.locator("h1")).toContainText("What you can explore.");
  await expect(page.locator(".launch-overview")).toContainText("In editorial");
  await expect(page.locator(".launch-overview")).toContainText(
    "Date and venue unconfirmed",
  );
  await page.goto("/learn/books/the-future-belongs-to-her");
  await page.getByLabel("Choose a chapter outline").selectOption("1");
  await expect(page.locator(".learning-preview article h3")).toHaveText(
    "Intelligence Reframed",
  );
  await expect(page.locator(".learning-preview")).toContainText(
    "No authorised manuscript extract",
  );
  expect(await page.locator(".detail-cover img").getAttribute("src")).toContain(
    "book-one-original.jpg",
  );
});
test("contact and newsletter never pretend to deliver information", async ({
  page,
}) => {
  await page.goto("/contact?interest=passport");
  await expect(page.locator(".contact-action")).toContainText(
    "Entrepreneurship Passport",
  );
  const href = await page.locator(".contact-action a").getAttribute("href");
  expect(decodeURIComponent(href!)).toContain("Passport");
  await expect(page.getByLabel("Your name", { exact: true })).not.toBeVisible();
  await page.goto("/");
  await page.getByRole("button", { name: /A little intelligence/ }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("No email address is collected");
  await expect(dialog.locator("input")).toHaveCount(0);
});
test("new experiences remain readable and accessible across mobile and tablet", async ({
  page,
}) => {
  test.setTimeout(150000);
  for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/join?plan=founding", "/launch", "/contact"]) {
      await page.goto(path);
      await page.locator("h1").waitFor();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
    }
  }
  for (const path of ["/join", "/launch", "/contact"]) {
    await page.goto(path);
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
