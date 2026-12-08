export interface EditorialSection {
  title: string;
  text: string;
  items?: string[];
}
export interface EditorialPage {
  eyebrow: string;
  title: string;
  description: string;
  theme?: "dark" | "lavender" | "warm";
  image?: "founder" | "community";
  sections: EditorialSection[];
  links: [string, string][];
  form?: string;
  quote?: string;
}
export const pages: Record<string, EditorialPage> = {
  "/about": {
    eyebrow: "OUR STORY",
    title: "African intelligence. Global possibility.",
    description:
      "SHE.AI is a curriculum-led academy for women in the age of artificial intelligence. Rooted in African realities. Open to the world.",
    image: "community",
    quote:
      "Unfamiliarity with a technology does not cancel existing intelligence.",
    sections: [
      {
        title: "A different place to begin.",
        text: "SHE.AI begins from what women already know. It connects the intelligence held in households, villages, professional practice and informal economies with the institutions, markets and technologies now reshaping them.",
      },
      {
        title: "The Institute behind the Academy.",
        text: "The Academy is housed within the Global Women’s Leadership Intelligence Institute. Its planned hundred-book curriculum moves from access to technology towards the capability to shape and govern it.",
        items: [
          "Ten learning levels, each with its own arc",
          "One hundred planned books by Pretty Segwai Themba",
          "A planned workshop for every chapter",
          "A Passport vision connecting learning, enterprise and public good",
        ],
      },
      {
        title: "Participation carries responsibility.",
        text: "The Participation Continuum™ explores six relationships with technology: Observer, User, Participant, Contributor, Shaper and Steward. It is not a ladder every woman must climb, but a way to see where she stands and where she could.",
      },
    ],
    links: [
      ["Meet our founder", "/about/founder"],
      ["Discover the Institute", "/about/institute"],
      ["Explore the learning journey", "/learn/pathways"],
    ],
  },
  "/about/founder": {
    eyebrow: "OUR FOUNDER · THE AUTHOR",
    title: "Pretty Segwai Themba",
    description:
      "The architect of SHE.AI and its hundred-book curriculum. Written from Sikwane, Botswana, within an international perspective.",
    image: "founder",
    sections: [
      {
        title: "Rooted in place. Connected across borders.",
        text: "She spent twelve years in Japan, studying international relations at Waseda University and building working links between Japanese and African institutions, founders and markets. She was selected among the Leaders of Tomorrow at the St. Gallen Symposium.",
      },
      {
        title: "A question worth building around.",
        text: "The Future Belongs to Her opens the curriculum she is writing for women in the age of intelligence. The book asks where women stand when technology shapes their work, decisions, knowledge and livelihoods.",
      },
      {
        title: "The wider work.",
        text: "Her wider work includes Rooted Futures Group, ASCEND™360 Mentors and Protégés™, Woman Wonderful Wonder — Pillars of Nations, and Global Empowerment Week.",
      },
      {
        title: "Bring the conversation to your people.",
        text: "The Academy invites enquiries for keynotes, panels, High Tea hosting, executive briefings and university lectures.",
      },
    ],
    links: [
      ["Discover Book One", "/learn/books/the-future-belongs-to-her"],
      ["The institutional vision", "/about/institute"],
    ],
    form: "Invite Pretty Segwai Themba",
  },
  "/about/institute": {
    eyebrow: "THE INSTITUTION BEHIND THE ACADEMY",
    title: "Built for intelligence. Built to endure.",
    description:
      "The Global Women’s Leadership Intelligence Institute studies, develops and holds the standards for women’s leadership intelligence.",
    theme: "dark",
    sections: [
      {
        title: "The house that holds the work.",
        text: "A world in which women’s intelligence is recognised, developed and trusted in the decisions that shape institutions, economies and technology. The Institute works from Botswana and the wider continent with an international reach.",
      },
      {
        title: "Five kinds of work.",
        text: "Research becomes programmes, publishing, convening and standards. SHE.AI is the first programme in a wider institutional vision.",
        items: [
          "Research — how women lead, decide and are recognised",
          "Publishing — books and knowledge products held to one standard",
          "Programmes — research carried into practice",
          "Convening — High Teas, conferences and summits",
          "Standards — capstones, credentials and the Passport in development",
        ],
      },
      {
        title: "Four commitments.",
        text: "Begin from what women know. Grounded, then global. Built to last. Public good beside enterprise. Every commercial house is envisioned beside SHE.AI Commons.",
      },
      {
        title: "Beyond the first programme.",
        text: "Further institutes and knowledge publishing initiatives are in preparation. Working links between Africa and Japan, built over more than a decade, form part of the Institute’s international perspective.",
      },
    ],
    links: [
      ["Mission and impact", "/impact"],
      ["Partner with the Institute", "/partnerships"],
    ],
  },
  "/impact": {
    eyebrow: "MISSION AND IMPACT",
    title: "A future shaped by more of us.",
    description:
      "Women’s intelligence should be recognised, developed and trusted in the decisions that shape technology, institutions and economies.",
    theme: "lavender",
    sections: [
      {
        title: "Legitimacy before literacy.",
        text: "A woman should not be required to understand herself as deficient before she can be taught technology. This principle from Book One places existing intelligence at the centre of the learning experience.",
      },
      {
        title: "Capability, with consequence.",
        text: "The ambition reaches beyond using a tool: informed participation, responsible leadership, enterprise and the public good. The Passport is intended to record what women learn, build and give back.",
      },
      {
        title: "What we can say today.",
        text: "This is the foundation stage: a defined curriculum of one hundred titles, an opening book in editorial, and a Passport and workshop ecosystem in development. The ambition is learning that becomes practical capability and contribution.",
      },
      {
        title: "A vision to build responsibly.",
        text: "Schools, employers, development organisations and sponsors are invited into a conversation about reaching women in their own contexts. Future impact reporting will need agreed measures, evidence and consent.",
      },
    ],
    links: [
      ["Explore the curriculum", "/learn/pathways"],
      ["Support the vision", "/sponsorship"],
    ],
  },
  "/learn": {
    eyebrow: "THE ACADEMY",
    title: "Your intelligence is the starting point.",
    description:
      "Learn with a curriculum that honours what you already know—and opens possibilities for what comes next.",
    image: "community",
    sections: [
      {
        title: "Ten levels. Your direction.",
        text: "From Digital Awareness to AI Mastery and Influence, ten curriculum levels connect confidence, comprehension, practical application, leadership and enterprise.",
      },
      {
        title: "Read it. Make it yours.",
        text: "Every planned book contains thirty chapters. The first twenty carry the argument; the final ten turn the learning into working tools and a capstone. Each chapter is intended to become a workshop.",
      },
      {
        title: "Begin with a question.",
        text: "Book One, The Future Belongs to Her, asks why women must shape the age of intelligence. It is in editorial. You can explore its outline, the future workshop themes and a personal Future Map now.",
      },
    ],
    links: [
      ["Explore learning pathways", "/learn/pathways"],
      ["Enter the Hundred Books", "/learn/books"],
      ["Explore workshops", "/learn/workshops"],
      ["Create your Future Map", "/learn/future-map"],
    ],
  },
  "/learn/read-it-earn-it": {
    eyebrow: "READ IT, EARN IT",
    title: "Knowledge becomes practice. Practice becomes a record.",
    description:
      "The educational vision connects reading, applied work and a capstone with a future record of capability.",
    theme: "lavender",
    sections: [
      {
        title: "Read.",
        text: "Chapters One to Twenty carry the argument: recognition, power, judgement and participation. Each question invites careful thought about your life and institutions.",
      },
      {
        title: "Apply.",
        text: "Chapters Twenty-One to Thirty turn ideas into working tools, including the Personal Future Map™, Voice Activation Canvas™ and Influence and Access Map™.",
      },
      {
        title: "Submit, then record.",
        text: "The intended model brings those tools into a capstone reviewed against a level standard, with completion recorded in the SHE.AI Global Entrepreneurship Passport.",
      },
      {
        title: "A standard still being built.",
        text: "The Passport is in development. Credential standards are being written with the books. This website issues no credentials and claims no external accreditation or credit recognition.",
      },
    ],
    links: [
      ["Explore the Passport", "/passport"],
      ["Discover Book One", "/learn/books/the-future-belongs-to-her"],
      ["Create a Future Map", "/learn/future-map"],
    ],
  },
  "/passport": {
    eyebrow: "THE SHE.AI GLOBAL ENTREPRENEURSHIP PASSPORT",
    title: "The SHE.AI Global Entrepreneurship Passport.",
    description:
      "What she has learned. What she has built. What she has given back. A connected vision for capability that can be recognised.",
    theme: "dark",
    sections: [
      {
        title: "More than a list of intentions.",
        text: "The Passport is intended to connect book learning and capstones with enterprise and contribution. Its future record would hold evidence of completed work, not simply attendance.",
      },
      {
        title: "Four houses, one connected vision.",
        text: "The Passport is designed to open into SHE.AI Ventures, SHE.AI Capital, SHE.AI Markets and SHE.AI Commons.",
        items: [
          "Ventures — a founder’s record of readiness",
          "Capital — the ambition for funders to see capability beside collateral",
          "Markets — trust and opportunity across borders",
          "Commons — knowledge returned to the community",
        ],
      },
      {
        title: "Built in stages.",
        text: "The five-stage roadmap moves through Foundations, First records, The card and the app, The houses open and Across borders. Foundations are in progress; the later stages are planned ambitions. No live record, financial service or verified credential is offered here.",
      },
      {
        title: "Shape what comes next.",
        text: "Partnership conversations are invited with universities, employers, governments, development agencies, digital banks and payment platforms. These are prospective relationships, not confirmed partners.",
      },
    ],
    links: [
      ["Read It, Earn It", "/learn/read-it-earn-it"],
      ["Explore SHE.AI Ventures", "/community/ventures"],
      ["Partner on the Passport", "/partnerships"],
    ],
    form: "Passport development interest",
  },
  "/community": {
    eyebrow: "THE SHE.AI COMMUNITY",
    title: "Intelligence grows in company.",
    description:
      "A place for conversations across generations, women’s lived knowledge and the ventures they imagine.",
    image: "community",
    sections: [
      {
        title: "Every woman holds a world.",
        text: "Her Voices brings women and institutions alongside the book’s six themes. The first featured voices are being gathered; no published contributor profiles are confirmed.",
      },
      {
        title: "The next generation belongs here.",
        text: "SHE.AI Girls invites girls to learn with trusted adults beside them. Seeing, understanding and shaping are approached at the age she is.",
      },
      {
        title: "Stories, learning and enterprise.",
        text: "Her Story offers an approach grounded in choice, consent and dignity. SHE.AI Ventures envisions a place for the ideas, stalls, practices and companies women build.",
      },
    ],
    links: [
      ["SHE.AI Girls", "/community/girls"],
      ["Her Voices", "/community/her-voices"],
      ["Her Story", "/community/her-story"],
      ["SHE.AI Ventures", "/community/ventures"],
    ],
  },
  "/community/girls": {
    eyebrow: "SHE.AI GIRLS",
    title: "Her curiosity changes everything.",
    description:
      "The future belongs to her, and she is already here. Learning with the women she trusts beside her.",
    theme: "lavender",
    sections: [
      {
        title: "Seeing. Ages ten to twelve.",
        text: "Noticing where technology already shapes home, school and village, and naming the knowledge girls already hold.",
      },
      {
        title: "Understanding. Ages thirteen to fifteen.",
        text: "How systems decide, who builds them and how to ask better questions of the tools girls use.",
      },
      {
        title: "Shaping. Ages sixteen to eighteen.",
        text: "A first capstone of her own, built with a mentor, as she chooses what to study and where to work.",
      },
      {
        title: "Four thoughtful ways in.",
        text: "The Academy invites women to bring a girl to a Digital High Tea and schools to enquire about adapted Book One workshops. Mentor circles are an enquiry opportunity; a girls’ first record is planned.",
      },
      {
        title: "Care belongs in the design.",
        text: "A parent or guardian must agree before participation. Our safeguarding principles require guardian consent for publication, vetted facilitators with an adult present and no one-to-one online sessions. This preview collects no children’s personal information.",
      },
    ],
    links: [
      ["For parents and guardians", "/contact?interest=Parent%20or%20guardian"],
      ["Bring SHE.AI to a school", "/institutions/education"],
      ["Explore the High Tea", "/events/high-tea"],
    ],
    form: "Adult enquiry about SHE.AI Girls",
  },
  "/community/her-story": {
    eyebrow: "HER STORY",
    title: "Your experience belongs to you.",
    description:
      "A quiet place to reflect on how technology reaches your work, home and community—and where your knowledge should count.",
    theme: "warm",
    sections: [
      {
        title: "Your choice, at every step.",
        text: "The approach to Her Story places control with the woman: anonymous if she chooses, nothing published without written consent, the ability to withdraw, and no use of stories to train AI systems.",
      },
      {
        title: "A reflection, held only here.",
        text: "In this frontend version your words are kept only in page memory. They are not persisted, sent or published. You can clear them at any time. This space is not monitored for support or emergencies.",
      },
    ],
    links: [
      ["Explore Her Voices", "/community/her-voices"],
      ["For under eighteens, SHE.AI Girls", "/community/girls"],
    ],
  },
  "/community/ventures": {
    eyebrow: "SHE.AI VENTURES",
    title: "What are you ready to build?",
    description:
      "An idea. A stall. A practice. A company. The vision begins with meeting a woman at her stage.",
    theme: "dark",
    sections: [
      {
        title: "A beginning worth recording.",
        text: "SHE.AI Ventures is intended as the first record of a woman’s venture, linked to her learning through the future Entrepreneurship Passport. The model envisages free registration, with listing and sharing tied to membership.",
      },
      {
        title: "At your stage.",
        text: "Four stages guide the venture journey: Idea, Starting, Operating and Growing. Relevant learning and mentoring should follow the stage of the work.",
      },
      {
        title: "Learning linked to enterprise.",
        text: "The ambition includes workshops, future venture clinics and early information as SHE.AI Capital, Markets and Commons open. Funding, buyer access and investment are not currently offered through this site.",
      },
      {
        title: "A register still to come.",
        text: "The venture register will open as the programme develops. This preview does not create a venture record, publish a listing or reserve funding.",
      },
    ],
    links: [
      ["Explore AI Entrepreneurship", "/learn/pathways/ai-entrepreneurship"],
      ["Discover the Passport", "/passport"],
      ["Membership options", "/membership"],
    ],
    form: "Venture participation interest",
  },
  "/institutions": {
    eyebrow: "FOR INSTITUTIONS",
    title: "AI learning for your organisation.",
    description:
      "Bring SHE.AI to your people through a conversation about AI literacy, women’s leadership and responsible participation.",
    theme: "dark",
    image: "community",
    sections: [
      {
        title: "A shared institutional ambition.",
        text: "The Academy invites universities, employers, banks, public institutions, embassies, women’s organisations and development agencies to bring the work to their communities.",
      },
      {
        title: "Six ways to engage.",
        text: "Engagements are priced on proposal, according to size, format and country.",
        items: [
          "The Table — a hosted Digital High Tea",
          "The Programme — a four-session flagship workshop",
          "The Briefing — ninety minutes for boards and leadership teams",
          "The Licence — an annual institutional teaching edition",
          "Member Seats — group memberships from ten seats",
          "The Series — ten books of a level across a year",
        ],
      },
      {
        title: "Grounded in your people.",
        text: "The right starting point depends on existing capability, organisational responsibilities and the decisions your people will face. Explore a tailored corporate or educational conversation.",
      },
      {
        title: "Building with clarity.",
        text: "Programme delivery, books and credentials depend on the Academy’s development and launch schedule. No existing institutional partnerships or accredited pathways are asserted.",
      },
    ],
    links: [
      ["Corporate solutions", "/institutions/corporate"],
      ["Schools and universities", "/institutions/education"],
      ["Partnerships", "/partnerships"],
      ["Sponsorship", "/sponsorship"],
    ],
    form: "Institutional enquiry",
  },
  "/institutions/corporate": {
    eyebrow: "CORPORATE SOLUTIONS",
    title: "Develop AI capability across your workforce.",
    description:
      "AI literacy and responsible leadership, connected to the real decisions women make inside your organisation.",
    theme: "dark",
    sections: [
      {
        title: "For those who approve technology.",
        text: "The proposed executive briefing is ninety minutes on women, governance and the age of intelligence. It addresses boards and leadership teams who approve systems they did not design.",
      },
      {
        title: "From awareness to application.",
        text: "The four-session flagship programme brings intelligence and recognition, technology and power, the move from user to shaper, and responsible participation into one educational arc.",
      },
      {
        title: "A culture of continued learning.",
        text: "Group memberships, in-house programmes and institutional editions create possible routes for longer engagement. Delivery details, availability and fees are agreed by proposal.",
      },
    ],
    links: [
      ["Explore the flagship topics", "/learn/workshops"],
      ["Partnership opportunities", "/partnerships"],
    ],
    form: "Corporate programme enquiry",
  },
  "/institutions/education": {
    eyebrow: "SCHOOLS AND UNIVERSITIES",
    title: "AI education for schools and universities.",
    description:
      "A conversation about confidence, judgement and participation—from schools to university leadership programmes.",
    theme: "lavender",
    sections: [
      {
        title: "For schools and trusted adults.",
        text: "SHE.AI Girls adapts questions about technology for Seeing, Understanding and Shaping. Participation is held with parents, guardians and educators; no child information is collected here.",
      },
      {
        title: "For campuses.",
        text: "The proposed campus series teaches Book One alongside a degree or leadership programme over one term. Institutional licensing is envisioned to include the book, facilitator guide and teaching materials.",
      },
      {
        title: "Make room at the table.",
        text: "Campuses and reading circles can enquire about hosting their own Digital High Tea, bringing the book’s questions into shared conversation.",
      },
      {
        title: "A development partnership.",
        text: "Credit-bearing recognition is a long-term partnership ambition, not a current accreditation or transfer-credit claim. Programmes and fees require organisational agreement.",
      },
    ],
    links: [
      ["Discover SHE.AI Girls", "/community/girls"],
      ["Host a Digital High Tea", "/events/high-tea"],
    ],
    form: "Educational partnership enquiry",
  },
  "/partnerships": {
    eyebrow: "PARTNERSHIPS",
    title: "Partner on learning, enterprise and participation.",
    description:
      "A shared vision for women’s learning, leadership, enterprise and contribution across institutions and borders.",
    theme: "warm",
    sections: [
      {
        title: "Where a partner can stand.",
        text: "The Institute, Academy, Passport, Ventures, Capital, Markets and Commons each carry part of the wider vision. Prospective partners can help define and build that work responsibly.",
      },
      {
        title: "A conversation with institutions.",
        text: "Partnership conversations are open to universities, employers, public institutions, governments, development agencies and prospective financial-platform partners.",
      },
      {
        title: "Evidence before promises.",
        text: "Standards, learner consent, programme delivery and measurable outcomes should be agreed before any partnership is represented as live. The Passport remains in development.",
      },
    ],
    links: [
      ["Institutional programmes", "/institutions"],
      ["Sponsorship opportunities", "/sponsorship"],
      ["The Institute", "/about/institute"],
    ],
    form: "Partnership enquiry",
  },
  "/sponsorship": {
    eyebrow: "SPONSORSHIP",
    title: "Support women’s learning through sponsorship.",
    description:
      "Stand behind the books, gatherings, sponsored seats and public good that the Academy is building.",
    theme: "dark",
    sections: [
      {
        title: "Choose a part of the vision.",
        text: "Explore six sponsorship approaches, with fees and reporting agreed by proposal.",
        items: [
          "Book Patron — a book’s launch cycle and sponsored memberships",
          "Level Patron — ten books and their learning ecosystem",
          "House Partner — Ventures, Capital, Markets or Commons",
          "Passport Partner — support the planned card and record",
          "Conference Partner — help make the hundred seats possible",
          "Sponsored Memberships — support women who cannot yet pay",
        ],
      },
      {
        title: "Accountability is part of the work.",
        text: "The sponsorship vision includes reporting what support makes possible. Specific outcomes, acknowledgements and delivery should be confirmed in a written agreement.",
      },
      {
        title: "Be among the first to stand with us.",
        text: "Help shape the first sponsorship chapter. Explore a book, a level or a place at the table, with scope and delivery agreed before a programme begins.",
      },
    ],
    links: [
      ["Explore institutional opportunities", "/institutions"],
      ["The impact vision", "/impact"],
    ],
    form: "Sponsorship enquiry",
  },
};
