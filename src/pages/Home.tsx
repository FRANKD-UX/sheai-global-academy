import { Ecosystem } from "../components/Ecosystem";
import { PassportArtwork } from "../components/PassportArtwork";
import { curriculumStyle } from "../data/curriculum";
import { asset } from "../lib/assets";
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  audience,
  books,
  bookPath,
  levels,
  levelPath,
  cover,
} from "../data/content";
import { TextLink, ButtonLink, Closing, Reveal } from "../components/UI";
import { availability } from "../data/availability";
export function JourneyFinder() {
  const [selected, setSelected] = useState(0);
  return (
    <section className="journey-section wrap section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">A PLACE FOR EVERY STARTING POINT</p>
          <h2>
            Find your <em>learning pathway.</em>
          </h2>
        </div>
        <p>
          Your experience matters. Find a direction that meets your ambitions.
        </p>
      </div>
      <div className="journey-grid">
        <div
          className="journey-options"
          role="tablist"
          aria-label="Your starting point"
        >
          {audience.map(([label], i) => (
            <button
              key={label}
              role="tab"
              id={`audience-tab-${i}`}
              aria-controls="audience-panel"
              aria-selected={selected === i}
              tabIndex={selected === i ? 0 : -1}
              onKeyDown={(e) => {
                if (
                  [
                    "ArrowDown",
                    "ArrowRight",
                    "ArrowUp",
                    "ArrowLeft",
                    "Home",
                    "End",
                  ].includes(e.key)
                ) {
                  e.preventDefault();
                  const next =
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? audience.length - 1
                        : (selected +
                            (["ArrowDown", "ArrowRight"].includes(e.key)
                              ? 1
                              : audience.length - 1)) %
                          audience.length;
                  setSelected(next);
                  document.getElementById(`audience-tab-${next}`)?.focus();
                }
              }}
              className={selected === i ? "active" : ""}
              onClick={() => setSelected(i)}
            >
              <span className="index">0{i + 1}</span>
              {label}
            </button>
          ))}
        </div>
        <div
          className="journey-panel"
          id="audience-panel"
          role="tabpanel"
          aria-labelledby={`audience-tab-${selected}`}
        >
          <img
            src={asset("/images/community.webp")}
            alt="Conceptual editorial scene of African women learning together"
            loading="lazy"
            width="720"
            height="480"
          />
          <div>
            <span className="eyebrow">YOUR NEXT CHAPTER</span>
            <h3>{audience[selected][1]}</h3>
            <TextLink to={audience[selected][2]}>
              Explore this direction
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Curriculum() {
  const [active, setActive] = useState(0);
  const l = levels[active];
  return (
    <section className="curriculum section">
      <div className="wrap curriculum-grid">
        <div>
          <p className="eyebrow">THE LEARNING JOURNEY</p>
          <h2>
            Ten levels.
            <br />
            <em>Build your AI knowledge.</em>
          </h2>
          <p>
            Explore the progression from Digital Awareness to AI Mastery and
            Influence, with ten planned books at each level.
          </p>
          <TextLink to="/learn/pathways">
            Explore all learning pathways
          </TextLink>
          <p className="caption">
            Curriculum in development. Books and workshops open progressively.
          </p>
        </div>
        <div>
          <div className="level-tabs" aria-label="Curriculum levels">
            {levels.map((x, i) => (
              <button
                key={x.n}
                style={curriculumStyle(x.n)}
                aria-label={`Level ${String(x.n).padStart(2, "0")}: ${x.t}`}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className={active === i ? "active" : ""}
              >
                {String(x.n).padStart(2, "0")}
              </button>
            ))}
          </div>
          <div className="level-feature" style={curriculumStyle(l.n)}>
            <p className="eyebrow">
              LEVEL {l.w.toUpperCase()} · PLANNED PATHWAY
            </p>
            <h3>{l.t}</h3>
            <p className="level-arc">{l.arc}</p>
            <p>
              {l.sub}. Explore ten planned books and their associated workshop
              programmes.
            </p>
            <div className="level-related">
              {books
                .filter((b) => b.l === l.n)
                .slice(0, 3)
                .map((b) => (
                  <Link key={b.n} to={bookPath(b)}>
                    <span>BOOK {String(b.n).padStart(2, "0")}</span>
                    {b.t}
                  </Link>
                ))}
            </div>
            <TextLink to={levelPath(l)}>Discover Level {l.w}</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
export function PassportVisual() {
  return (
    <div className="homepage-passport-art">
      <PassportArtwork level={10} stacked />
    </div>
  );
}
export function MembershipPreview() {
  return (
    <section className="section membership-preview wrap">
      <div className="section-heading">
        <div>
          <p className="eyebrow">BELONG TO SOMETHING BIGGER</p>
          <h2>
            Your ambition.
            <br />
            <em>Our shared future.</em>
          </h2>
        </div>
        <p>
          A membership vision connecting books, conversations, learning and the
          ventures women build.
        </p>
      </div>
      <div className="membership-row">
        <div>
          <span className="eyebrow">THE EVERYDAY COMMITMENT</span>
          <h3>SHE.AI Member</h3>
        </div>
        <p>
          Every new book first. A seat at the table.
          <br />A network to build with.
        </p>
        <div className="price">
          $30<small>USD / month</small>
        </div>
        <ButtonLink to="/join?plan=member">Explore membership</ButtonLink>
      </div>
      <div className="membership-row">
        <div>
          <span className="eyebrow">PART OF THE BEGINNING</span>
          <h3>Founding Member</h3>
        </div>
        <p>
          All member benefits, with recognition
          <br />
          in the Academy’s first chapter.
        </p>
        <div className="price">
          $370<small>USD / year</small>
        </div>
        <TextLink to="/membership/founding">
          Explore founding membership
        </TextLink>
      </div>
      <p className="caption">
        Published membership prices. Benefits open with programme launches. Live
        enrolment is not yet connected.
      </p>
      <TextLink to="/membership">
        Compare membership and planned benefits
      </TextLink>
    </section>
  );
}
export default function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={asset("/images/hero.webp")}
          srcSet={`${asset("/images/hero-780.webp")} 780w, ${asset("/images/hero-1080.webp")} 1080w, ${asset("/images/hero.webp")} 1536w`}
          sizes="100vw"
          alt="Conceptual portrait of an African woman looking confidently towards the future"
          width="1536"
          height="1024"
          fetchPriority="high"
        />
        <div className="hero-content">
          <p className="eyebrow">ROOTED IN AFRICA. OPEN TO THE WORLD.</p>
          <h1>
            The future
            <br />
            belongs <br />
            to <em>her.</em>
          </h1>
          <p>
            An African-born AI education and leadership academy for women and
            girls. Explore ten learning levels, practical knowledge and a global
            community.
          </p>
          <ButtonLink to="/learn/pathways">
            Explore your learning journey
          </ButtonLink>
          <TextLink to="/about">Discover SHE.AI</TextLink>
        </div>
        <div className="hero-bottom">
          <span>INTELLIGENCE. BELONGING. POSSIBILITY.</span>
          <a href="#a-new-era">A new era begins below</a>
        </div>
        <span className="hero-image-credit">CONCEPTUAL CAMPAIGN IMAGERY</span>
      </section>
      <section id="a-new-era" className="intro-section wrap section">
        <Reveal>
          <p className="eyebrow">DUMELA · SHE.AI GLOBAL WOMEN’S AI ACADEMY</p>
          <div className="institution-statement">
            <h2>
              She already has
              <br />
              the intelligence.
              <br />
              <em>Now, the opportunity.</em>
            </h2>
            <div>
              <p className="lead">
                A new era of intelligence needs more than new technology. It
                needs her.
              </p>
              <p>
                Her knowledge. Her judgement. Her lived experience. SHE.AI
                begins from what women already know, creating pathways to
                participate in—and help shape—the systems changing our world.
              </p>
              <TextLink to="/about/institute">
                Meet the institution behind the vision
              </TextLink>
            </div>
          </div>
        </Reveal>
        <div className="vision-numbers">
          <div>
            <strong>10</strong>
            <span>learning levels</span>
          </div>
          <div>
            <strong>100</strong>
            <span>planned books</span>
          </div>
          <div>
            <strong>3,000</strong>
            <span>planned workshops</span>
          </div>
          <p>
            One connected vision.
            <br />
            Learning, practice and contribution.
            <br />
            <Link to="/passport">Discover the Passport </Link>
          </p>
        </div>
      </section>
      <section className="home-launch">
        <div className="wrap home-launch-grid">
          <div>
            <p className="eyebrow">WHAT IS HERE · WHAT COMES NEXT</p>
            <h2>
              Explore today.
              <br />
              <em>See what is taking shape.</em>
            </h2>
          </div>
          <div>
            <p>
              {availability.discovery.description} Book One is in editorial; the
              Passport and workshop ecosystem remain in development.
            </p>
            <TextLink to="/launch">View the launch overview</TextLink>
          </div>
        </div>
      </section>
      <section className="publishing dark section">
        <div className="wrap publishing-grid">
          <div>
            <p className="eyebrow">THE HUNDRED BOOKS</p>
            <h2>
              A library for
              <br />
              the lives we <br />
              <em>will lead.</em>
            </h2>
            <p>
              One hundred planned books. Ten connected levels. An intellectual
              collection for women shaping the age of intelligence.
            </p>
            <TextLink light to="/learn/books">
              Enter the collection
            </TextLink>
          </div>
          <div className="book-display">
            <img
              className="back-book"
              src={cover(books[1])}
              alt="Digital Confidence, forthcoming book cover"
              loading="lazy"
              width="200"
              height="300"
            />
            <Link to={bookPath(books[0])}>
              <img
                className="front-book"
                src={cover(books[0])}
                alt="The Future Belongs to Her book cover"
                loading="lazy"
                width="200"
                height="300"
              />
            </Link>
          </div>
          <div className="publishing-caption">
            <span>THE FIRST CHAPTER</span>
            <h3>The Future Belongs to Her</h3>
            <p>Why Women Must Shape the Age of Intelligence</p>
            <p>By Pretty Segwai Themba · Level One</p>
            <span className="status-line">
              In editorial · Release date to be announced
            </span>
            <TextLink light to={bookPath(books[0])}>
              Discover Book One
            </TextLink>
          </div>
        </div>
      </section>
      <JourneyFinder />
      <Curriculum />
      <Ecosystem compact />
      <section className="pillars section wrap">
        <p className="eyebrow">KNOWLEDGE THAT MOVES WITH YOU</p>
        <h2 className="pillar-title">
          Learn. <em>Lead.</em> Build.
        </h2>
        <div className="pillars-layout">
          <div className="pillar-editorial-note">
            <p className="eyebrow">THE ACADEMY’S PURPOSE</p>
            <p className="pillar-statement">
              Knowledge.
              <br />
              Judgement.
              <br />
              <em>Practical capability.</em>
            </p>
            <p>
              The Academy connects learning with professional decisions,
              enterprise and contribution.
            </p>
            <TextLink to="/about/institute">
              Explore the educational framework
            </TextLink>
          </div>
          <div>
            {[
              [
                "01",
                "Learn",
                "Develop knowledge and practical confidence, beginning with the intelligence you already hold.",
                "/learn",
              ],
              [
                "02",
                "Lead",
                "Bring informed judgement and responsibility to the decisions that shape your world.",
                "/learn/pathways/ai-leadership",
              ],
              [
                "03",
                "Build",
                "Connect learning to the businesses, innovations and futures you want to create.",
                "/community/ventures",
              ],
            ].map(([n, t, d, to]) => (
              <Link key={t} to={to}>
                <span>{n}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="passport-section section">
        <div className="wrap two-col">
          <PassportVisual />
          <div>
            <p className="eyebrow">THE ENTREPRENEURSHIP PASSPORT</p>
            <h2>
              Her learning.
              <br />
              Her achievements.
              <br />
              <em>One record.</em>
            </h2>
            <p>
              A vision for a record that travels with her: what she has learned,
              what she has built and what she has given back.
            </p>
            <p className="caption">
              In development. Credential standards, the card and the app are
              planned. No external accreditation is claimed.
            </p>
            <TextLink to="/passport">Explore the Passport vision</TextLink>
          </div>
        </div>
      </section>
      <section className="girls-section dark">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">SHE.AI GIRLS</p>
            <h2>
              She is not just
              <br />
              the next generation.
              <br />
              <em>She is the future.</em>
            </h2>
            <p>
              A thoughtful introduction to technology, knowledge and
              possibility—with the women she trusts beside her.
            </p>
            <div className="button-row">
              <ButtonLink to="/community/girls">
                Discover SHE.AI Girls
              </ButtonLink>
              <TextLink light to="/institutions/education">
                For schools and educators
              </TextLink>
            </div>
          </div>
          <div className="girls-art" aria-hidden="true">
            <span>SEE.</span>
            <span>QUESTION.</span>
            <span>SHAPE.</span>
            <small>HER CURIOSITY CHANGES EVERYTHING.</small>
          </div>
        </div>
      </section>
      <section className="section wrap founder-preview">
        <img
          src={asset("/images/book-one-original.jpg")}
          alt="The Future Belongs to Her, written by Pretty Segwai Themba"
          loading="lazy"
          width="640"
          height="960"
        />
        <div>
          <p className="eyebrow">A VISION, ROOTED IN BOTSWANA</p>
          <h2>
            From what
            <br />
            women know.
            <br />
            <em>To what we build.</em>
          </h2>
          <h3 className="founder-name">Pretty Segwai Themba</h3>
          <p>
            The architect of SHE.AI and its hundred-book curriculum. Writing
            from Sikwane, Botswana, she brings an international perspective to a
            deeply grounded question: where is the woman?
          </p>
          <TextLink to="/about/founder">
            Meet the woman behind the vision
          </TextLink>
        </div>
      </section>
      <section className="events-preview section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">IDEAS COME ALIVE TOGETHER</p>
              <h2>
                There is a seat
                <br />
                <em>at this table.</em>
              </h2>
            </div>
            <TextLink to="/events">Explore our gatherings</TextLink>
          </div>
          <div className="event-editorial">
            <Link to="/events/high-tea" className="tea-feature">
              <span className="eyebrow">THE SHE.AI DIGITAL HIGH TEA</span>
              <div className="tea-art" aria-hidden="true">
                <span>SHE.AI</span>
                <span>
                  Every book
                  <br />
                  opens at
                  <br />
                  <em>a table.</em>
                </span>
                <span>THE DIGITAL HIGH TEA</span>
              </div>
              <h3>
                Good conversation.
                <br />
                Extraordinary possibility.
              </h3>
              <p>
                Book One launch · In the room and online
                <br />
                Date to be announced
              </p>
              <span className="text-link">Discover the High Tea</span>
            </Link>
            <Link to="/events/conference" className="conference-feature">
              <span className="eyebrow">THE GLOBAL CONFERENCE</span>
              <div className="conference-number" aria-hidden="true">
                100
                <span>
                  WOMEN.
                  <br />
                  ONE ROOM.
                  <br />A SHARED FUTURE.
                </span>
              </div>
              <h3>The Future Belongs to Her</h3>
              <p>
                A planned gathering across ten sectors.
                <br />
                Date and venue to be announced.
              </p>
              <span className="text-link">Explore the conference</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="institutions-band dark section">
        <div className="wrap">
          <p className="eyebrow">FOR INSTITUTIONS WITH AMBITION</p>
          <h2>
            Change is stronger
            <br />
            <em>when we build it together.</em>
          </h2>
          <div>
            <p>
              Bring women’s intelligence into your organisation’s future.
              Explore workforce development, educational programmes and
              partnerships grounded in real lives.
            </p>
            <ButtonLink to="/institutions">Partner with SHE.AI</ButtonLink>
          </div>
          <p className="institution-types">
            CORPORATIONS &nbsp; / &nbsp; UNIVERSITIES &nbsp; / &nbsp; SCHOOLS
            &nbsp; / &nbsp; PUBLIC INSTITUTIONS &nbsp; / &nbsp; DEVELOPMENT
            ORGANISATIONS
          </p>
        </div>
      </section>
      <MembershipPreview />
      <section className="voices-preview section wrap">
        <div>
          <p className="eyebrow">HER VOICES</p>
          <h2>
            Every woman
            <br />
            holds a world
            <br />
            <em>of intelligence.</em>
          </h2>
          <p>
            Women’s lives and practice belong beside the argument. Discover the
            six editorial themes behind the book’s Featuring section, and how
            voices will be gathered—with consent.
          </p>
          <TextLink to="/community/her-voices">Discover Her Voices</TextLink>
        </div>
        <div className="voices-type">
          <span>“</span>
          <p>
            Where is
            <br />
            <em>the woman?</em>
          </p>
          <small>THE QUESTION THAT BEGINS BOOK ONE</small>
        </div>
      </section>
      <Closing />
    </>
  );
}
