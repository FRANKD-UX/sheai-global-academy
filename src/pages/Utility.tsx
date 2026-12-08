import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import {
  books,
  bookPath,
  levels,
  levelPath,
  workshops,
  faq,
  navigation,
} from "../data/content";
import { TextLink, FAQ, PageIntro } from "../components/UI";
import { InterestForm } from "../components/Forms";
import {
  contact,
  enquiryTopicFor,
  enquiryMessages,
  whatsappUrl,
} from "../data/contact";
export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const all = [
    ...books.map((b) => ({
      title: b.t,
      desc: b.s,
      type: "Book",
      to: bookPath(b),
    })),
    ...levels.map((l) => ({
      title: l.t,
      desc: l.arc,
      type: "Pathway",
      to: levelPath(l),
    })),
    ...workshops.map((w) => ({
      title: w.title,
      desc: w.description,
      type: "Workshop",
      to: `/learn/workshops/${w.id}`,
    })),
    ...navigation.flatMap((n) =>
      n.links.map(([title, to]) => ({
        title,
        desc: `Explore ${n.label.toLowerCase()} at SHE.AI`,
        type: n.label,
        to,
      })),
    ),
    {
      title: "Kitso",
      desc: "Kitso means knowledge in Setswana. Find your way through the Academy with local search and a rules-based Future Map. No live AI service is connected.",
      type: "Academy guide",
      to: "/learn/future-map",
    },
  ];
  const results = query.trim()
    ? all.filter((x) =>
        `${x.title} ${x.desc}`.toLowerCase().includes(query.toLowerCase()),
      )
    : [];
  return (
    <>
      <PageIntro
        eyebrow="FIND YOUR WAY"
        title="A world worth exploring."
        description="Search the books, curriculum, workshops and opportunities that make up the SHE.AI vision."
      />
      <section className="wrap section search-page">
        <form onSubmit={(e) => e.preventDefault()} role="search">
          <label htmlFor="global-search">Search the Academy</label>
          <div>
            <input
              autoFocus
              type="search"
              id="global-search"
              value={query}
              onChange={(e) =>
                setParams(e.target.value ? { q: e.target.value } : {}, {
                  replace: true,
                })
              }
              placeholder="A title, a question, an ambition…"
            />
            <Search aria-hidden="true" />
          </div>
        </form>
        {query ? (
          <>
            <p className="search-count" role="status">
              {results.length} results for “{query}”
            </p>
            <div className="search-results">
              {results.map((x, i) => (
                <Link key={`${x.to}-${i}`} to={x.to}>
                  <span className="eyebrow">{x.type}</span>
                  <h2>{x.title}</h2>
                  <p>{x.desc}</p>
                </Link>
              ))}
            </div>
            {!results.length && (
              <div className="empty">
                <h3>No results yet.</h3>
                <p>
                  Try a broader word, such as intelligence, leadership, book or
                  membership.
                </p>
                <button className="text-link" onClick={() => setParams({})}>
                  Clear search
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="popular-searches">
            <h2>Follow your curiosity.</h2>
            {[
              "Digital Awareness",
              "Leadership",
              "Book",
              "Passport",
              "Membership",
              "Kitso",
            ].map((s) => (
              <button
                className="text-link"
                key={s}
                onClick={() => setParams({ q: s })}
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
export function Contact() {
  const [params, setParams] = useSearchParams();
  const interest = params.get("interest") || "General enquiry";
  const topic = enquiryTopicFor(interest);
  return (
    <>
      <PageIntro
        eyebrow="CONTACT SHE.AI"
        title="A conversation is a beginning."
        description="Your ambition, your organisation, your next question. Choose a way to connect with the SHE.AI team."
      />
      <section className="wrap section two-col">
        <div>
          <p className="eyebrow">ROOTED IN BOTSWANA. OPEN TO THE WORLD.</p>
          <h2>
            Dumela.
            <br />
            <em>Let’s talk.</em>
          </h2>
          <a
            href={whatsappUrl(topic)}
            className="contact-number"
            target="_blank"
            rel="noreferrer"
          >
            {contact.whatsappDisplay}
          </a>
          <p>
            Connect directly with the SHE.AI team on WhatsApp. Explore
            membership, a learning opportunity or a conversation for your
            organisation.
          </p>
          <p className="caption">
            Prepared message: “{enquiryMessages[topic]}” You can review it in
            your own WhatsApp application before choosing to send.
          </p>
          <a
            className="button"
            href={whatsappUrl(topic)}
            target="_blank"
            rel="noreferrer"
          >
            Continue with this enquiry
          </a>
        </div>
        <div>
          <label htmlFor="interest-type">I would like to explore</label>
          <select
            id="interest-type"
            value={interest}
            onChange={(e) =>
              setParams({ interest: e.target.value }, { replace: true })
            }
          >
            {[
              params.get("interest"),
              "General enquiry",
              "Book release",
              "Membership",
              "Workshop hosting",
              "Institutional programme",
              "Partnership or sponsorship",
              "Her Voices nomination",
              "SHE.AI Girls — adult enquiry",
              "Invite Pretty to speak",
            ]
              .filter((x, i, a): x is string => !!x && a.indexOf(x) === i)
              .map((x) => (
                <option key={x}>{x}</option>
              ))}
          </select>
          <div className="contact-form">
            <InterestForm key={interest} kind={interest} />
          </div>
        </div>
      </section>
    </>
  );
}
export function FAQPage() {
  return (
    <>
      <PageIntro
        eyebrow="YOUR QUESTIONS"
        title="Clarity for your next chapter."
        description="What is here today, what is being developed and how you can explore the Academy’s vision."
      />
      <section className="wrap section two-col">
        <div>
          <h2>
            Curiosity
            <br />
            <em>belongs here.</em>
          </h2>
          <TextLink to="/contact">Continue the conversation</TextLink>
        </div>
        <FAQ items={faq} />
      </section>
    </>
  );
}
export function SignIn() {
  return (
    <>
      <PageIntro
        eyebrow="THE FUTURE MEMBER EXPERIENCE"
        title="A space being built around you."
        description="Member sign-in is not yet available. Discover the learning collection, save non-sensitive interests on this device and explore your Future Map without an account."
      />
      <section className="wrap section two-col">
        <div className="member-preview">
          <p className="eyebrow">CONCEPT PREVIEW · NO LIVE ACCOUNT</p>
          <h2>Your next chapter.</h2>
          <div className="member-preview-row">
            <span>01</span>
            <div>
              <h3>Your learning direction</h3>
              <p>Explore a rules-based Future Map now.</p>
            </div>
            <Link to="/learn/future-map" aria-label="Explore Future Map">
              Explore
            </Link>
          </div>
          <div className="member-preview-row">
            <span>02</span>
            <div>
              <h3>A personal collection</h3>
              <p>Save books locally as interests.</p>
            </div>
            <Link to="/learn/books" aria-label="Explore books">
              Explore
            </Link>
          </div>
          <div className="member-preview-row">
            <span>03</span>
            <div>
              <h3>The Passport</h3>
              <p>A future record of learning and contribution.</p>
            </div>
            <Link to="/passport" aria-label="Explore Passport">
              Explore
            </Link>
          </div>
        </div>
        <div>
          <h2>
            Belonging begins
            <br />
            <em>with curiosity.</em>
          </h2>
          <p>
            There is no password form, live authentication or learning record in
            this version. Explore membership interest or speak to the team about
            the launch.
          </p>
          <TextLink to="/membership">Explore membership</TextLink>
          <TextLink to="/contact">Ask about member access</TextLink>
        </div>
      </section>
    </>
  );
}
const products = [
  [
    "The Future Belongs to Her T-shirt",
    "Heavy cotton in ivory, the weave printed in violet over the heart.",
    "shirt",
  ],
  ["SHE.AI Cap", "Navy cotton twill, the weave embroidered in gold.", "cap"],
  ["Passport Pen", "Navy barrel, gold clip, the weave at the crown.", "pen"],
  [
    "High Tea Mug",
    "Ivory porcelain. On the back: every book opens at a table.",
    "mug",
  ],
  [
    "SHE.AI 2027 Diary",
    "Violet linen, gold-foiled weave, the Participation Continuum inside the cover.",
    "diary",
  ],
  [
    "Book One Gift Set",
    "The book, the mug, the pen and the diary, boxed for giving.",
    "gift",
  ],
];
export function Shop() {
  const [selected, setSelected] = useState(products[0][0]);
  return (
    <>
      <PageIntro
        eyebrow="THE SHE.AI SHOP"
        title="Objects for the work. Meaning for the journey."
        description="The planned Book One Collection. Made in the Level One violet and the medley of the hundred. Pre-orders are intended to open with the launch; no products can be purchased here."
      />
      <section className="wrap section">
        <div className="shop-grid">
          {products.map(([name, desc, type], i) => (
            <article key={name}>
              <div
                className={`product-art product-${type}`}
                aria-label={`Conceptual typographic presentation for ${name}`}
              >
                <span>SHE.AI</span>
                <strong>
                  {type === "diary" ? (
                    "2027"
                  ) : type === "gift" ? (
                    <>
                      THE
                      <br />
                      COLLECTION
                    </>
                  ) : type === "mug" ? (
                    <>
                      Every book
                      <br />
                      opens at
                      <br />
                      <em>a table.</em>
                    </>
                  ) : type === "pen" ? (
                    "Write her future."
                  ) : type === "cap" ? (
                    "SHE.AI"
                  ) : (
                    <>
                      The future
                      <br />
                      belongs to <em>her.</em>
                    </>
                  )}
                </strong>
                <small>COLLECTION CONCEPT / 0{i + 1}</small>
              </div>
              <p className="eyebrow">PLANNED COLLECTION</p>
              <h3>{name}</h3>
              <p>{desc}</p>
              <button
                className="text-link"
                onClick={() => {
                  setSelected(name);
                  document
                    .getElementById("shop-interest")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explore release interest
              </button>
            </article>
          ))}
        </div>
      </section>
      <section id="shop-interest" className="section enquiry-section">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">YOUR SELECTED ITEM</p>
            <h2>{selected}</h2>
            <p>
              No price or launch date has been confirmed. This form does not
              place an order.
            </p>
            <TextLink to="/contact?interest=Group%20shop%20order">
              Ask about a group order
            </TextLink>
          </div>
          <InterestForm
            key={selected}
            kind={`Collection interest: ${selected}`}
          />
        </div>
      </section>
    </>
  );
}
export function Legal({
  kind,
}: {
  kind: "privacy" | "terms" | "accessibility";
}) {
  const title =
    kind === "privacy"
      ? "Privacy, with intention."
      : kind === "terms"
        ? "Clear expectations. Shared understanding."
        : "An experience with room for everyone.";
  return (
    <>
      <PageIntro
        eyebrow={
          kind === "accessibility"
            ? "ACCESSIBILITY STATEMENT · DRAFT"
            : "POLICY DRAFT · REQUIRES ORGANISATIONAL APPROVAL"
        }
        title={title}
        description="This statement describes the current frontend preview. It requires organisational review before the website is used for live enrolment, payments or collection of personal information."
      />
      <section className="wrap section legal-content">
        {kind === "privacy" ? (
          <>
            <h2>Information on this preview.</h2>
            <p>
              Forms validate information in your browser. They do not transmit
              personal information to SHE.AI or save it to localStorage. Story
              and Future Map responses remain in page memory and are cleared
              when the page is left or refreshed.
            </p>
            <h2>Preferences on your device.</h2>
            <p>
              Saved book and pathway identifiers may be stored in your browser’s
              localStorage. These are non-sensitive preferences. You can remove
              them by unsaving items or clearing this site’s browser data.
            </p>
            <h2>Assets and external links.</h2>
            <p>
              Images and fonts are served locally. Opening WhatsApp takes you to
              an external service governed by its own terms. The host may
              process basic request data under its own privacy policy. No
              analytics are intentionally integrated into this frontend.
            </p>
            <h2>Before live services launch.</h2>
            <p>
              The organisation must approve a data controller identity, lawful
              bases, retention periods, children’s safeguards, rights
              procedures, hosting disclosures and a privacy contact. These
              details have not been invented for this draft.
            </p>
          </>
        ) : kind === "terms" ? (
          <>
            <h2>A public preview.</h2>
            <p>
              The website presents the Academy’s verified curriculum and future
              ambitions. Books, workshops, events and membership benefits have
              different development statuses, shown on the relevant pages.
            </p>
            <h2>No transaction takes place here.</h2>
            <p>
              Selections, saved interests and validated forms do not establish a
              contract, create an account, reserve a seat, register a venture or
              activate membership. No payments or credential issuance are
              available.
            </p>
            <h2>Intellectual work.</h2>
            <p>
              Book titles, curriculum names and named frameworks are presented
              from the original SHE.AI website. Their publication and licensing
              terms require organisational approval. Editorial previews do not
              provide full manuscripts.
            </p>
            <h2>Terms still to be approved.</h2>
            <p>
              Before launch the organisation must confirm its legal identity,
              governing jurisdiction, cancellation and refund provisions,
              licensing, payment terms, dispute process and contact details.
            </p>
          </>
        ) : (
          <>
            <h2>Designed for participation.</h2>
            <p>
              The frontend targets WCAG 2.2 AA through semantic landmarks,
              keyboard navigation, visible focus indicators, labelled forms,
              reduced-motion support and responsive typography. This is not a
              formal certification.
            </p>
            <h2>Ways to navigate.</h2>
            <p>
              Use the skip link to reach the main content. Menus open using
              keyboard controls. Escape dismisses navigation and the newsletter
              dialog. The audience explorer supports arrow keys, Home and End.
            </p>
            <h2>Motion and presentation.</h2>
            <p>
              The website respects your device’s reduced-motion preference.
              Content remains usable without animation. Text and controls adapt
              to mobile screens and browser zoom.
            </p>
            <h2>Report a barrier.</h2>
            <p>
              Contact the team through the verified WhatsApp channel if you
              encounter difficulty. Include the page and the interaction that
              needs attention. Ongoing organisational accessibility review is
              required.
            </p>
          </>
        )}
        <TextLink to="/contact">Contact SHE.AI</TextLink>
      </section>
    </>
  );
}
