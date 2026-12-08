import { useState } from "react";
import type { Book } from "../data/content";
import { ContactAction } from "./ContactAction";
export interface LearningPreviewContent {
  title: string;
  provenance: string;
  chapters: { title: string; introduction: string }[];
  /** Populate only with supplied material explicitly authorised for public presentation. */
  authorisedSample?: {
    kind: "extract" | "lesson" | "workshop";
    title: string;
    paragraphs: string[];
    objectives?: string[];
    exercise?: string;
    reflection?: string[];
    knowledgeCheck?: { question: string; answer: string }[];
  };
}
export function bookPreview(book: Book): LearningPreviewContent {
  return {
    title: book.t,
    provenance:
      "Public chapter questions from the original SHE.AI catalogue. These are outlines, not manuscript extracts.",
    chapters: book.ch.map(([title, introduction]) => ({ title, introduction })),
  };
}
export default function LearningPreview({
  content,
}: {
  content: LearningPreviewContent;
}) {
  const [chapter, setChapter] = useState(0);
  const item = content.chapters[chapter];
  const sample = content.authorisedSample;
  return (
    <section
      className="learning-preview wrap section"
      aria-labelledby="learning-preview-title"
    >
      <header>
        <p className="eyebrow">A LOOK INSIDE THE LEARNING FRAMEWORK</p>
        <h2 id="learning-preview-title">
          Explore the questions. <em>Understand the approach.</em>
        </h2>
        <p>{content.provenance}</p>
      </header>
      <div className="learning-preview-grid">
        <div>
          <label htmlFor="preview-chapter">Choose a chapter outline</label>
          <select
            id="preview-chapter"
            value={chapter}
            onChange={(e) => setChapter(Number(e.target.value))}
          >
            {content.chapters.map((c, i) => (
              <option key={c.title} value={i}>
                {i + 1}. {c.title}
              </option>
            ))}
          </select>
          <p className="caption">
            Outline {chapter + 1} of {content.chapters.length} · No reading
            progress is recorded.
          </p>
          <article aria-live="polite">
            <h3>{item.title}</h3>
            <p>{item.introduction}</p>
          </article>
        </div>
        <aside>
          {sample ? (
            <>
              <h3>{sample.title}</h3>
              {sample.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {sample.objectives && (
                <ul>
                  {sample.objectives.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              )}
              {sample.exercise && <p>{sample.exercise}</p>}
              {sample.reflection?.map((q) => (
                <p key={q}>{q}</p>
              ))}
              {sample.knowledgeCheck?.map((q) => (
                <details key={q.question}>
                  <summary>{q.question}</summary>
                  <p>{q.answer}</p>
                </details>
              ))}
            </>
          ) : (
            <>
              <h3>
                A full reading preview <em>will follow approval.</em>
              </h3>
              <p>
                No authorised manuscript extract or lesson sample has been
                supplied for public reading. The verified chapter questions help
                you explore the curriculum while Book One remains in editorial.
              </p>
              <ContactAction topic="book" className="text-link">
                Ask about Book One
              </ContactAction>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
