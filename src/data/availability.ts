export type AvailabilityState =
  | "available"
  | "editorial"
  | "forthcoming"
  | "planned"
  | "development"
  | "unconfirmed-date";
export interface Offering {
  title: string;
  state: AvailabilityState;
  status: string;
  description: string;
  to: string;
  source: string;
}
export const availability = {
  discovery: {
    title: "Explore the Academy",
    state: "available",
    status: "Available to explore",
    description:
      "Browse the curriculum, books and public product previews. Save learning interests and use the Future Map without an account.",
    to: "/learn",
    source: "Current frontend capabilities",
  },
  bookOne: {
    title: "Book One",
    state: "editorial",
    status: "In editorial",
    description:
      "The Future Belongs to Her is in editorial. Its intended launch is the Digital High Tea; no publication date or book price is confirmed.",
    to: "/learn/books/the-future-belongs-to-her",
    source: "Original Book One and roadmap",
  },
  books: {
    title: "The Hundred Books",
    state: "forthcoming",
    status: "Forthcoming collection",
    description:
      "One hundred verified titles across ten levels. Book One is in editorial; remaining titles are forthcoming, rather than available to purchase.",
    to: "/learn/books",
    source: "Original library",
  },
  curriculum: {
    title: "Ten learning levels",
    state: "development",
    status: "Curriculum in development",
    description:
      "Explore the verified framework from Digital Awareness to AI Mastery and Influence. Programme access depends on future launches.",
    to: "/learn/pathways",
    source: "Original curriculum and roadmap",
  },
  workshops: {
    title: "Academy workshops",
    state: "planned",
    status: "Planned · schedules unconfirmed",
    description:
      "Explore thirty Book One workshop topics within the planned 3,000-workshop ecosystem. Dates, facilitators and open-session availability are unconfirmed.",
    to: "/learn/workshops",
    source: "Original workshops",
  },
  membership: {
    title: "Membership",
    state: "planned",
    status: "Confirm rollout and terms",
    description:
      "Published membership options and intended benefits can be compared. Ask the team to confirm availability and delivery before joining; there is no live enrolment here.",
    to: "/membership",
    source: "Original membership",
  },
  passport: {
    title: "Entrepreneurship Passport",
    state: "development",
    status: "In development",
    description:
      "A proposed record of learning, practical work and contribution. The product does not currently issue or verify credentials.",
    to: "/passport",
    source: "Original Passport roadmap",
  },
  tea: {
    title: "Digital High Tea",
    state: "unconfirmed-date",
    status: "Date to be announced",
    description:
      "The intended Book One launch gathering. Hosting and participation enquiries are welcome; date and venue remain unconfirmed.",
    to: "/events/high-tea",
    source: "Original High Tea",
  },
  conference: {
    title: "Global Conference",
    state: "unconfirmed-date",
    status: "Date and venue unconfirmed",
    description:
      "A planned gathering across ten sectors. No confirmed booking, speaker schedule or venue is offered here.",
    to: "/events/conference",
    source: "Original conference",
  },
  girls: {
    title: "SHE.AI Girls",
    state: "planned",
    status: "Learning vision · adult enquiries",
    description:
      "Seeing, Understanding and Shaping introduce the next generation to AI. Parents and educators can enquire; programme delivery is not confirmed.",
    to: "/community/girls",
    source: "Original Girls",
  },
  ventures: {
    title: "SHE.AI Ventures",
    state: "development",
    status: "In development",
    description:
      "One of the four intended entrepreneurial houses. Incubation, funding and market access are future ambitions, not guaranteed services.",
    to: "/community/ventures",
    source: "Original houses",
  },
  institutions: {
    title: "Institutional participation",
    state: "planned",
    status: "Partnership conversations invited",
    description:
      "Discuss education, workforce development or sponsorship. No existing partnership or delivery agreement is implied.",
    to: "/institutions",
    source: "Original institution and sponsorship",
  },
  kitso: {
    title: "Kitso",
    state: "available",
    status: "Guided discovery available",
    description:
      "Explore verified topics and search the public collection. A future AI-powered guide is planned; current answers are curated, not generated.",
    to: "/search?guide=kitso",
    source: "Original Kitso identity; current guided frontend",
  },
} as const satisfies Record<string, Offering>;
export type OfferingId = keyof typeof availability;
