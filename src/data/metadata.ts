import { books, levels, workshops, slugify, author } from "./content";
import { pages } from "./pages";
export const sharingPages = [
  {
    id: "home",
    path: "/",
    title: "The future belongs to her.",
    description:
      "SHE.AI is an African-born AI education and leadership academy for women and girls. Explore ten learning levels, one hundred planned books and membership opportunities.",
    headline: ["The future", "belongs to her."],
    message: "AI education and leadership for women and girls.",
    status: "ROOTED IN AFRICA. OPEN TO THE WORLD.",
    alt: "SHE.AI: The future belongs to her. AI education and leadership for women and girls, with conceptual African editorial imagery.",
  },
  {
    id: "academy",
    path: "/learn",
    title: "The Academy — AI education for women",
    description:
      "Explore the SHE.AI curriculum: ten connected learning levels, one hundred planned books, chapter-based workshops and a practice-led educational framework.",
    headline: ["Knowledge.", "Practice.", "Participation."],
    message: "Ten learning levels. One connected educational framework.",
    status: "THE SHE.AI ACADEMY · CURRICULUM IN DEVELOPMENT",
    alt: "SHE.AI Academy: Knowledge, practice and participation. Ten learning levels in a connected educational framework.",
  },
  {
    id: "books",
    path: "/learn/books",
    title: "The Hundred Books — SHE.AI publishing collection",
    description: `Browse one hundred planned books by ${author}, organised across ten curriculum levels. Book One is in editorial; the remaining titles are forthcoming.`,
    headline: ["The Hundred", "Books."],
    message: "An intellectual collection by Pretty Segwai Themba.",
    status: "BOOK ONE IN EDITORIAL · OTHER TITLES FORTHCOMING",
    alt: "The Hundred Books by Pretty Segwai Themba: original SHE.AI cover artwork, Book One in editorial and remaining titles forthcoming.",
  },
  {
    id: "passport",
    path: "/passport",
    title: "SHE.AI Global Entrepreneurship Passport",
    description:
      "Explore ten conceptual Passport editions and the intended record of books, workshops, capstones, gatherings and contributions. The Passport is in development; no records are issued here.",
    headline: ["Learning.", "Practice.", "Evidence."],
    message: "The SHE.AI Global Entrepreneurship Passport.",
    status: "DESIGN CONCEPT · IN DEVELOPMENT · NO RECORDS ISSUED",
    alt: "SHE.AI Global Entrepreneurship Passport conceptual artwork: learning, practice and evidence. In development; no records issued.",
  },
  {
    id: "girls",
    path: "/community/girls",
    title: "SHE.AI Girls — Seeing, Understanding, Shaping",
    description:
      "Discover SHE.AI Girls and its age-aware Seeing, Understanding and Shaping vision, with parents, guardians and educators. Adult participation enquiries only; no child data is collected.",
    headline: ["Her curiosity", "belongs here."],
    message: "Seeing. Understanding. Shaping. With the adults she trusts.",
    status: "SHE.AI GIRLS · A LEARNING VISION",
    alt: "SHE.AI Girls: Her curiosity belongs here. Seeing, Understanding and Shaping with trusted adults.",
  },
  {
    id: "membership",
    path: "/membership",
    title: "SHE.AI membership — Prices and planned benefits",
    description:
      "Compare SHE.AI membership at US$30 monthly or US$300 annually with founding membership at US$370 annually. Benefits depend on launches; confirm terms and availability with the Academy.",
    headline: ["Learning.", "Community.", "Participation."],
    message: "Explore membership and founding membership.",
    status: "PLANNED BENEFITS · CONFIRM TERMS AND AVAILABILITY",
    alt: "SHE.AI membership and founding membership: learning, community and participation. Benefits depend on product launches.",
  },
  {
    id: "partnerships",
    path: "/partnerships",
    title: "Partner with SHE.AI — Institutional opportunities",
    description:
      "Explore prospective partnerships for AI literacy, women's leadership, education and enterprise. Enquiries are invited from employers, universities, public institutions and development organisations.",
    headline: ["Develop capability.", "Widen participation."],
    message: "AI learning and partnership opportunities for institutions.",
    status: "PARTNERSHIP CONVERSATIONS INVITED",
    alt: "Partner with SHE.AI: develop capability and widen participation through institutional AI learning opportunities.",
  },
  {
    id: "high-tea",
    path: "/events/high-tea",
    title: "The SHE.AI Digital High Tea — Participation and hosting",
    description:
      "Explore the planned Digital High Tea for Book One: reading, conversation and shared reflection, in the room and online. Dates and venue are unconfirmed; hosting enquiries are invited.",
    headline: ["Every book opens", "at a table."],
    message: "Reading, conversation and shared reflection.",
    status: "THE DIGITAL HIGH TEA · DATE TO BE ANNOUNCED",
    alt: "The SHE.AI Digital High Tea: Every book opens at a table. A planned gathering; date to be announced.",
  },
  {
    id: "conference",
    path: "/events/conference",
    title: "The Future Belongs to Her — SHE.AI Global Conference",
    description:
      "Discover the Global Conference vision: one hundred women from ten sectors considering women's participation in AI. Programme, date, venue and additional speakers remain unconfirmed.",
    headline: ["The Future", "Belongs to Her."],
    message: "The Global Conference vision: one hundred women, ten sectors.",
    status: "PLANNED GATHERING · DATE AND VENUE UNCONFIRMED",
    alt: "SHE.AI Global Conference: The Future Belongs to Her. Planned gathering; date and venue unconfirmed.",
  },
  {
    id: "voices",
    path: "/community/her-voices",
    title: "Her Voices — SHE.AI editorial themes",
    description:
      "Explore the six editorial themes behind Her Voices and The Future Belongs to Her. Contributor stories are being gathered and require consent and approval before publication.",
    headline: ["Her voice changes", "the conversation."],
    message: "Women's knowledge, lived experience and professional practice.",
    status: "HER VOICES · EDITORIAL THEME PREVIEWS",
    alt: "Her Voices: Her voice changes the conversation. SHE.AI editorial theme previews; contributor stories are being gathered.",
  },
] as const;
export interface PageMetadata {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}
const utilityDescriptions: Record<string, string> = {
  "/learn/pathways":
    "Find your starting point across ten SHE.AI curriculum levels, from Digital Awareness to AI Mastery and Influence. Search learning objectives and explore planned books and workshops.",
  "/learn/workshops":
    "Explore thirty planned Book One workshop topics within SHE.AI’s future 3,000-workshop ecosystem. Search by topic or category; schedules and facilitators are unconfirmed.",
  "/learn/future-map":
    "Use six questions about your knowledge, goals and available time to explore a relevant SHE.AI learning level. Free local questionnaire; no account, AI service or assessment required.",
  "/membership/founding":
    "Explore founding membership at US$370 annually, including intended founding recognition and launch privileges. Availability, delivery and terms must be confirmed with SHE.AI.",
  "/join":
    "Review a selected SHE.AI membership option, verified price and intended benefits before intentionally contacting the Academy. No checkout, payment or activation is available.",
  "/launch":
    "See what visitors can explore now and what remains in editorial, planned, in development or awaiting a confirmed date across the SHE.AI ecosystem.",
  "/contact":
    "Contact SHE.AI through its verified Botswana WhatsApp number or explore an institutional, educational or membership enquiry. Preview forms do not send information.",
  "/search":
    "Search SHE.AI’s verified books, learning levels, workshop topics and public academy pages.",
  "/faq":
    "Answers about SHE.AI’s curriculum, planned products, membership prices, institutional enquiries and frontend-only participation forms.",
  "/sign-in":
    "Preview the future SHE.AI member experience. This public frontend does not offer live authentication or learning records.",
  "/shop":
    "Explore the planned SHE.AI shop and publishing collection. Product availability and sales are not connected to live checkout.",
  "/privacy":
    "Draft SHE.AI privacy information for organisational review. Describes this frontend’s local preferences, temporary form state and lack of live submissions.",
  "/terms":
    "Draft SHE.AI website terms requiring organisational approval, including planned products and frontend-only participation interfaces.",
  "/accessibility":
    "SHE.AI’s draft accessibility statement, keyboard interaction guidance and current frontend accessibility approach. No formal certification is claimed.",
};
export function pageMetadata(rawPath: string): PageMetadata {
  const pathname = rawPath.replace(/\/+$/, "") || "/",
    slug = pathname.split("/").pop();
  const book = pathname.startsWith("/learn/books/")
    ? books.find((b) => slugify(b.t) === slug)
    : undefined;
  const level = pathname.startsWith("/learn/pathways/")
    ? levels.find((l) => slugify(l.t) === slug)
    : undefined;
  const workshop = pathname.startsWith("/learn/workshops/")
    ? workshops.find((w) => w.id === slug)
    : undefined;
  const exact = sharingPages.find((p) => p.path === pathname);
  const group =
    exact ||
    sharingPages.find(
      (p) =>
        p.id ===
        (pathname.startsWith("/learn/books")
          ? "books"
          : pathname.includes("membership") || pathname === "/join"
            ? "membership"
            : pathname.includes("girls")
              ? "girls"
              : pathname.includes("her-voices") ||
                  pathname.startsWith("/community")
                ? "voices"
                : pathname.startsWith("/institutions") ||
                    pathname === "/sponsorship"
                  ? "partnerships"
                  : "academy"),
    )!;
  const fallback = slug
    ? slug.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "SHE.AI";
  return {
    title:
      exact?.title ||
      pages[pathname]?.title ||
      book?.t ||
      level?.t ||
      workshop?.title ||
      fallback,
    description:
      exact?.description ||
      utilityDescriptions[pathname] ||
      pages[pathname]?.description ||
      (book
        ? `${book.t} by ${author}. ${book.s}. Level ${book.l}: ${levels[book.l - 1].t}. ${book.st}. Explore verified chapter outlines; no live purchase or reading access.`
        : level
          ? `${level.sub}. ${level.arc}. Explore ten planned books in SHE.AI Level ${level.n}, ${level.t}; curriculum availability depends on future launches.`
          : workshop
            ? `${workshop.title}: ${workshop.description}. Planned Book One workshop at Level One; dates and facilitators are unconfirmed.`
            : `Explore ${fallback} at SHE.AI Global Women’s AI Academy. Educational products and participation opportunities are introduced with their availability status.`),
    image: `/images/social/${group.id}.jpg`,
    imageAlt: group.alt,
  };
}
