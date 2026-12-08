import type { CSSProperties } from "react";
import source from "./curriculum-themes.json";

export interface CurriculumTheme {
  level: number;
  name: string;
  primary: string;
  face: string;
  foreground: string;
  light: string;
  dark: string;
  border: string;
  ink: string;
}
export const curriculumThemes: readonly CurriculumTheme[] = source;
export function contrast(a: string, b: string) {
  const luminance = (hex: string) => {
    const rgb = hex
      .replace("#", "")
      .match(/../g)!
      .map((v) => {
        const c = parseInt(v, 16) / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
    return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
  };
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
export function curriculumTheme(level: number): CurriculumTheme {
  return curriculumThemes.find((t) => t.level === level) || curriculumThemes[0];
}
/** Preserve original brand colours; use the source dark shade for small text. */
export function curriculumStyle(level: number): CSSProperties {
  const t = curriculumTheme(level);
  return {
    "--level-primary": t.primary,
    "--level-face": t.face,
    "--level-on": t.foreground,
    "--level-light": t.light,
    "--level-dark": t.dark,
    "--level-border": t.border,
    "--level-ink":
      contrast(t.ink, t.light) >= 4.5
        ? t.ink
        : contrast(t.dark, t.light) >= 4.5
          ? t.dark
          : "#201A34",
    "--level-focus": t.dark,
  } as CSSProperties;
}
