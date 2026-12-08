import { useId, useState } from "react";
import { TextLink } from "./UI";
import { BrandWeave } from "./BrandWeave";
const elements = [
  {
    name: "Books & levels",
    title: "Knowledge, organised to grow.",
    purpose:
      "One hundred planned books across ten learning levels, from Digital Awareness to AI Mastery and Influence.",
    relationship:
      "Each book has twenty learning chapters and ten applied chapters, designed to lead to a capstone.",
    status: "Book One in editorial · Other titles forthcoming",
    to: "/learn/books",
    action: "Explore the publishing collection",
  },
  {
    name: "Workshops & High Teas",
    title: "Read. Discuss. Put it to work.",
    purpose:
      "Chapters become workshops. Each book is intended to launch through a Digital High Tea, bringing readers into conversation.",
    relationship:
      "The planned 3,000-workshop ecosystem connects the books with guided practice, community and institutional programmes.",
    status: "Planned · Dates and facilitators unconfirmed",
    to: "/learn/workshops",
    action: "Explore workshop topics",
  },
  {
    name: "Capstones & credentials",
    title: "Make the learning visible.",
    purpose:
      "Each book’s applied chapters build a practical capstone. The Read It, Earn It framework links completed work and assessment to a micro-credential.",
    relationship:
      "The intended credentials form part of the Passport record. This website does not assess work or issue credentials.",
    status: "Framework in development · No accreditation claimed",
    to: "/learn/read-it-earn-it",
    action: "Understand Read It, Earn It",
  },
  {
    name: "The Passport",
    title: "A connected record of practice.",
    purpose:
      "The SHE.AI Global Entrepreneurship Passport is designed to hold evidence of books, workshops, capstones, gatherings and contributions.",
    relationship:
      "The record is intended to connect learning with the four entrepreneurial houses and prospective institutional participation.",
    status: "In development · No live records or verification",
    to: "/passport",
    action: "Explore the Passport",
  },
  {
    name: "The four houses",
    title: "Connect capability with enterprise.",
    purpose:
      "SHE.AI Ventures, SHE.AI Capital, SHE.AI Markets and SHE.AI Commons connect the vision to enterprise, finance, markets and contribution.",
    relationship:
      "The ambition includes incubation, prospective institutional recognition and community investment. Funding, market access and recognition are not guaranteed.",
    status: "Development vision · Partnership conversations invited",
    to: "/community/ventures",
    action: "Explore the enterprise vision",
  },
  {
    name: "Community & institutions",
    title: "Knowledge returns to the community.",
    purpose:
      "Reading circles, mentoring and hosted High Teas are ways women could contribute through SHE.AI Commons.",
    relationship:
      "Schools, employers, governments and development organisations are invited to explore programmes and partnerships. No existing partners are implied.",
    status: "Participation enquiries invited",
    to: "/partnerships",
    action: "Explore institutional participation",
  },
];
export function Ecosystem({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState(0);
  const id = useId(),
    item = elements[selected];
  return (
    <section
      className={`ecosystem section ${compact ? "compact" : ""}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE CONNECTED SHE.AI ECOSYSTEM</p>
            <h2 id={`${id}-title`}>
              How the Academy <em>connects.</em>
            </h2>
          </div>
          <p>
            Books provide the knowledge. Practice builds the evidence. Community
            gives it a wider purpose.
          </p>
        </div>
        <div className="ecosystem-layout">
          <div className="ecosystem-map">
            <div className="ecosystem-centre" aria-hidden="true">
              <BrandWeave />
              <span>LEARN · BUILD · CONTRIBUTE</span>
            </div>
            <ol
              className="ecosystem-steps"
              aria-label="Explore the academy ecosystem"
            >
              {elements.map((x, i) => (
                <li key={x.name}>
                  <button
                    id={`${id}-node-${i}`}
                    aria-pressed={selected === i}
                    aria-controls={`${id}-detail`}
                    onClick={() => setSelected(i)}
                  >
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {x.name}
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div
            className="ecosystem-detail"
            id={`${id}-detail`}
            aria-live="polite"
            aria-atomic="true"
          >
            <p className="eyebrow">{item.name}</p>
            <h3>{item.title}</h3>
            <p>{item.purpose}</p>
            {!compact && <p>{item.relationship}</p>}
            <p className="ecosystem-status">{item.status}</p>
            <TextLink to={item.to}>{item.action}</TextLink>
          </div>
        </div>
        <p className="caption">
          An explanation of the original SHE.AI framework. Product development
          and institutional recognition remain subject to future launches and
          agreements.
        </p>
      </div>
    </section>
  );
}
