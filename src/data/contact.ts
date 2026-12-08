import { books, workshops } from "./content";
/** Only direct contact published by the original Academy. No email/social account supplied. */
export const contact = {
  whatsappNumber: "26778594449",
  display: "+267 78594449",
} as const;
export const enquiryTopics = {
  general: [
    "General enquiry",
    "Dumela, I would like more information about SHE.AI Global Women's AI Academy.",
  ],
  membership: [
    "Membership",
    "Dumela, I would like more information about SHE.AI membership, its availability and terms.",
  ],
  founding: [
    "Founding membership",
    "Dumela, I would like more information about SHE.AI Founding Membership.",
  ],
  sponsored: [
    "Sponsored membership",
    "Dumela, I would like to ask about sponsored SHE.AI membership and availability.",
  ],
  book: [
    "Book release",
    "Dumela, I would like to ask about Book One, The Future Belongs to Her, and its release.",
  ],
  workshops: [
    "Workshops",
    "Dumela, I would like to enquire about open or organisational SHE.AI workshops.",
  ],
  passport: [
    "Entrepreneurship Passport",
    "Dumela, I would like to ask about the SHE.AI Global Entrepreneurship Passport and its development.",
  ],
  tea: [
    "Digital High Tea",
    "Dumela, I would like more information about the planned SHE.AI Digital High Tea.",
  ],
  conference: [
    "Global Conference",
    "Dumela, I would like to enquire about the SHE.AI Global Conference and confirmed event details.",
  ],
  institutions: [
    "Institutional programme",
    "Dumela, I would like to discuss an institutional AI education programme with SHE.AI.",
  ],
  partnerships: [
    "Partnership or sponsorship",
    "Dumela, I would like to discuss a partnership or sponsorship opportunity with SHE.AI.",
  ],
  girls: [
    "SHE.AI Girls — adult enquiry",
    "Dumela, I am an adult enquiring about SHE.AI Girls for a family or educational institution.",
  ],
  ventures: [
    "SHE.AI Ventures",
    "Dumela, I would like to ask about SHE.AI Ventures and its development.",
  ],
  voices: [
    "Her Voices nomination",
    "Dumela, I would like to ask about contributing to Her Voices.",
  ],
  founder: [
    "Invite Pretty to speak",
    "Dumela, I would like to enquire about inviting Pretty Segwai Themba to speak.",
  ],
  newsletter: [
    "Launch updates",
    "Dumela, I would like to ask how I can receive SHE.AI launch updates.",
  ],
} as const;
export type EnquiryTopic = keyof typeof enquiryTopics;
export function topicFor(value: string): EnquiryTopic {
  if (Object.hasOwn(enquiryTopics, value)) return value as EnquiryTopic;
  const rules: [RegExp, EnquiryTopic][] = [
    [/founding/i, "founding"],
    [/sponsor.*member/i, "sponsored"],
    [/member/i, "membership"],
    [/passport/i, "passport"],
    [/conference/i, "conference"],
    [/tea/i, "tea"],
    [/workshop/i, "workshops"],
    [/girl|parent|school/i, "girls"],
    [/partner|sponsor/i, "partnerships"],
    [/institution|corporat/i, "institutions"],
    [/venture/i, "ventures"],
    [/voice|story/i, "voices"],
    [/pretty|founder|speak/i, "founder"],
    [/book|release/i, "book"],
    [/newsletter|launch/i, "newsletter"],
  ];
  return rules.find(([pattern]) => pattern.test(value))?.[1] || "general";
}
/** Intentionally excludes form values and user-written questions from external URLs. */
export interface EnquiryContext {
  bookNumber?: number;
  workshopId?: string;
}
export function whatsappHref(
  topic: EnquiryTopic = "general",
  context?: EnquiryContext,
) {
  const book = context?.bookNumber
    ? books.find((b) => b.n === context.bookNumber)
    : undefined;
  const workshop = context?.workshopId
    ? workshops.find((w) => w.id === context.workshopId)
    : undefined;
  const message =
    topic === "book" && book
      ? `Dumela, I would like to ask about Book ${book.n}, ${book.t}, and its release.`
      : topic === "workshops" && workshop
        ? `Dumela, I would like to enquire about the planned SHE.AI workshop: ${workshop.title}.`
        : enquiryTopics[topic][1];
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
