import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Bookmark, Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import type { Book } from "../data/content";
import { bookPath, cover } from "../data/content";
export function ArrowLink({
  to,
  children,
  light = false,
}: {
  to: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Link className={`text-link ${light ? "light" : ""}`} to={to}>
      {children}
      <ArrowUpRight size={19} />
    </Link>
  );
}
export function ButtonLink({
  to,
  children,
  secondary = false,
}: {
  to: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link className={`button ${secondary ? "secondary" : ""}`} to={to}>
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55 }}
    >
      {children}
    </motion.div>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
  dark = false,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={`page-intro ${dark ? "dark" : ""}`}>
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <div className="intro-bottom">
          <p className="lead">{description}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
export function Breadcrumb({
  items,
}: {
  items: { label: string; to?: string }[];
}) {
  return (
    <nav className="breadcrumb wrap" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {items.map((x, i) => (
        <span key={i}>
          {" "}
          / {x.to ? <Link to={x.to}>{x.label}</Link> : x.label}
        </span>
      ))}
    </nav>
  );
}
export function BookCard({
  book,
  saved,
  toggle,
}: {
  book: Book;
  saved?: boolean;
  toggle?: (id: string) => void;
}) {
  return (
    <article className="book-card">
      <Link className="cover-stage" to={bookPath(book)}>
        <img
          src={cover(book)}
          alt={`Cover of ${book.t}`}
          loading="lazy"
          width="200"
          height="300"
        />
      </Link>
      <div className="book-meta">
        <span>
          LEVEL {book.l} · {book.st}
        </span>
        {toggle && (
          <button
            className="icon-button"
            aria-label={`${saved ? "Unsave" : "Save"} ${book.t}`}
            aria-pressed={saved}
            onClick={() => toggle(String(book.n))}
          >
            {saved ? <Check size={17} /> : <Bookmark size={17} />}
          </button>
        )}
      </div>
      <h3>
        <Link to={bookPath(book)}>{book.t}</Link>
      </h3>
      <p>{book.s}</p>
    </article>
  );
}
export function FAQ({ items }: { items: string[][] }) {
  return (
    <div className="faq-list">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function Empty({ reset }: { reset: () => void }) {
  return (
    <div className="empty">
      <h3>A different direction?</h3>
      <p>
        No results match these filters. Try another term or explore the whole
        collection.
      </p>
      <button className="button" onClick={reset}>
        Reset filters <ArrowRight size={17} />
      </button>
    </div>
  );
}
export function Closing() {
  return (
    <section className="closing">
      <div className="wrap">
        <p className="eyebrow">YOUR NEXT CHAPTER</p>
        <h2>
          Your future is
          <br />
          yours to <em>create.</em>
        </h2>
        <div>
          <p>
            Become part of a movement where women help shape the age of
            intelligence.
          </p>
          <ButtonLink to="/join">Begin your SHE.AI journey</ButtonLink>
          <ArrowLink to="/learn">Explore the Academy</ArrowLink>
        </div>
      </div>
    </section>
  );
}
