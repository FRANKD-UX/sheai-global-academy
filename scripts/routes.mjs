import fs from "node:fs";
export const library = JSON.parse(
  fs.readFileSync(new URL("../src/data/library.json", import.meta.url), "utf8"),
);
const applied = JSON.parse(
  fs.readFileSync(
    new URL("../src/data/applied-chapters.json", import.meta.url),
    "utf8",
  ),
);
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const primaryRoutes = [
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
export const routes = [
  ...primaryRoutes,
  ...library.books.map((b) => "/learn/books/" + slug(b.t)),
  ...library.levels.map((l) => "/learn/pathways/" + slug(l.t)),
  ...library.books[0].ch
    .concat(applied)
    .map(([t]) => "/learn/workshops/" + slug(t)),
  ...[
    "Recognition",
    "Understanding",
    "Judgement",
    "Participation",
    "Position",
    "Responsibility",
  ].map((t) => "/community/her-voices/" + slug(t)),
];
