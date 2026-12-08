import { availability } from "../data/availability";
import { Link, useParams } from "react-router-dom";
import { TextLink, ButtonLink, PageIntro } from "../components/UI";
import { InterestForm } from "../components/Forms";
import { asset } from "../lib/assets";
import NotFound from "./NotFound";
export default function Events() {
  return (
    <>
      <PageIntro
        eyebrow="SHE.AI GATHERINGS"
        title="Ideas deserve a room. She deserves a seat."
        description="From the Digital High Tea to a global conference, discover the gatherings being prepared around the books and the women who bring them to life."
      />
      <section className="wrap section event-list">
        <article>
          <figure className="event-image">
            <img
              src={asset("/images/events/digital-high-tea.webp")}
              alt="Four women sharing tea and conversation around an elegant table"
              width="1200"
              height="800"
              loading="lazy"
            />
            <figcaption>Digital High Tea · Concept image</figcaption>
          </figure>
          <div>
            <p className="eyebrow">BOOK ONE LAUNCH · UPCOMING</p>
            <h2>
              The Digital
              <br />
              <em>High Tea.</em>
            </h2>
            <p>
              A room. A screen. A table hosted by you. The launch format for The
              Future Belongs to Her brings the book into conversation.
            </p>
            <p className="status-line">
              Date to be announced · In person and online
            </p>
            <ButtonLink to="/events/high-tea">Discover the High Tea</ButtonLink>
          </div>
        </article>
        <article>
          <figure className="event-image">
            <img
              src={asset("/images/events/global-conference.webp")}
              alt="A diverse group of women in conversation at a contemporary conference venue"
              width="1200"
              height="800"
              loading="lazy"
            />
            <figcaption>Global conference · Concept image</figcaption>
          </figure>
          <div>
            <p className="eyebrow">THE GLOBAL CONFERENCE · PLANNED</p>
            <h2>
              The Future
              <br />
              <em>Belongs to Her.</em>
            </h2>
            <p>
              A vision for one hundred women from ten sectors, in one room for
              one day. Who shapes the age of intelligence?
            </p>
            <p className="status-line">Date and venue to be announced</p>
            <ButtonLink to="/events/conference">
              Explore the conference
            </ButtonLink>
          </div>
        </article>
      </section>
    </>
  );
}
export function EventDetail({ type }: { type?: "tea" | "conference" }) {
  const { slug } = useParams();
  const which =
    type ||
    (slug === "digital-high-tea"
      ? "tea"
      : slug === "the-future-belongs-to-her"
        ? "conference"
        : null);
  if (!which) return <NotFound />;
  const tea = which === "tea";
  return (
    <>
      <section className={`event-hero ${tea ? "tea-hero" : "conference-hero"}`}>
        <div className="wrap">
          <p className="eyebrow">
            {tea ? "THE SHE.AI DIGITAL HIGH TEA" : "THE GLOBAL CONFERENCE"}
          </p>
          <h1>
            {tea ? (
              <>
                Every book opens
                <br />
                at <em>a table.</em>
              </>
            ) : (
              <>
                One hundred women.
                <br />A future worth <em>shaping.</em>
              </>
            )}
          </h1>
          <div className="event-hero-bottom">
            <p>
              {tea
                ? "There is a seat at this table for you. Book One launches through reading, conversation and shared reflection."
                : "The Future Belongs to Her. One hundred women from ten sectors, in one room for one day."}
            </p>
            <a href="#event-interest" className="button">
              {tea
                ? "Explore a seat or host enquiry"
                : "Explore participation"}{" "}
            </a>
          </div>
          <span className="status-line">
            {tea
              ? `${availability.highTea.label} · In the room and online`
              : `${availability.conference.label} · Date and venue remain unconfirmed`}
          </span>
        </div>
      </section>
      <section className="wrap section two-col">
        <div>
          <p className="eyebrow">
            {tea ? "THREE WAYS TO GATHER" : "TEN SECTORS. MANY PERSPECTIVES."}
          </p>
          <h2>
            {tea ? (
              <>
                A shared table.
                <br />
                <em>Wherever you are.</em>
              </>
            ) : (
              <>
                No sector speaks
                <br />
                <em>for another.</em>
              </>
            )}
          </h2>
        </div>
        <div>
          {(tea
            ? [
                [
                  "In the room",
                  "The author present, tea poured, an opening reading and conversation. Seats and venue await confirmation.",
                ],
                [
                  "Online",
                  "A moderated conversation and questions from participants, with the streamed format to be confirmed.",
                ],
                [
                  "Hosted by you",
                  "Universities, companies, embassies and reading circles may enquire about the planned host kit.",
                ],
              ]
            : [
                [
                  "Education, health and finance",
                  "Practitioners, executives, founders, students and public officials.",
                ],
                [
                  "Law, agriculture and technology",
                  "Knowledge from institutions, fields, ventures and systems.",
                ],
                [
                  "Creative industries, public service, community and trade",
                  "Ten sectors, ten women in each: a proposed composition, not a confirmed attendee count.",
                ],
              ]
          ).map(([h, p]) => (
            <div className="editorial-mini" key={h}>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="programme-section section">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">A PREVIEW OF THE CONVERSATION</p>
            <h2>
              {tea ? (
                <>
                  An afternoon
                  <br />
                  <em>with the book.</em>
                </>
              ) : (
                <>
                  One day.
                  <br />
                  <em>One question.</em>
                </>
              )}
            </h2>
            <p>
              Pretty Segwai Themba is the planned{" "}
              {tea ? "author and host" : "convenor and opening speaker"}. Other
              speakers, final timings and logistics have not been confirmed.
            </p>
            <TextLink to="/about/founder">Meet the author</TextLink>
          </div>
          <ol className="programme-list">
            {(tea
              ? [
                  [
                    "01",
                    "The opening reading",
                    "Book One begins with The Story of Exclusion.",
                  ],
                  [
                    "02",
                    "The table conversation",
                    "Where is the woman? Perspectives from different sectors.",
                  ],
                  [
                    "03",
                    "The room speaks",
                    "Questions from the book become a shared reflection.",
                  ],
                  [
                    "04",
                    "The next chapter",
                    "A conversation about the future learning journey.",
                  ],
                ]
              : [
                  [
                    "01",
                    "Where is the woman?",
                    "Opening address and a conversation about who decides.",
                  ],
                  [
                    "02",
                    "The Hundred Tables",
                    "Ten sector tables considering the book’s questions.",
                  ],
                  [
                    "03",
                    "Capability and capital",
                    "Proposed conversations on enterprise and opportunity.",
                  ],
                  [
                    "04",
                    "One hundred commitments",
                    "The decision each participant wants to help shape.",
                  ],
                ]
            ).map(([n, h, d]) => (
              <li key={n}>
                <span>{n}</span>
                <div>
                  <h3>{h}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="event-interest" className="wrap section two-col">
        <div>
          <p className="eyebrow">TAKE PART</p>
          <h2>
            {tea
              ? "Your table. Your conversation."
              : "A place in the conversation."}
          </h2>
          <p>
            {tea
              ? "Explore joining online, coming to the room or hosting a table for your people."
              : "Explore delegate interest, nominate a woman or support the gathering as a partner."}
          </p>
          <p>No seat is reserved through this preview.</p>
          <Link className="text-link" to="/sponsorship">
            Support the gathering
          </Link>
        </div>
        <InterestForm
          kind={
            tea
              ? "High Tea seat or host interest"
              : "Conference participation interest"
          }
        />
      </section>
    </>
  );
}
