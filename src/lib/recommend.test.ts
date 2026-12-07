import { describe, it, expect } from "vitest";
import { recommend } from "./recommend";
import type { Answers } from "./recommend";
import { books, levels, slugify, workshops } from "../data/content";
const base: Answers = {
  knowledge: "Starting out",
  goal: "Build confidence",
  career: "Education and learning",
  venture: "I am curious",
  objective: "Understand the foundations",
  time: "Under an hour",
};
describe("Future Map recommendations", () => {
  it("keeps a beginner in the foundational level even with advanced ambitions", () =>
    expect(
      recommend({
        ...base,
        goal: "Build a business",
        objective: "Explore innovation",
      }).level,
    ).toBe(1));
  it("connects an experienced leader to leadership", () =>
    expect(
      recommend({
        ...base,
        knowledge: "Some experience",
        goal: "Lead responsibly",
      }).level,
    ).toBe(6));
  it("connects existing venture leaders to entrepreneurship", () =>
    expect(
      recommend({
        ...base,
        knowledge: "Confident with AI tools",
        venture: "I lead a venture",
      }).level,
    ).toBe(7));
  it("allows advanced objectives to refine the direction", () =>
    expect(
      recommend({
        ...base,
        knowledge: "Some experience",
        objective: "Shape strategy",
      }).level,
    ).toBe(8));
  it("changes suggested pace without changing eligibility", () => {
    expect(recommend({ ...base, time: "More than 3 hours" }).level).toBe(1);
    expect(recommend({ ...base, time: "More than 3 hours" }).pace).toContain(
      "applied work",
    );
  });
});
describe("Verified catalogue integrity", () => {
  it("retains 100 books with ten per level and unique routes", () => {
    expect(books).toHaveLength(100);
    expect(levels).toHaveLength(10);
    expect(new Set(books.map((b) => slugify(b.t))).size).toBe(100);
    for (const l of levels)
      expect(books.filter((b) => b.l === l.n)).toHaveLength(10);
  });
  it("does not promote forthcoming books or planned workshops to available", () => {
    expect(books[0].st).toBe("In editorial");
    expect(books.slice(1).every((b) => b.st === "Forthcoming")).toBe(true);
    expect(workshops).toHaveLength(30);
    expect(workshops.every((w) => w.status === "Planned")).toBe(true);
  });
});
