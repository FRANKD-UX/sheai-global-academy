import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X } from "lucide-react";
import { IconButton } from "./UI";
import {
  findKitsoResponse,
  kitsoTopics,
  type KitsoTopic,
} from "../services/kitso";

export default function KitsoGuide({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<KitsoTopic | null>(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  const choose = (question: string) => {
    setQuery(question);
    setResponse(findKitsoResponse(question));
    setSearched(true);
  };

  return (
    <dialog
      ref={dialog}
      className="kitso-dialog"
      aria-labelledby="kitso-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
    >
      <div className="kitso-heading">
        <div>
          <p className="eyebrow">YOUR SHE.AI GUIDE</p>
          <h2 id="kitso-title">Ask Kitso.</h2>
          <p>
            Kitso means knowledge in Setswana. Explore verified Academy
            information and find your next page.
          </p>
        </div>
        <IconButton aria-label="Close Ask Kitso" onClick={onClose}>
          <X />
        </IconButton>
      </div>
      <form
        className="kitso-search"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          setResponse(findKitsoResponse(query));
          setSearched(true);
        }}
      >
        <label htmlFor="kitso-question">What would you like to know?</label>
        <div>
          <input
            id="kitso-question"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="A book, pathway, membership or next step…"
          />
          <button className="button" type="submit">
            Find an answer
            <Search size={16} aria-hidden="true" />
          </button>
        </div>
      </form>
      {searched ? (
        <section className="kitso-response" aria-live="polite">
          {response ? (
            <>
              <p className="eyebrow">FROM THE ACADEMY</p>
              <h3>{response.question}</h3>
              <p>{response.answer}</p>
              <div className="kitso-links">
                {response.links.map((link) => (
                  <Link key={link.to} className="text-link" to={link.to}>
                    {link.label}
                  </Link>
                ))}
              </div>
              {response.followUps && (
                <div className="kitso-followups">
                  <span>Continue exploring</span>
                  {response.followUps.map((question) => (
                    <button
                      key={question}
                      className="text-link"
                      onClick={() => choose(question)}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              <p className="eyebrow">A QUESTION FOR THE TEAM</p>
              <h3>I do not have that answer in these rooms yet.</h3>
              <p>
                Try a topic below or contact the SHE.AI team through the
                verified channel. Kitso will not invent an answer.
              </p>
              <Link className="text-link" to="/contact">
                Contact SHE.AI
              </Link>
            </>
          )}
        </section>
      ) : (
        <div className="kitso-topics">
          {kitsoTopics.slice(0, 8).map((topic, index) => (
            <button key={topic.id} onClick={() => choose(topic.question)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {topic.question}
            </button>
          ))}
        </div>
      )}
      <p className="kitso-disclosure">
        Kitso is currently a guided Academy assistant using verified website
        content and deterministic matching. A live AI-powered experience is
        planned for future development.
      </p>
    </dialog>
  );
}
