import { books, bookPath, levels, levelPath } from "../data/content";
import { availability } from "../data/availability";

export interface KitsoLink {
  label: string;
  to: string;
}

export interface KitsoTopic {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  links: KitsoLink[];
  followUps?: string[];
}

export const kitsoTopics: KitsoTopic[] = [
  {
    id: "begin",
    question: "I am completely new to AI. Where should I begin?",
    keywords: ["new", "begin", "start", "beginner", "ai journey"],
    answer:
      "Begin with Digital Awareness. SHE.AI starts from the intelligence you already hold, then introduces how technology affects your work, home and decisions. The local Future Map can also help you choose a direction without creating an account.",
    links: [
      {
        label: "Explore Digital Awareness",
        to: "/learn/pathways/digital-awareness",
      },
      { label: "Create a Future Map", to: "/learn/future-map" },
    ],
    followUps: [
      "Which learning pathway is suitable for me?",
      "Help me find a book.",
    ],
  },
  {
    id: "pathway",
    question: "Which learning pathway is suitable for me?",
    keywords: ["pathway", "level", "suitable", "direction", "curriculum"],
    answer:
      "The Academy has ten connected levels, from Digital Awareness to AI Mastery and Influence. Explore the pathway overview or use the six-question Future Map for a transparent, rules-based recommendation.",
    links: [
      { label: "Compare learning pathways", to: "/learn/pathways" },
      { label: "Use the Future Map", to: "/learn/future-map" },
    ],
  },
  {
    id: "books",
    question: "Help me find a book.",
    keywords: ["book", "library", "read", "title", "hundred books"],
    answer:
      "The Hundred Books are organised across ten learning levels. Book One, The Future Belongs to Her, is in editorial; the remaining verified titles are forthcoming. You can search and filter the complete catalogue now.",
    links: [
      { label: "Search the Hundred Books", to: "/learn/books" },
      {
        label: "Discover Book One",
        to: "/learn/books/the-future-belongs-to-her",
      },
    ],
  },
  {
    id: "passport",
    question: "What is the Entrepreneurship Passport?",
    keywords: ["passport", "credential", "record", "evidence", "capstone"],
    answer:
      "The SHE.AI Global Entrepreneurship Passport is intended to connect what a woman has learned, built and given back. Its ten editions, five evidence categories, four houses and roadmap can be explored now. It remains in development, and this website issues no record or credential.",
    links: [{ label: "Explore the Passport vision", to: "/passport" }],
  },
  {
    id: "business",
    question: "How can AI help my business?",
    keywords: ["business", "venture", "entrepreneur", "company", "enterprise"],
    answer:
      "The AI Entrepreneurship pathway connects practical capability with enterprise. SHE.AI Ventures is the future Passport house for ideas and businesses, but no live register, marketplace or funding service is connected yet.",
    links: [
      {
        label: "Explore AI Entrepreneurship",
        to: "/learn/pathways/ai-entrepreneurship",
      },
      { label: "Discover SHE.AI Ventures", to: "/community/ventures" },
    ],
  },
  {
    id: "membership",
    question: "Tell me about membership.",
    keywords: ["member", "membership", "join", "price", "cost", "founding"],
    answer:
      "Published membership is US$30 monthly or US$300 annually, while Founding Membership is listed at US$370 annually. Benefits depend on future launches. You can compare the verified options and then prepare a direct enquiry; no payment or activation happens on this website.",
    links: [
      { label: "Compare membership", to: "/membership" },
      { label: "Explore participation", to: "/join?plan=member" },
    ],
  },
  {
    id: "girls",
    question: "What is SHE.AI Girls?",
    keywords: ["girl", "girls", "daughter", "school", "young", "guardian"],
    answer:
      "SHE.AI Girls is an age-aware learning vision organised around Seeing, Understanding and Shaping, with trusted adults beside each girl. Programme delivery and safeguarding arrangements require approval; this website accepts adult enquiries only and collects no child data.",
    links: [
      { label: "Discover SHE.AI Girls", to: "/community/girls" },
      { label: "For schools and educators", to: "/institutions/education" },
    ],
  },
  {
    id: "institutions",
    question: "How can my organisation partner with SHE.AI?",
    keywords: [
      "organisation",
      "organization",
      "institution",
      "partner",
      "company",
      "sponsor",
    ],
    answer:
      "SHE.AI invites conversations about hosted High Teas, learning programmes, executive briefings, institutional licences, member places and longer series. These are proposal-based opportunities, not pre-priced live products.",
    links: [
      { label: "Explore institutional options", to: "/institutions" },
      {
        label: "Discuss a partnership",
        to: "/contact?interest=Institutional%20programme",
      },
    ],
  },
  {
    id: "workshops",
    question: "Are workshops currently available?",
    keywords: [
      "workshop",
      "course",
      "class",
      "cohort",
      "training",
      "available",
    ],
    answer: `${availability.workshops.description} The catalogue presents verified Book One topics for discovery, not confirmed bookings.`,
    links: [
      { label: "Explore workshop topics", to: "/learn/workshops" },
      {
        label: "Ask about workshops",
        to: "/contact?interest=Workshop%20hosting",
      },
    ],
  },
  {
    id: "launch",
    question: "What is launching next?",
    keywords: ["launch", "next", "coming", "soon", "available", "status"],
    answer:
      "The public discovery experience is available now. Book One is in editorial; workshops, membership delivery and the Digital High Tea await confirmed availability; the Passport remains in development. No launch dates have been invented.",
    links: [{ label: "See what is here and what is next", to: "/launch" }],
  },
  {
    id: "contact",
    question: "How can I contact the academy?",
    keywords: ["contact", "whatsapp", "phone", "human", "team", "talk"],
    answer:
      "You can speak directly with the SHE.AI team on WhatsApp. Choose your enquiry topic on the contact page, review the prepared message and continue when you are ready.",
    links: [{ label: "Contact SHE.AI", to: "/contact" }],
  },
];

const normalise = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s.]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function findKitsoResponse(query: string): KitsoTopic | null {
  const value = normalise(query).slice(0, 400);
  if (!value) return null;
  const exact = kitsoTopics.find(
    (topic) => normalise(topic.question) === value,
  );
  if (exact) return exact;
  const book = books.find((item) => value.includes(normalise(item.t)));
  if (book)
    return {
      id: `book-${book.n}`,
      question: book.t,
      keywords: [],
      answer: `${book.s}. By Pretty Segwai Themba. Level ${book.l}: ${levels[book.l - 1].t}. ${book.st}; no manuscript or live purchase is available here.`,
      links: [{ label: "Explore this book", to: bookPath(book) }],
    };
  if (/\bpassport\b/.test(value))
    return kitsoTopics.find((topic) => topic.id === "passport")!;
  const level = levels.find((item) => value.includes(normalise(item.t)));
  if (level)
    return {
      id: `level-${level.n}`,
      question: level.t,
      keywords: [],
      answer: `${level.sub}. ${level.arc}. ${availability.discovery.description}`,
      links: [{ label: "Explore this learning level", to: levelPath(level) }],
    };
  let best: { topic: KitsoTopic; score: number } | null = null;
  for (const topic of kitsoTopics) {
    const phrases = [topic.question, ...topic.keywords].map(normalise);
    const score = phrases.reduce((total, phrase) => {
      if (value === phrase) return total + 20;
      if (value.includes(phrase))
        return total + Math.max(4, phrase.split(" ").length * 2);
      return (
        total +
        phrase
          .split(" ")
          .filter((word) => word.length > 2 && value.split(" ").includes(word))
          .length
      );
    }, 0);
    if (score > (best?.score || 0)) best = { topic, score };
  }
  return best && best.score >= 2 ? best.topic : null;
}
