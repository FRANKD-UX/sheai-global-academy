import { availability, type OfferingId } from "./availability";
export interface GuideTopic {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  offering?: OfferingId;
  links: { label: string; to: string }[];
  followUps: string[];
}
export const guideTopics: GuideTopic[] = [
  {
    id: "begin",
    question: "I am new to AI. Where should I begin?",
    keywords: ["new to ai", "beginner", "begin", "start", "completely new"],
    answer:
      "Start with Digital Awareness, the first of the ten learning levels. It recognises the knowledge you already hold before introducing unfamiliar technology. You can explore the framework and use the Future Map without an account.",
    offering: "curriculum",
    links: [
      {
        label: "Explore Digital Awareness",
        to: "/learn/pathways/digital-awareness",
      },
      { label: "Use your Future Map", to: "/learn/future-map" },
    ],
    followUps: ["pathway", "book"],
  },
  {
    id: "pathway",
    question: "Which learning pathway is suitable for me?",
    keywords: [
      "pathway",
      "future map",
      "learning level",
      "curriculum",
      "ten levels",
    ],
    answer:
      "The curriculum progresses from Digital Awareness to AI Mastery and Influence. The Future Map suggests a level from your current knowledge and goals; it is a guided recommendation, not an assessment or qualification.",
    offering: "curriculum",
    links: [
      { label: "Find your direction", to: "/learn/future-map" },
      { label: "Explore all ten levels", to: "/learn/pathways" },
    ],
    followUps: ["begin", "business"],
  },
  {
    id: "book",
    question: "Help me find a book.",
    keywords: ["book", "library", "read", "chapter", "author"],
    answer:
      "The Hundred Books catalogue contains the verified titles and public chapter questions across all ten levels. Book One is The Future Belongs to Her by Pretty Segwai Themba. The outlines are available to explore; manuscripts are not available to read here.",
    offering: "bookOne",
    links: [
      { label: "Search the Hundred Books", to: "/learn/books" },
      { label: "Discover Book One", to: availability.bookOne.to },
    ],
    followUps: ["launch", "workshops"],
  },
  {
    id: "passport",
    question: "What is the Entrepreneurship Passport?",
    keywords: [
      "passport",
      "credential",
      "record",
      "capstone",
      "certificate",
      "evidence",
    ],
    answer:
      "The SHE.AI Global Entrepreneurship Passport is intended to connect evidence of learning, practical work and contribution. Its five evidence categories are Books, Workshops, Capstones, Gatherings and Contributions. Explore its ten editions and development roadmap; no credential is issued here.",
    offering: "passport",
    links: [{ label: "Explore the Passport", to: "/passport" }],
    followUps: ["business", "partnerships"],
  },
  {
    id: "business",
    question: "How can AI help my business?",
    keywords: [
      "business",
      "entrepreneur",
      "venture",
      "capital",
      "market",
      "funding",
    ],
    answer:
      "Explore AI for Business and AI Entrepreneurship in the curriculum. SHE.AI Ventures is an intended house for learning and entrepreneurial development alongside Capital, Markets and Commons. Funding and market access are future ambitions, not available or guaranteed services.",
    offering: "ventures",
    links: [
      { label: "AI for Business", to: "/learn/pathways/ai-for-business" },
      { label: "Explore SHE.AI Ventures", to: "/community/ventures" },
    ],
    followUps: ["passport", "workshops"],
  },
  {
    id: "membership",
    question: "Tell me about membership.",
    keywords: [
      "member",
      "membership",
      "join",
      "price",
      "cost",
      "founding",
      "sponsored",
    ],
    answer:
      "Compare standard, founding and intended sponsored participation. Published prices are available in USD, BWP and ZAR. Benefits depend on future launches; confirm terms and availability directly with the team. The Join page helps you prepare a membership enquiry, without payment or activation.",
    offering: "membership",
    links: [
      { label: "Compare membership options", to: "/membership" },
      { label: "Ask about joining", to: "/join" },
    ],
    followUps: ["launch", "contact"],
  },
  {
    id: "girls",
    question: "What is SHE.AI Girls?",
    keywords: [
      "girls",
      "children",
      "parent",
      "daughter",
      "young",
      "educator",
      "guardian",
    ],
    answer:
      "SHE.AI Girls introduces Seeing, Understanding and Shaping as stages for the next generation of female innovators. Parents, guardians, schools and educators can explore the vision and enquire as adults. Please do not enter a child’s personal information.",
    offering: "girls",
    links: [
      { label: "Discover SHE.AI Girls", to: "/community/girls" },
      { label: "Adult enquiry", to: "/contact?interest=girls" },
    ],
    followUps: ["partnerships", "contact"],
  },
  {
    id: "partnerships",
    question: "How can my organisation partner with SHE.AI?",
    keywords: [
      "partner",
      "institution",
      "organisation",
      "organization",
      "corporate",
      "university",
      "sponsor",
      "school",
    ],
    answer:
      "SHE.AI invites conversations about AI literacy, workforce development, women’s leadership, education and sponsorship. These are prospective opportunities; no existing partnership or accreditation is implied. Explore the relevant offering and discuss your organisation’s needs with the team.",
    offering: "institutions",
    links: [
      { label: "Institutional opportunities", to: "/institutions" },
      { label: "Partnership enquiries", to: "/partnerships" },
    ],
    followUps: ["workshops", "passport"],
  },
  {
    id: "workshops",
    question: "Are workshops currently available?",
    keywords: [
      "workshop",
      "class",
      "course",
      "facilitator",
      "session",
      "training",
      "schedule",
    ],
    answer: availability.workshops.description,
    offering: "workshops",
    links: [
      { label: "Explore workshop topics", to: "/learn/workshops" },
      { label: "Enquire about workshops", to: "/contact?interest=workshops" },
    ],
    followUps: ["book", "launch"],
  },
  {
    id: "launch",
    question: "What is launching next?",
    keywords: [
      "launch",
      "next",
      "available",
      "release",
      "when",
      "date",
      "tea",
      "conference",
    ],
    answer:
      "Book One is in editorial and its intended launch is the Digital High Tea. Dates remain unconfirmed. Workshops, membership benefits, community programmes and the Passport have different development states; the launch overview explains each without implying a confirmed release sequence.",
    offering: "bookOne",
    links: [
      { label: "What you can explore now", to: "/launch" },
      { label: "Digital High Tea", to: "/events/high-tea" },
    ],
    followUps: ["workshops", "membership"],
  },
  {
    id: "contact",
    question: "How can I contact the academy?",
    keywords: [
      "contact",
      "whatsapp",
      "email",
      "phone",
      "human",
      "team",
      "talk",
    ],
    answer:
      "The original website publishes a Botswana WhatsApp contact for the SHE.AI team. Choose an enquiry topic on the contact page and review the prepared message in WhatsApp before you send it. No verified public email or social account has been supplied.",
    links: [{ label: "Contact SHE.AI", to: "/contact" }],
    followUps: ["membership", "partnerships"],
  },
];
