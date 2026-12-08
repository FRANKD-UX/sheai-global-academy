import { useState } from "react";
import { Link } from "react-router-dom";
import { books, levels, bookPath, levelPath, workshops } from "../data/content";
import { curriculumStyle } from "../data/curriculum";
import { evidence, houses, passportPartners, roadmap } from "../data/passport";
import { PassportArtwork } from "../components/PassportArtwork";
import { BrandWeave } from "../components/BrandWeave";
import { Ecosystem } from "../components/Ecosystem";
import { TextLink, ButtonLink } from "../components/UI";
import { InterestForm } from "../components/Forms";
export default function Passport() {
  const [selected, setSelected] = useState(1);
  const l = levels[selected - 1];
  return (
    <div className="passport-product">
      <section className="passport-product-hero dark">
        <div className="wrap passport-hero-grid">
          <div>
            <p className="eyebrow">SHE.AI GLOBAL ENTREPRENEURSHIP PASSPORT</p>
            <h1>
              Learning.
              <br />
              Practice.
              <br />
              <em>Evidence.</em>
            </h1>
            <p className="lead">
              A record of what a woman has learned, built and contributed.
            </p>
            <p>
              Designed to help institutions understand capability alongside
              experience. The Passport is in development; it does not currently
              issue or verify credentials.
            </p>
            <div className="button-row">
              <a className="button" href="#passport-collection">
                Explore the ten editions
              </a>
              <a className="button secondary" href="#passport-partnerships">
                Partner on the Passport
              </a>
            </div>
          </div>
          <div className="passport-hero-object">
            <PassportArtwork level={10} stacked />
            <div className="passport-product-note">
              <span>10 EDITIONS</span>
              <span>ONE CONNECTED RECORD</span>
            </div>
          </div>
        </div>
      </section>
      <section
        className="wrap section passport-collection"
        id="passport-collection"
        aria-labelledby="passport-collection-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE ORIGINAL TEN-COLOUR COLLECTION</p>
            <h2 id="passport-collection-title">
              A colour for every
              <br />
              <em>level of learning.</em>
            </h2>
          </div>
          <p>
            Explore the original curriculum names and Passport colours. Each
            edition belongs to a learning level, with ten planned books in its
            collection.
          </p>
        </div>
        <div className="passport-collection-grid">
          <div
            className="passport-levels"
            role="tablist"
            aria-label="Passport learning levels"
            aria-orientation="vertical"
          >
            {levels.map((x, i) => (
              <button
                key={x.n}
                role="tab"
                id={`passport-level-${x.n}`}
                aria-controls="passport-level-panel"
                aria-selected={selected === x.n}
                tabIndex={selected === x.n ? 0 : -1}
                style={curriculumStyle(x.n)}
                onClick={() => setSelected(x.n)}
                onKeyDown={(e) => {
                  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key))
                    return;
                  e.preventDefault();
                  const next =
                    e.key === "Home"
                      ? 1
                      : e.key === "End"
                        ? 10
                        : ((i + (e.key === "ArrowDown" ? 1 : 9)) % 10) + 1;
                  setSelected(next);
                  document.getElementById(`passport-level-${next}`)?.focus();
                }}
              >
                <span>{String(x.n).padStart(2, "0")}</span>
                <strong>{x.t}</strong>
                <small>{selected === x.n ? "Selected" : "Explore"}</small>
              </button>
            ))}
          </div>
          <div
            id="passport-level-panel"
            role="tabpanel"
            aria-labelledby={`passport-level-${selected}`}
            className="passport-edition"
            style={curriculumStyle(selected)}
          >
            <PassportArtwork level={selected} />
            <div className="edition-description" aria-live="polite">
              <span className="eyebrow">
                LEVEL {l.w.toUpperCase()} · PLANNED
              </span>
              <h3>{l.t}</h3>
              <p>
                {l.arc}. {l.sub}.
              </p>
              <TextLink to={levelPath(l)}>Explore this learning level</TextLink>
              <div className="edition-related">
                <span className="eyebrow">FROM THIS COLLECTION</span>
                {books
                  .filter((b) => b.l === selected)
                  .slice(0, 2)
                  .map((b) => (
                    <Link key={b.n} to={bookPath(b)}>
                      <span>BOOK {String(b.n).padStart(2, "0")}</span>
                      {b.t}
                    </Link>
                  ))}
                {selected === 1 ? (
                  <TextLink to="/learn/workshops?level=1">
                    Explore {workshops.length} planned Book One workshops
                  </TextLink>
                ) : (
                  <p className="caption">
                    Related workshops are part of the planned ecosystem;
                    individual topics for this level are not yet listed.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="passport-evidence section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">FIVE KINDS OF EVIDENCE</p>
              <h2>
                A record of <em>practice.</em>
              </h2>
            </div>
            <p>
              The intended framework connects completed learning, practical work
              and contribution. These are proposed evidence categories, not live
              verification services.
            </p>
          </div>
          <ol className="evidence-ledger">
            {evidence.map(([name, text], i) => (
              <li key={name}>
                <span className="ledger-index">0{i + 1}</span>
                <h3>{name}</h3>
                <p>{text}</p>
                <small>Intended Passport evidence</small>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Ecosystem />
      <section className="passport-houses dark section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE FOUR ENTREPRENEURIAL HOUSES</p>
              <h2>
                Capability, connected
                <br />
                <em>to opportunity.</em>
              </h2>
            </div>
            <p>
              A development vision linking what women learn with enterprise,
              finance, markets and the public good.
            </p>
          </div>
          <div className="houses-grid">
            {houses.map((h, i) => (
              <article key={h.name}>
                <div className="house-name">
                  <BrandWeave />
                  <span>{h.name}</span>
                  <small>0{i + 1}</small>
                </div>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
                <TextLink light to={h.to}>
                  Explore {h.name.replace("SHE.AI ", "")}
                </TextLink>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section passport-roadmap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE FIVE-STAGE DEVELOPMENT ROADMAP</p>
            <h2>
              Built <em>in stages.</em>
            </h2>
          </div>
          <p>
            The original roadmap describes a long-term ambition. No launch
            dates, financial services or recognition agreements are confirmed
            here.
          </p>
        </div>
        <ol>
          {roadmap.map(([status, title, text], i) => (
            <li key={title} aria-current={i === 0 ? "step" : undefined}>
              <span className="roadmap-number">0{i + 1}</span>
              <p className="eyebrow">{status}</p>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="passport-partners section" id="passport-partnerships">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">INSTITUTIONAL PARTICIPATION</p>
              <h2>
                Help shape what
                <br />
                <em>the record can become.</em>
              </h2>
            </div>
            <p>
              Partnership conversations are invited. These are prospective
              relationships, not a list of existing partners.
            </p>
          </div>
          <div className="passport-partner-grid">
            {passportPartners.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="two-col passport-enquiry">
            <div>
              <h3>Discuss the Passport with SHE.AI.</h3>
              <p>
                Explore product development, educational pathways or
                institutional participation with the team.
              </p>
              <ButtonLink to="/contact">Contact the Academy</ButtonLink>
              <p className="caption">
                No financial card, travel document or accredited qualification
                is offered through this concept.
              </p>
            </div>
            <InterestForm kind="Passport development and partnership interest" />
          </div>
        </div>
      </section>
    </div>
  );
}
