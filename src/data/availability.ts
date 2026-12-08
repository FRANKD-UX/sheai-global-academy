export type AvailabilityState =
  | "available"
  | "editorial"
  | "coming-soon"
  | "planned"
  | "development"
  | "date-tba";

export interface AvailabilityItem {
  id:
    | "discovery"
    | "book-one"
    | "books"
    | "workshops"
    | "membership"
    | "passport"
    | "high-tea"
    | "conference"
    | "girls"
    | "ventures"
    | "institutions";
  title: string;
  state: AvailabilityState;
  label: string;
  description: string;
  path: string;
  action: string;
}

export const availability = {
  discovery: {
    id: "discovery",
    title: "Academy discovery experience",
    state: "available",
    label: "Available now",
    description:
      "Explore the curriculum, catalogue, Future Map, Passport vision and institutional opportunities without an account.",
    path: "/learn",
    action: "Explore the Academy",
  },
  bookOne: {
    id: "book-one",
    title: "Book One · The Future Belongs to Her",
    state: "editorial",
    label: "In editorial",
    description:
      "The verified title, cover and chapter outline are available to explore. Publication date, price and authorised extract are not yet confirmed.",
    path: "/learn/books/the-future-belongs-to-her",
    action: "Discover Book One",
  },
  books: {
    id: "books",
    title: "The Hundred Books",
    state: "coming-soon",
    label: "Forthcoming",
    description:
      "The complete verified catalogue is available for discovery. Titles beyond Book One are forthcoming.",
    path: "/learn/books",
    action: "Enter the collection",
  },
  workshops: {
    id: "workshops",
    title: "Chapter-based workshops",
    state: "planned",
    label: "Planned",
    description:
      "Thirty Book One topics can be explored now. Schedules, facilitators and open registration are not confirmed.",
    path: "/learn/workshops",
    action: "Explore workshop topics",
  },
  membership: {
    id: "membership",
    title: "SHE.AI membership",
    state: "planned",
    label: "Confirm availability",
    description:
      "Published prices and intended benefits are available for comparison. Live enrolment, payment and activation are not connected.",
    path: "/membership",
    action: "Compare membership",
  },
  passport: {
    id: "passport",
    title: "Entrepreneurship Passport",
    state: "development",
    label: "In development",
    description:
      "The ten editions, evidence framework, four houses and roadmap can be explored. No record or credential is issued.",
    path: "/passport",
    action: "Explore the Passport",
  },
  highTea: {
    id: "high-tea",
    title: "The Digital High Tea",
    state: "date-tba",
    label: "Date to be announced",
    description:
      "The Book One gathering and hosting vision is public. Date, venue and booking are not yet confirmed.",
    path: "/events/high-tea",
    action: "Discover the High Tea",
  },
  conference: {
    id: "conference",
    title: "The Global Conference",
    state: "planned",
    label: "Planned",
    description:
      "The one-hundred-women, ten-sector conference vision is public. Date, venue and programme remain unconfirmed.",
    path: "/events/conference",
    action: "Explore the conference vision",
  },
  girls: {
    id: "girls",
    title: "SHE.AI Girls",
    state: "planned",
    label: "Learning vision",
    description:
      "The age-aware framework and safeguarding principles are available. Programme delivery requires approved arrangements.",
    path: "/community/girls",
    action: "Discover SHE.AI Girls",
  },
  ventures: {
    id: "ventures",
    title: "SHE.AI Ventures",
    state: "development",
    label: "In development",
    description:
      "The venture pathway is part of the Passport vision. No live venture register, marketplace or funding service is connected.",
    path: "/community/ventures",
    action: "Explore Ventures",
  },
  institutions: {
    id: "institutions",
    title: "Institutional conversations",
    state: "available",
    label: "Enquiries invited",
    description:
      "Organisations can review programme formats and intentionally contact the Academy through its verified channel.",
    path: "/institutions",
    action: "Explore institutional options",
  },
} satisfies Record<string, AvailabilityItem>;

export const launchAvailability: AvailabilityItem[] = [
  availability.discovery,
  availability.bookOne,
  availability.highTea,
  availability.workshops,
  availability.membership,
  availability.passport,
  availability.girls,
  availability.institutions,
];
