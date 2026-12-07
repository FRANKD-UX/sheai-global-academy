import { useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { books, bookPath, levels, levelPath } from "../data/content";
import { recommend } from "../lib/recommend";
import type { Answers } from "../lib/recommend";
import { ArrowLink, BookCard, PageIntro } from "../components/UI";
const questions: {
  key: keyof Answers;
  title: string;
  hint: string;
  options: string[];
}[] = [
  {
    key: "knowledge",
    title: "Where are you starting?",
    hint: "Your starting point is a direction, never a measure of your intelligence.",
    options: ["Starting out", "Some experience", "Confident with AI tools"],
  },
  {
    key: "goal",
    title: "What would you like to make possible?",
    hint: "Choose the ambition that feels closest today.",
    options: [
      "Build confidence",
      "Grow professionally",
      "Lead responsibly",
      "Build a business",
    ],
  },
  {
    key: "career",
    title: "Where does your work meet the world?",
    hint: "We will reflect this context back in your map.",
    options: [
      "Education and learning",
      "Business and enterprise",
      "Public and community service",
      "Creative and professional practice",
      "Exploring my next chapter",
    ],
  },
  {
    key: "venture",
    title: "Is entrepreneurship part of your story?",
    hint: "An idea is a valid place to begin.",
    options: [
      "I am curious",
      "I have an idea",
      "I lead a venture",
      "It is not my focus",
    ],
  },
  {
    key: "objective",
    title: "What would you most like to explore?",
    hint: "This helps refine your direction within the curriculum.",
    options: [
      "Understand the foundations",
      "Use tools thoughtfully",
      "Shape strategy",
      "Explore innovation",
    ],
  },
  {
    key: "time",
    title: "What space can you make for learning?",
    hint: "Your pace belongs to you. This is a reflection, not a commitment.",
    options: ["Under an hour", "1–3 hours", "More than 3 hours"],
  },
];
export default function FutureMap() {
  const [step, setStep] = useState(0),
    [answers, setAnswers] = useState<Partial<Answers>>({}),
    [done, setDone] = useState(false);
  const q = questions[step];
  const result = done ? recommend(answers as Answers) : null;
  const reset = () => {
    setStep(0);
    setAnswers({});
    setDone(false);
  };
  return (
    <>
      <PageIntro
        eyebrow="YOUR PERSONAL FUTURE MAP™"
        title="The next chapter begins with you."
        description="Reflect on your knowledge, ambitions and available time. Discover a direction through the SHE.AI curriculum—without creating an account."
      />
      <section className="wrap section map-layout">
        <aside>
          <span className="eyebrow">A MOMENT FOR YOUR FUTURE</span>
          <h2>
            What you know.
            <br />
            Where you stand.
            <br />
            <em>Where you could go.</em>
          </h2>
          <p>
            Inspired by Chapter Twenty-Two of Book One. This explorer uses
            simple, transparent rules and the verified ten-level curriculum.
          </p>
          <p className="caption">
            No AI service. No assessment or qualification. Your answers remain
            in this page’s memory and are cleared when you leave or restart.
          </p>
          <ArrowLink to={bookPath(books[0])}>
            Discover the book behind the map
          </ArrowLink>
        </aside>
        <div className="map-panel">
          {!done ? (
            <>
              <p className="eyebrow">
                QUESTION {step + 1} OF {questions.length}
              </p>
              <div className="progress-track">
                <span
                  style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                />
              </div>
              <h2>{q.title}</h2>
              <p>{q.hint}</p>
              <fieldset>
                <legend className="sr-only">{q.title}</legend>
                {q.options.map((option) => (
                  <label
                    className={`map-option ${answers[q.key] === option ? "selected" : ""}`}
                    key={option}
                  >
                    <input
                      type="radio"
                      name={q.key}
                      value={option}
                      checked={answers[q.key] === option}
                      onChange={() =>
                        setAnswers({ ...answers, [q.key]: option })
                      }
                    />
                    {option}
                    <span aria-hidden="true">↗</span>
                  </label>
                ))}
              </fieldset>
              <div className="map-controls">
                <button
                  className="text-link"
                  disabled={step === 0}
                  onClick={() => setStep(step - 1)}
                >
                  <ArrowLeft size={17} /> Back
                </button>
                <button
                  className="button"
                  disabled={!answers[q.key]}
                  onClick={() =>
                    step === questions.length - 1
                      ? setDone(true)
                      : setStep(step + 1)
                  }
                >
                  {step === questions.length - 1
                    ? "Reveal my direction"
                    : "Continue"}
                  <ArrowRight size={17} />
                </button>
              </div>
            </>
          ) : (
            result && (
              <div className="map-result">
                <span className="eyebrow">YOUR RECOMMENDED STARTING POINT</span>
                <h2>{levels[result.level - 1].t}</h2>
                <p className="lead">{levels[result.level - 1].arc}.</p>
                <p>{result.reason}</p>
                <div className="result-note">
                  <h3>A pace that fits your life.</h3>
                  <p>{result.pace}</p>
                  <p>
                    Your context: {answers.career}. Your interest:{" "}
                    {answers.objective}.
                  </p>
                </div>
                <ArrowLink to={levelPath(levels[result.level - 1])}>
                  Explore your recommended pathway
                </ArrowLink>
                <h3>Begin exploring these books.</h3>
                <div className="map-books">
                  {books
                    .filter((b) => b.l === result.level)
                    .slice(0, 2)
                    .map((b) => (
                      <BookCard key={b.n} book={b} />
                    ))}
                </div>
                <details>
                  <summary>Why this recommendation?</summary>
                  <p>
                    Starting out always points to Level One. Otherwise,
                    experience starts at Level Three or Four. Leadership goals
                    point to Six, venture leadership to Seven, strategy to Eight
                    and innovation to Nine, in that order. Career and time
                    personalise the reflection, not your eligibility. These are
                    navigation suggestions for planned content.
                  </p>
                </details>
                <div className="button-row">
                  <button
                    className="button secondary"
                    onClick={() => {
                      setDone(false);
                      setStep(0);
                    }}
                  >
                    Revise my answers
                  </button>
                  <button className="text-link" onClick={reset}>
                    <RotateCcw size={16} /> Start again
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </section>
    </>
  );
}
