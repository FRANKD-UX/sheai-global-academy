import { describe, it, expect } from "vitest";
import fs from "node:fs";
import { books, cover, bookPath } from "./content";
import { guideTopics } from "./kitso";
import { guidedDiscovery, topicAnswer } from "../features/kitso/service";
import { availability } from "./availability";
import { contact, whatsappHref, topicFor } from "./contact";
import { membershipSelection, joinPath, membershipPrice } from "./membership";
describe("verified client journeys", () => {
  it("preserves all hundred title, cover and identifier associations", () => {
    expect(books).toHaveLength(100);
    expect(new Set(books.map((b) => b.n)).size).toBe(100);
    expect(new Set(books.map(bookPath)).size).toBe(100);
    for (const b of books) {
      expect(cover(b)).toContain(
        b.n === 1
          ? "book-one-original.jpg"
          : `covers/${String(b.n).padStart(3, "0")}.jpg`,
      );
      expect(
        fs.existsSync("public/" + cover(b).replace(/^.*?images\//, "images/")),
      ).toBe(true);
    }
    const home = fs.readFileSync("src/pages/Home.tsx", "utf8");
    expect(home).toMatch(
      /className="front-book"\s+src=\{cover\(books\[0\]\)\}/,
    );
    expect(home).toMatch(/className="back-book"\s+src=\{cover\(books\[1\]\)\}/);
  });
  it("offers grounded guidance and honest fallback rather than invented answers", () => {
    for (const t of guideTopics) {
      const a = topicAnswer(t.id);
      expect(a.text).toBe(t.answer);
      expect(guidedDiscovery.answer(t.question).title).toBe(t.question);
      expect(a.links.length).toBeGreaterThan(0);
      for (const id of a.followUps)
        expect(guideTopics.some((t) => t.id === id)).toBe(true);
    }
    expect(
      guidedDiscovery.answer("I am completely new to AI").links[0].to,
    ).toContain("digital-awareness");
    expect(guidedDiscovery.answer("Digital Confidence").title).toBe(
      "Digital Confidence",
    );
    expect(guidedDiscovery.answer("AI Leadership").title).toBe("AI Leadership");
    expect(guidedDiscovery.answer("Are workshops available?").text).toBe(
      availability.workshops.description,
    );
    expect(
      guidedDiscovery.answer(
        "Tell me about the SHE.AI Entrepreneurship Passport",
      ).title,
    ).toBe("What is the Entrepreneurship Passport?");
    expect(guidedDiscovery.answer("What is the price of Book One?").title).toBe(
      "Help me find a book.",
    );
    expect(guidedDiscovery.answer("quantum banana warranty").matched).toBe(
      false,
    );
  });
  it("validates selections and keeps verified prices", () => {
    const p = membershipSelection(
      new URLSearchParams("plan=founding&currency=BWP&billing=monthly"),
    );
    expect(p).toEqual({ plan: "founding", currency: "BWP", annual: true });
    expect(membershipPrice(p.plan, p.currency, p.annual)).toBe(
      "P5,000 BWP / year",
    );
    expect(
      membershipSelection(new URLSearchParams("plan=admin&currency=BAD")),
    ).toEqual({ plan: "member", currency: "USD", annual: false });
    expect(joinPath("member", "ZAR", true)).toContain("billing=yearly");
  });
  it("only prepares messages to the verified contact, never arbitrary form data", () => {
    const url = new URL(whatsappHref(topicFor("Book release")));
    expect(url.pathname).toBe("/" + contact.whatsappNumber);
    expect(url.searchParams.get("text")).toContain("Book One");
    expect(
      decodeURIComponent(whatsappHref("book", { bookNumber: 2 })),
    ).toContain("Digital Confidence");
    expect(whatsappHref(topicFor("secret-person@example.com"))).not.toContain(
      "secret-person",
    );
    expect(
      membershipSelection(new URLSearchParams("currency=constructor")).currency,
    ).toBe("USD");
    expect(topicFor("constructor")).toBe("general");
    expect(availability.passport.state).toBe("development");
    expect(availability.bookOne.state).toBe("editorial");
  });
});
