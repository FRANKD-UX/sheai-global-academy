import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { curriculumThemes, curriculumStyle, contrast } from "./curriculum";
import { levels } from "./content";
import { evidence, houses, roadmap } from "./passport";
const original = JSON.parse(readFileSync("docs/source/library.json", "utf8"));
describe("original curriculum identity", () => {
  it("preserves all ten original names, order, swatches and product faces", () => {
    expect(curriculumThemes).toHaveLength(10);
    for (const [i, theme] of curriculumThemes.entries()) {
      const source = original.levels[i];
      expect(theme.level).toBe(source.n);
      expect(theme.name).toBe(source.t);
      expect(theme.primary).toBe(source.c);
      expect(theme.face).toBe(source.v.match(/--g:([^;]+)/)[1]);
      expect(levels[i].c).toBe(theme.primary);
    }
  });
  it("uses accessible text variants without changing original brand references", () => {
    for (const theme of curriculumThemes) {
      const style = curriculumStyle(theme.level) as Record<string, string>;
      expect(
        contrast(style["--level-ink"], theme.light),
        theme.name,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrast(theme.foreground, theme.face),
        theme.name,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
  it("retains the five evidence categories, four houses and five roadmap stages", () => {
    expect(evidence.map((x) => x[0])).toEqual([
      "Books",
      "Workshops",
      "Capstones",
      "Gatherings",
      "Contributions",
    ]);
    expect(houses.map((x) => x.name)).toEqual([
      "SHE.AI Ventures",
      "SHE.AI Capital",
      "SHE.AI Markets",
      "SHE.AI Commons",
    ]);
    expect(roadmap.map((x) => x[1])).toEqual([
      "Foundations",
      "First records",
      "The card and the app",
      "The houses open",
      "Across borders",
    ]);
  });
});
