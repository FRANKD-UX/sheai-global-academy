import { useState } from "react";
import { books, levels, bookPath, cover, levelPath } from "../data/content";
import { curriculumStyle } from "../data/curriculum";
import { BrandWeave } from "./BrandWeave";
import { TextLink } from "./UI";
/** Conceptual collection spines accompany, and never replace, original cover artwork. */
export function BookCollections({
  value,
  onSelect,
}: {
  value: string;
  onSelect: (value: string) => void;
}) {
  const selected = Number(value) || 1,
    l = levels[selected - 1];
  return (
    <section
      className="collection-discovery wrap"
      aria-labelledby="collection-discovery-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">TEN COLLECTIONS · ONE CONNECTED CURRICULUM</p>
          <h2 id="collection-discovery-title">
            Find your <em>collection.</em>
          </h2>
        </div>
        <p>
          Select a collection to filter the books below, or search the complete
          catalogue. Each level contains ten planned titles.
        </p>
      </div>
      <div
        className="collection-shelf"
        aria-label="Book collections by curriculum level"
      >
        {levels.map((x) => (
          <button
            key={x.n}
            className="collection-spine"
            style={curriculumStyle(x.n)}
            aria-label={`Collection ${x.n}: ${x.t}`}
            aria-pressed={value === String(x.n)}
            onClick={() => onSelect(value === String(x.n) ? "" : String(x.n))}
          >
            <span className="spine-publisher">SHE.AI</span>
            <strong>{x.t}</strong>
            <BrandWeave />
            <span className="spine-number">{String(x.n).padStart(2, "0")}</span>
          </button>
        ))}
      </div>
      <p className="caption">
        CONCEPTUAL COLLECTION SPINES · ORIGINAL SHE.AI CURRICULUM COLOURS
      </p>
      <div className="collection-selected" style={curriculumStyle(selected)}>
        <div>
          <span className="eyebrow">
            {value
              ? `SELECTED COLLECTION ${String(selected).padStart(2, "0")}`
              : "EXPLORE A COLLECTION"}
          </span>
          <h3>{l.t}</h3>
        </div>
        <p>
          {l.sub}. {l.arc}.
        </p>
        <div>
          <TextLink to={levelPath(l)}>Explore the learning level</TextLink>
          <a className="text-link" href="#catalogue">
            Browse {value ? "10 collection" : "all 100"} titles
          </a>
          <button className="text-link" onClick={() => onSelect("")}>
            Show all 100 titles
          </button>
        </div>
      </div>
    </section>
  );
}
export function FeaturedBook() {
  const [expanded, setExpanded] = useState(false),
    b = books[0];
  return (
    <section
      className="featured-publication wrap"
      aria-labelledby="featured-publication-title"
    >
      <div className="featured-publication-art" style={curriculumStyle(1)}>
        <img
          src={cover(b)}
          width="400"
          height="600"
          alt={`Original cover of ${b.t}`}
          loading="lazy"
        />
        <span className="caption">ORIGINAL BOOK ONE COVER</span>
      </div>
      <div>
        <p className="eyebrow">THE OPENING VOLUME · DIGITAL AWARENESS</p>
        <h2 id="featured-publication-title">{b.t}</h2>
        <p className="lead">{b.s}</p>
        <p>By Pretty Segwai Themba</p>
        <p className="status-line">
          In editorial · Publication date unconfirmed
        </p>
        <p>
          Beginning with the knowledge women already hold, Book One explores
          recognition, understanding, judgement, participation, position and
          responsibility.
        </p>
        <button
          className="text-link"
          aria-expanded={expanded}
          aria-controls="featured-book-chapters"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Close chapter outline" : "Explore the opening questions"}
        </button>
        {expanded && (
          <ol id="featured-book-chapters" className="featured-chapters">
            {b.ch.slice(0, 3).map(([title, question]) => (
              <li key={title}>
                <strong>{title}</strong>
                <p>{question}</p>
              </li>
            ))}
          </ol>
        )}
        <TextLink to={bookPath(b)}>
          Discover Book One and its chapter outlines
        </TextLink>
        <p className="caption">
          Verified chapter outlines are available; no manuscript or reading
          access is offered.
        </p>
      </div>
    </section>
  );
}
