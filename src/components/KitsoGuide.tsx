import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SendHorizontal, X } from "lucide-react";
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
      className="kitso-dialog kitso-chat"
      aria-labelledby="kitso-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
    >
      <header className="kitso-chat-header">
        <div className="kitso-chat-identity">
          <span className="kitso-avatar" aria-hidden="true">
            K
          </span>
          <div>
            <h2 id="kitso-title">Ask Kitso</h2>
            <p>
              <span aria-hidden="true" />
              SHE.AI AI guide
            </p>
          </div>
        </div>
        <IconButton aria-label="Close Ask Kitso" onClick={onClose}>
          <X size={19} />
        </IconButton>
      </header>

      <div className="kitso-chat-body">
        <div className="kitso-message">
          <span className="kitso-speaker">Kitso</span>
          <p>
            Dumela. I can help you explore the Academy, its books, membership
            and pathways. What would you like to know?
          </p>
        </div>

        {searched ? (
          <section className="kitso-response" aria-live="polite">
            <div className="kitso-message">
              <span className="kitso-speaker">Kitso</span>
              {response ? (
                <>
                  <h3>{response.question}</h3>
                  <p>{response.answer}</p>
                  <div className="kitso-links">
                    {response.links.map((link) => (
                      <Link key={link.to} className="text-link" to={link.to}>
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h3>I do not have that answer in these rooms yet.</h3>
                  <p>
                    Try one of the suggestions below or contact the SHE.AI team.
                    Kitso will not invent an answer.
                  </p>
                  <Link className="text-link" to="/contact">
                    Contact SHE.AI
                  </Link>
                </>
              )}
            </div>
            {response?.followUps && (
              <div className="kitso-followups">
                <span>Continue exploring</span>
                <div>
                  {response.followUps.map((question) => (
                    <button key={question} onClick={() => choose(question)}>
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        ) : (
          <div className="kitso-suggestions">
            <span>Suggested questions</span>
            <div className="kitso-topics">
              {kitsoTopics.slice(0, 4).map((topic) => (
                <button key={topic.id} onClick={() => choose(topic.question)}>
                  {topic.question}
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="kitso-disclosure">
          Answers come from approved Academy information. Kitso will tell you
          when something is not yet known.
        </p>
      </div>

      <form
        className="kitso-composer"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          setResponse(findKitsoResponse(query));
          setSearched(true);
        }}
      >
        <label className="sr-only" htmlFor="kitso-question">
          What would you like to know?
        </label>
        <input
          id="kitso-question"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ask Kitso a question…"
        />
        <button
          className="kitso-send"
          type="submit"
          aria-label="Find an answer"
          disabled={!query.trim()}
        >
          <SendHorizontal size={18} aria-hidden="true" />
        </button>
      </form>
    </dialog>
  );
}
