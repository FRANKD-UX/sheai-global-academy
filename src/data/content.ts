import { curriculumTheme } from "./curriculum";
import { asset } from "../lib/assets";
import source from "./library.json";
import applied from "./applied-chapters.json";
import { availability } from "./availability";
export interface Book {
  n: number;
  w: string;
  t: string;
  s: string;
  l: number;
  p: string;
  st: string;
  ch: string[][];
}
export interface Level {
  n: number;
  w: string;
  t: string;
  sub: string;
  arc: string;
  c: string;
}
export const books: Book[] = source.books;
export const levels: Level[] = source.levels.map((level) => ({
  ...level,
  c: curriculumTheme(level.n).primary,
}));
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const bookPath = (b: Book) => `/learn/books/${slugify(b.t)}`;
export const levelPath = (l: Level) => `/learn/pathways/${slugify(l.t)}`;
export const cover = (b: Book) =>
  b.n === 1
    ? asset("/images/book-one-original.jpg")
    : asset(`/images/covers/${String(b.n).padStart(3, "0")}.jpg`);
export const author = "Pretty Segwai Themba";
export const themes = [
  "Recognition",
  "Understanding",
  "Judgement",
  "Participation",
  "Position",
  "Responsibility",
];

export const workshops = books[0].ch
  .concat(applied)
  .map(([title, description], i) => ({
    id: slugify(title),
    title,
    description,
    level: 1,
    category: themes[Math.floor(i / 5)],
    status: availability.workshops.label,
    chapter: i + 1,
  }));
export const navigation = [
  {
    label: "About",
    path: "/about",
    links: [
      ["Our story", "/about"],
      ["Our founder", "/about/founder"],
      ["The Institute", "/about/institute"],
      ["Mission and impact", "/impact"],
      ["What is launching", "/launch"],
    ],
  },
  {
    label: "Learn",
    path: "/learn",
    links: [
      ["Learning pathways", "/learn/pathways"],
      ["The Hundred Books", "/learn/books"],
      ["Workshops", "/learn/workshops"],
      ["Read It, Earn It", "/learn/read-it-earn-it"],
      ["Your Future Map", "/learn/future-map"],
      ["Entrepreneurship Passport", "/passport"],
    ],
  },
  {
    label: "Community",
    path: "/community",
    links: [
      ["SHE.AI Girls", "/community/girls"],
      ["Her Voices", "/community/her-voices"],
      ["Her Story", "/community/her-story"],
      ["SHE.AI Ventures", "/community/ventures"],
    ],
  },
  {
    label: "Events",
    path: "/events",
    links: [
      ["Upcoming gatherings", "/events"],
      ["The Digital High Tea", "/events/high-tea"],
      ["Global Conference", "/events/conference"],
    ],
  },
  {
    label: "Institutions",
    path: "/institutions",
    links: [
      ["Corporate solutions", "/institutions/corporate"],
      ["Schools and universities", "/institutions/education"],
      ["Partnerships", "/partnerships"],
      ["Sponsorship", "/sponsorship"],
    ],
  },
  {
    label: "Membership",
    path: "/membership",
    links: [
      ["Membership options", "/membership"],
      ["Founding membership", "/membership/founding"],
      ["Member benefits", "/membership#benefits"],
      ["Your questions", "/faq"],
    ],
  },
];
export const faq = [
  [
    "Can I begin without a technical background?",
    "Yes. The curriculum begins with Digital Awareness and the knowledge women already hold. You can explore the ten-level framework and Book One before choosing your next step.",
  ],
  [
    "Are the books and workshops available now?",
    "Book One, The Future Belongs to Her, is in editorial. The remaining titles are forthcoming. The 3,000-workshop ecosystem is a planned curriculum; dates and facilitators are not confirmed.",
  ],
  [
    "What does membership cost?",
    "The source lists SHE.AI membership at US$30 a month or US$300 a year. Founding membership is listed at US$370 a year (BWP5,000). Pricing and benefits require final confirmation before live enrolment.",
  ],
  [
    "What is the Entrepreneurship Passport?",
    "A record of what a woman has learned, built and given back. It is in development. No live credential issuance or external accreditation is offered through this website.",
  ],
  [
    "Can an organisation take part?",
    "Yes. Enquiries are invited for hosted High Teas, four-session programmes, executive briefings, institutional licences, group memberships and year-long series. Each is priced on proposal.",
  ],
  [
    "Can I register or pay here?",
    "This website currently offers a frontend preview. Forms validate your details but do not send, register, charge or activate membership. You may contact the team directly on the verified WhatsApp link.",
  ],
];
export const memberBenefits = [
  "Every new book first, on its launch day",
  "A seat at every Digital High Tea",
  "Member workshop pricing and quarterly venture clinics",
  "Your future Passport record",
  "A monthly Member Circle",
  "Venture listing and introductions across the network",
  "First access as Capital and Markets open",
];
export const audience = [
  [
    "Beginning my AI journey",
    "Your intelligence is the starting point.",
    "/learn/pathways/digital-awareness",
  ],
  [
    "Growing my career",
    "Bring confidence and judgement to your work.",
    "/learn/pathways/ai-tools-mastery",
  ],
  [
    "Building a business",
    "Turn practical capability into economic possibility.",
    "/learn/pathways/ai-entrepreneurship",
  ],
  [
    "Leading an organisation",
    "Shape responsible decisions, systems and futures.",
    "/learn/pathways/ai-leadership",
  ],
  [
    "Teaching the next generation",
    "Make space for learning across generations.",
    "/institutions/education",
  ],
  [
    "Exploring for a girl",
    "A thoughtful beginning, with trusted adults beside her.",
    "/community/girls",
  ],
  [
    "Representing an institution",
    "Bring the vision to your people.",
    "/institutions",
  ],
];
export const legacy: Record<string, string> = {
  welcome: "/",
  library: "/learn/books",
  workshops: "/learn/workshops",
  "what-is-sheai": "/about",
  institute: "/about/institute",
  author: "/about/founder",
  girls: "/community/girls",
  credential: "/learn/read-it-earn-it",
  "future-map": "/learn/future-map",
  featuring: "/community/her-voices",
  "her-voices": "/community/her-voices",
  "her-story": "/community/her-story",
  "high-tea": "/events/high-tea",
  conference: "/events/conference",
  membership: "/membership",
  institutions: "/institutions",
  sponsors: "/sponsorship",
  passport: "/passport",
  ventures: "/community/ventures",
  shop: "/shop",
  "take-part": "/contact",
  book: bookPath(books[0]),
  model: "/about/institute",
};
