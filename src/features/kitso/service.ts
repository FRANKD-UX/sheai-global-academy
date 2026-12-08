import { guideTopics } from "../../data/kitso";
import { availability } from "../../data/availability";
import { books, bookPath, levels, levelPath } from "../../data/content";
export interface GuideAnswer {
  title: string;
  text: string;
  status?: string;
  links: { label: string; to: string }[];
  followUps: string[];
  matched: boolean;
}
export interface GuideService {
  answer(query: string): GuideAnswer;
}
const normalise = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
export function topicAnswer(id: string): GuideAnswer {
  const t = guideTopics.find((t) => t.id === id);
  if (!t) return fallback;
  return {
    title: t.question,
    text: t.answer,
    status: t.offering ? availability[t.offering].status : undefined,
    links: t.links,
    followUps: t.followUps,
    matched: true,
  };
}
const fallback: GuideAnswer = {
  title: "Let’s find a useful direction.",
  text: "I do not have a verified answer to that question. Try a book title, learning level or one of the academy topics below, or ask the SHE.AI team directly.",
  links: [
    { label: "Search the Academy", to: "/search" },
    { label: "Contact SHE.AI", to: "/contact" },
  ],
  followUps: ["begin", "launch", "contact"],
  matched: false,
};
/** Deterministic local adapter. A future provider must preserve this presentation contract and provenance. */
export const guidedDiscovery: GuideService = {
  answer(query) {
    const q = normalise(query).slice(0, 400);
    if (!q) return fallback;
    const exactTopic = guideTopics.find((t) => normalise(t.question) === q);
    if (exactTopic) return topicAnswer(exactTopic.id);
    const book = books.find((b) => q.includes(normalise(b.t)));
    if (book)
      return {
        title: book.t,
        text: `${book.s}. By Pretty Segwai Themba. Level ${book.l}: ${levels[book.l - 1].t}. ${book.st}; no manuscript or live purchase is available here.`,
        links: [{ label: "Explore this book", to: bookPath(book) }],
        followUps: ["book", "launch"],
        matched: true,
      };
    if (/\bpassport\b/.test(q)) return topicAnswer("passport");
    const level = levels.find((l) => q.includes(normalise(l.t)));
    if (level)
      return {
        title: level.t,
        text: `${level.sub}. ${level.arc}. ${availability.curriculum.description}`,
        status: availability.curriculum.status,
        links: [{ label: "Explore this learning level", to: levelPath(level) }],
        followUps: ["book", "pathway"],
        matched: true,
      };
    const ranked = guideTopics
      .map((t) => ({
        t,
        score: t.keywords.reduce(
          (score, k) =>
            score +
            (new RegExp(`\\b${normalise(k)}(?:s|ship)?\\b`).test(q)
              ? ["available", "when", "date", "next", "price", "cost"].includes(
                  k,
                )
                ? 1
                : (
                    {
                      passport: 30,
                      membership: 25,
                      workshop: 24,
                      book: 20,
                      girls: 28,
                    } as Record<string, number>
                  )[k] || k.length
              : 0),
          0,
        ),
      }))
      .sort((a, b) => b.score - a.score);
    return ranked[0]?.score ? topicAnswer(ranked[0].t.id) : fallback;
  },
};
