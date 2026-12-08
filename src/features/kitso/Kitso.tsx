import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { BrandWeave } from "../../components/BrandWeave";
import { guideTopics } from "../../data/kitso";
import { guidedDiscovery, topicAnswer, type GuideAnswer } from "./service";
export default function Kitso({ onDismiss }: { onDismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const answerPanel = useRef<HTMLElement>(null);
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState<GuideAnswer | null>(null);
  useEffect(() => {
    const d = dialog.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    d?.showModal();
    return () => {
      d?.close();
      if (previousFocus?.isConnected && previousFocus.tagName !== "BODY")
        previousFocus.focus();
      else document.getElementById("mobile-menu-toggle")?.focus();
    };
  }, []);
  useEffect(() => {
    if (answer) {
      answerPanel.current?.focus({ preventScroll: true });
      answerPanel.current?.scrollIntoView({
        block: "start",
        behavior: "instant",
      });
    }
  }, [answer]);
  function choose(id: string) {
    setAnswer(topicAnswer(id));
    setQuery("");
  }
  return (
    <dialog
      ref={dialog}
      className="kitso-dialog"
      aria-labelledby="kitso-title"
      onCancel={(e) => {
        e.preventDefault();
        onDismiss();
      }}
    >
      <header className="kitso-heading">
        <BrandWeave />
        <div>
          <p className="eyebrow">YOUR SHE.AI GUIDE</p>
          <h2 id="kitso-title">Kitso</h2>
        </div>
        <button
          className="icon-button"
          aria-label="Close Kitso"
          onClick={onDismiss}
        >
          <X />
        </button>
      </header>
      <div className="kitso-body">
        <p className="kitso-intro">
          Dumela. Kitso means knowledge in Setswana. Find a learning direction,
          a book or the right conversation.
        </p>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            setAnswer(guidedDiscovery.answer(query));
          }}
        >
          <label htmlFor="kitso-question">
            What would you like to explore?
          </label>
          <div className="kitso-search">
            <input
              autoFocus
              id="kitso-question"
              type="search"
              value={query}
              maxLength={400}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="A question, book or learning level"
            />
            <button className="button" type="submit">
              Find guidance
            </button>
          </div>
        </form>
        <p className="caption">
          Guided academy assistant · Curated answers and keyword search. A live
          AI-powered guide is planned. Please leave personal details out of your
          question.
        </p>
        {answer && (
          <section
            ref={answerPanel}
            tabIndex={-1}
            className="kitso-answer"
            aria-live="polite"
            aria-atomic="true"
          >
            <h3>{answer.title}</h3>
            <p>{answer.text}</p>
            {answer.status && <p className="status-line">{answer.status}</p>}
            <div className="kitso-links">
              {answer.links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-link"
                  onClick={onDismiss}
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="kitso-followups" aria-label="Related questions">
              {answer.followUps.map((id) => (
                <button
                  className="text-link"
                  key={id}
                  onClick={() => choose(id)}
                >
                  {guideTopics.find((t) => t.id === id)?.question}
                </button>
              ))}
            </div>
          </section>
        )}
        <div className="kitso-topics">
          <p className="eyebrow">EXPLORE AN ACADEMY TOPIC</p>
          {guideTopics.map((t) => (
            <button
              key={t.id}
              aria-pressed={answer?.title === t.question}
              onClick={() => choose(t.id)}
            >
              {t.question}
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
