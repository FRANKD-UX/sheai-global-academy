import { describe, it, expect } from "vitest";
import fs from "node:fs";
import { pageMetadata, sharingPages } from "./metadata";
import { books, levels, workshops, bookPath, levelPath } from "./content";
describe("presentation metadata", () => {
  it("provides ten distinct, locally available page-specific sharing assets", () => {
    expect(sharingPages).toHaveLength(10);
    expect(new Set(sharingPages.map((x) => x.id)).size).toBe(10);
    for (const p of sharingPages) {
      const m = pageMetadata(p.path);
      expect(m.title).toBe(p.title);
      expect(m.description).toBe(p.description);
      expect(m.imageAlt.length).toBeGreaterThan(30);
      expect(fs.existsSync("public" + m.image)).toBe(true);
    }
  });
  it("normalises trailing slashes and keeps source product status explicit", () => {
    expect(pageMetadata("/passport/")).toEqual(pageMetadata("/passport"));
    expect(pageMetadata("/passport").description).toContain("in development");
    expect(pageMetadata("/events/conference").description).toContain(
      "unconfirmed",
    );
    expect(pageMetadata("/membership").description).toContain("US$370");
    expect(pageMetadata("/community/girls").description).toContain(
      "no child data",
    );
  });
  it("preserves every verified book, level and workshop identity in meaningful descriptions", () => {
    const descriptions = [];
    for (const b of books) {
      const m = pageMetadata(bookPath(b));
      expect(m.title).toBe(b.t);
      expect(m.description).toContain(b.st);
      expect(m.image).toBe("/images/social/books.jpg");
      descriptions.push(m.description);
    }
    for (const l of levels) {
      const m = pageMetadata(levelPath(l));
      expect(m.title).toBe(l.t);
      expect(m.description).toContain(l.sub);
      descriptions.push(m.description);
    }
    for (const w of workshops) {
      const m = pageMetadata("/learn/workshops/" + w.id);
      expect(m.title).toBe(w.title);
      expect(m.description).toContain("unconfirmed");
      descriptions.push(m.description);
    }
    expect(new Set(descriptions).size).toBe(140);
  });
});
