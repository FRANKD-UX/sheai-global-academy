import { BookCollections, FeaturedBook } from "../components/BookCollections";
import { curriculumStyle } from "../data/curriculum";
import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Bookmark, Check } from "lucide-react";
import {
  books,
  levels,
  workshops,
  slugify,
  bookPath,
  levelPath,
  cover,
  themes,
} from "../data/content";
import {
  TextLink,
  BookCard,
  Breadcrumb,
  ButtonLink,
  Empty,
  PageIntro,
} from "../components/UI";
import { InterestForm } from "../components/Forms";
import { useSaved } from "../hooks/useSaved";
import NotFound from "./NotFound";
import { LearningPreview } from "../components/LearningPreview";
export default function Catalogue({
  kind,
}: {
  kind: "books" | "pathways" | "workshops";
}) {
  const [params] = useSearchParams();
  const [query, setQuery] = useState(""),
    [level, setLevel] = useState(params.get("level") || ""),
    [category, setCategory] = useState(""),
    [status, setStatus] = useState(""),
    [onlySaved, setOnlySaved] = useState(false);
  const { saved, toggle } = useSaved(`sheai:${kind}`);
  const reset = () => {
    setQuery("");
    setLevel("");
    setCategory("");
    setStatus("");
    setOnlySaved(false);
  };
  const title =
    kind === "books"
      ? "The Hundred Books."
      : kind === "pathways"
        ? "Find your AI learning pathway."
        : "Apply your learning through workshops.";
  const description =
    kind === "books"
      ? "An ambitious publishing collection by Pretty Segwai Themba. Explore the verified titles, chapter outlines and ten-level curriculum. Book One is in editorial; all other titles are forthcoming."
      : kind === "pathways"
        ? "Ten connected levels, from Digital Awareness to AI Mastery and Influence. Explore the curriculum at your own starting point."
        : "A planned ecosystem of 3,000 chapter-based workshops. Discover Book One’s thirty workshop topics; schedules and facilitators will be announced.";
  const data =
    kind === "books"
      ? books.map((b) => ({
          id: String(b.n),
          title: b.t,
          desc: b.s,
          level: b.l,
          status: b.st,
          category: b.p,
          book: b,
        }))
      : kind === "pathways"
        ? levels.map((l) => ({
            id: String(l.n),
            title: l.t,
            desc: l.sub,
            level: l.n,
            status: "Planned",
            category:
              l.n <= 3
                ? "Foundations"
                : l.n <= 6
                  ? "Professional growth"
                  : "Enterprise and influence",
            levelData: l,
          }))
        : workshops.map((w) => ({
            id: w.id,
            title: w.title,
            desc: w.description,
            level: w.level,
            status: w.status,
            category: w.category,
            workshop: w,
          }));
  const filtered = data.filter(
    (x) =>
      `${x.title} ${x.desc}`.toLowerCase().includes(query.toLowerCase()) &&
      (!level || x.level === Number(level)) &&
      (!status || x.status === status) &&
      (!category || x.category === category) &&
      (!onlySaved || saved.includes(x.id)),
  );
  return (
    <>
      <PageIntro
        eyebrow={
          kind === "books"
            ? "THE SHE.AI PUBLISHING COLLECTION"
            : kind === "pathways"
              ? "FIND YOUR DIRECTION"
              : "SHE.AI ACADEMY · WORKSHOPS"
        }
        title={title}
        description={description}
        dark={kind === "books"}
      >
        {kind === "books" ? (
          <div className="catalogue-intro-publishing">
            <a className="button secondary" href="#catalogue">
              Search all 100 books
            </a>
            <div className="catalogue-intro-books">
              {books.slice(0, 3).map((b) => (
                <img
                  key={b.n}
                  src={cover(b)}
                  alt={b.t}
                  width="200"
                  height="300"
                />
              ))}
            </div>
          </div>
        ) : kind === "workshops" ? (
          <div className="button-row">
            <ButtonLink to="/institutions/corporate">
              Bring it to your organisation
            </ButtonLink>
            <ButtonLink secondary to="/contact?interest=Open%20workshop">
              Enquire about open workshops
            </ButtonLink>
          </div>
        ) : (
          <TextLink to="/learn/future-map">
            Find a level with your Future Map
          </TextLink>
        )}
      </PageIntro>
      {kind === "books" && (
        <>
          <BookCollections value={level} onSelect={setLevel} />
          <FeaturedBook />
        </>
      )}
      <section id="catalogue" className="wrap section catalogue">
        <div className="filters">
          <div className="search-field">
            <label htmlFor="catalogue-search">Search {kind}</label>
            <input
              id="catalogue-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search by ${kind === "books" ? "title or subject" : "topic or objective"}…`}
            />
          </div>
          <div>
            <label htmlFor="level-filter">Learning level</label>
            <select
              id="level-filter"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option value="">All levels</option>
              {levels.map((l) => (
                <option key={l.n} value={l.n}>
                  {l.n}. {l.t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="status-filter">Availability</label>
            <select
              id="status-filter"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All statuses</option>
              {[...new Set(data.map((x) => x.status))].map((s) => (
                <option key={s}>{s}</option>
              ))}
              <option value="Available now">Available now</option>
            </select>
          </div>
          {kind !== "books" && (
            <div>
              <label htmlFor="category-filter">
                {kind === "pathways" ? "Learning objective" : "Category"}
              </label>
              <select
                id="category-filter"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">
                  All {kind === "pathways" ? "objectives" : "categories"}
                </option>
                {[...new Set(data.map((x) => x.category))].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          )}
        </div>
        <div className="results-bar">
          <span role="status">
            {filtered.length} {kind} to explore
          </span>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={onlySaved}
              onChange={(e) => setOnlySaved(e.target.checked)}
            />
            Saved interests ({saved.length})
          </label>
          <button className="text-link" onClick={reset}>
            Reset filters
          </button>
        </div>
        {!filtered.length ? (
          <Empty reset={reset} />
        ) : kind === "books" ? (
          <div className="books-grid">
            {filtered.map((x) => (
              <BookCard
                key={x.id}
                book={books[Number(x.id) - 1]}
                saved={saved.includes(x.id)}
                toggle={toggle}
              />
            ))}
          </div>
        ) : (
          <div
            className={kind === "pathways" ? "pathway-list" : "workshop-list"}
          >
            {filtered.map((x) => (
              <article key={x.id} style={curriculumStyle(x.level)}>
                <span className="row-number">
                  {kind === "pathways"
                    ? String(x.level).padStart(2, "0")
                    : String(
                        workshops.find((w) => w.id === x.id)!.chapter,
                      ).padStart(2, "0")}
                </span>
                <div>
                  <p className="eyebrow">
                    LEVEL {x.level} ·{" "}
                    {kind === "workshops" ? x.category : "10 PLANNED BOOKS"}
                  </p>
                  <h2>
                    <Link
                      to={
                        kind === "pathways"
                          ? levelPath(levels[x.level - 1])
                          : `/learn/workshops/${x.id}`
                      }
                    >
                      {x.title}
                    </Link>
                  </h2>
                  <p>{x.desc}</p>
                </div>
                <span className="availability">{x.status}</span>
                <button
                  className="icon-button"
                  aria-label={`${saved.includes(x.id) ? "Unsave" : "Save"} ${x.title}`}
                  aria-pressed={saved.includes(x.id)}
                  onClick={() => toggle(x.id)}
                >
                  {saved.includes(x.id) ? (
                    <Check size={20} />
                  ) : (
                    <Bookmark size={20} />
                  )}
                </button>
                <Link
                  className="catalogue-explore"
                  aria-label={`Explore ${x.title}`}
                  to={
                    kind === "pathways"
                      ? levelPath(levels[x.level - 1])
                      : `/learn/workshops/${x.id}`
                  }
                >
                  Explore
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
export function BookDetail() {
  const { slug } = useParams();
  const b = books.find((x) => slugify(x.t) === slug);
  const { saved, toggle } = useSaved("sheai:books");
  if (!b) return <NotFound />;
  const l = levels[b.l - 1];
  return (
    <>
      <Breadcrumb
        items={[
          { label: "The Hundred Books", to: "/learn/books" },
          { label: b.t },
        ]}
      />
      <section
        className="book-detail wrap section"
        style={curriculumStyle(b.l)}
      >
        <div className="detail-cover curriculum-cover-stage">
          <img
            src={cover(b)}
            alt={`Cover of ${b.t}`}
            width="200"
            height="300"
          />
          <span className="caption">
            COVER ARTWORK FROM THE ORIGINAL SHE.AI COLLECTION
          </span>
        </div>
        <div>
          <p className="eyebrow">
            BOOK {b.w.toUpperCase()} · LEVEL {l.w.toUpperCase()}
          </p>
          <h1>{b.t}</h1>
          <p className="book-subtitle">{b.s}</p>
          <p>By Pretty Segwai Themba</p>
          <span className="status-line">
            {b.st} · Release date to be announced
          </span>
          <p>
            {b.n === 1
              ? "The opening book asks where women stand in the age of intelligence. It begins from existing knowledge and moves through recognition, understanding, judgement, participation, position and responsibility."
              : `Part of the ${l.t} level, this forthcoming title explores “${b.s}”. Its verified chapter outline offers a preview of the questions the book will address.`}
          </p>
          <div className="button-row">
            <a className="button" href="#release-interest">
              Explore release interest
            </a>
            <button
              className="button secondary"
              aria-pressed={saved.includes(String(b.n))}
              onClick={() => toggle(String(b.n))}
            >
              {saved.includes(String(b.n))
                ? "Saved to your collection"
                : "Save this book"}
              <Bookmark size={17} />
            </button>
          </div>
          <TextLink to={levelPath(l)}>Explore {l.t}</TextLink>
        </div>
      </section>
      <section className="chapter-section section">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">INSIDE THE BOOK</p>
            <h2>
              Explore the
              <br />
              <em>chapter questions.</em>
            </h2>
            <p>
              Explore these twenty chapter outlines. The collection’s
              thirty-chapter format also includes ten applied chapters that
              build a capstone.
            </p>
            <TextLink to="/learn/read-it-earn-it">
              How reading becomes practice
            </TextLink>
          </div>
          <div className="chapter-list">
            {b.ch.map(([title, q], i) => (
              <details key={title}>
                <summary>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {title}
                  <span>+</span>
                </summary>
                <p>{q}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <LearningPreview
        content={{
          eyebrow: `BOOK ${b.w.toUpperCase()} · LEARNING PREVIEW`,
          title:
            b.n === 1
              ? "A verified outline, ready to explore."
              : "A preview awaiting authorised content.",
          introduction:
            b.n === 1
              ? "The public chapter questions show the learning direction without reproducing or inventing manuscript text."
              : "This verified title and chapter outline establish the intended direction. No authorised manuscript extract or lesson is available.",
          objectives: b.ch.slice(0, 3).map(([title]) => title),
          reflection: b.n === 1 ? b.ch[0]?.[1] : undefined,
          availability: b.n === 1 ? "outline" : "unavailable",
        }}
      />
      <section id="release-interest" className="wrap section two-col">
        <div>
          <p className="eyebrow">FOLLOW THE COLLECTION</p>
          <h2>
            Explore
            <br />
            <em>release information.</em>
          </h2>
          <p>
            No purchase, publication date or live reservation is available
            through this preview.
          </p>
        </div>
        <InterestForm kind={`Book ${b.w} release interest`} />
      </section>
      <section className="wrap section">
        <div className="section-heading">
          <h2>Continue exploring.</h2>
          <TextLink to="/learn/books">The complete collection</TextLink>
        </div>
        <div className="books-grid related-books">
          {books
            .filter((x) => x.l === b.l && x.n !== b.n)
            .slice(0, 4)
            .map((x) => (
              <BookCard key={x.n} book={x} />
            ))}
        </div>
      </section>
    </>
  );
}
export function PathwayDetail() {
  const { slug } = useParams();
  const l = levels.find((x) => slugify(x.t) === slug);
  const { saved, toggle } = useSaved("sheai:pathways");
  if (!l) return <NotFound />;
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Learning pathways", to: "/learn/pathways" },
          { label: l.t },
        ]}
      />
      <PageIntro
        eyebrow={`LEVEL ${l.w.toUpperCase()} · CURRICULUM PREVIEW`}
        title={l.t}
        description={l.arc}
      >
        <button
          className="button"
          aria-pressed={saved.includes(String(l.n))}
          onClick={() => toggle(String(l.n))}
        >
          {saved.includes(String(l.n))
            ? "Learning interest saved"
            : "Save this learning interest"}
          <Bookmark size={17} />
        </button>
      </PageIntro>
      <section
        className="wrap section two-col pathway-summary"
        style={curriculumStyle(l.n)}
      >
        <div>
          <p className="eyebrow">YOUR DIRECTION</p>
          <h2>{l.sub}.</h2>
        </div>
        <div>
          <p className="lead">{l.arc}.</p>
          <p>
            This level brings together ten planned books, each with a related
            workshop programme. Explore the actual chapter questions to discover
            how the learning could meet your ambitions.
          </p>
          <p className="form-notice">
            In development. No live course enrolment or credential issuance.
            Book One is in editorial; the remaining titles are forthcoming.
          </p>
          <h3>Questions and objectives to explore</h3>
          <ul className="plain-list">
            {books
              .filter((b) => b.l === l.n)
              .slice(0, 3)
              .map((b) => (
                <li key={b.n}>{b.ch[0][1]}</li>
              ))}
          </ul>
          <TextLink to="/learn/future-map">
            Reflect with your Future Map
          </TextLink>
        </div>
      </section>
      <section className="wrap section">
        <h2>The books of Level {l.w}.</h2>
        <div className="books-grid">
          {books
            .filter((b) => b.l === l.n)
            .map((b) => (
              <BookCard key={b.n} book={b} />
            ))}
        </div>
      </section>
      <section className="dark section">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">FROM READING TO APPLICATION</p>
            <h2>
              Learn it.
              <br />
              <em>Make it yours.</em>
            </h2>
          </div>
          <div>
            <h3>Related workshop programmes</h3>
            {books
              .filter((b) => b.l === l.n)
              .map((b) => (
                <p key={b.n}>
                  <Link to={bookPath(b)}>{b.p} </Link>
                </p>
              ))}
            <p className="caption">
              Planned programme names from the original curriculum. Dates and
              delivery are not confirmed.
            </p>
            <ButtonLink to={`/learn/workshops?level=${l.n}`}>
              Explore workshop availability
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
export function WorkshopDetail() {
  const { slug } = useParams();
  const w = workshops.find((x) => x.id === slug);
  if (!w) return <NotFound />;
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Workshops", to: "/learn/workshops" },
          { label: w.title },
        ]}
      />
      <PageIntro
        eyebrow={`BOOK ONE · CHAPTER ${w.chapter} · ${w.category.toUpperCase()}`}
        title={w.title}
        description={w.description}
        dark
      >
        <span className="status-line">
          Planned workshop · Dates and facilitators unconfirmed
        </span>
      </PageIntro>
      <section className="wrap section two-col">
        <div>
          <p className="eyebrow">A QUESTION BECOMES A CONVERSATION</p>
          <h2>
            A chapter-based
            <br />
            <em>practical workshop.</em>
          </h2>
          <p>
            Each chapter of The Future Belongs to Her is designed to become a
            workshop. This topic belongs to the {w.category.toLowerCase()}{" "}
            movement of Book One.
          </p>
          <p>
            The wider ecosystem anticipates open workshops, online cohorts,
            campus series, executive briefings and in-house programmes. The
            format for this topic has not yet been announced.
          </p>
          <TextLink to={bookPath(books[0])}>
            Read about the source book
          </TextLink>
          <TextLink to={levelPath(levels[0])}>
            Explore Digital Awareness
          </TextLink>
          <div className="theme-index">
            {themes.map((t) => (
              <span className={t === w.category ? "active" : ""} key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <InterestForm kind={`Workshop interest: ${w.title}`} />
      </section>
    </>
  );
}
