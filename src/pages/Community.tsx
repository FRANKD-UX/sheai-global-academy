import { asset } from "../lib/assets";
import { Link, useParams } from "react-router-dom";
import { themes, books, bookPath } from "../data/content";
import { TextLink, PageIntro } from "../components/UI";
import { InterestForm } from "../components/Forms";
import NotFound from "./NotFound";
const themeCopy = [
  [
    "Who Gets to Imagine the Future?",
    "Women whose intelligence was not counted, and who counted it anyway.",
  ],
  [
    "Technology, Power and Recognition",
    "Women who see how systems distribute power—in a clinic, a market or a ministry.",
  ],
  [
    "Judgment in the Age of Intelligence",
    "Women who decide carefully when speed would be easier.",
  ],
  [
    "From User to Shaper",
    "Women who moved from using a system to changing it.",
  ],
  [
    "Finding Your Place",
    "Women who found their place and made room for others.",
  ],
  [
    "Participation, Place and Responsibility",
    "Women and institutions who answer for what they shape.",
  ],
];
export default function HerVoices() {
  return (
    <>
      <PageIntro
        eyebrow="HER VOICES · THE FEATURING COLLECTION"
        title="Her voice changes the conversation."
        description="Women and institutions whose lives and practice answer the six themes of The Future Belongs to Her. The first voices are being gathered."
      />
      <div className="magazine-banner wrap">
        <span>
          HER
          <br />
          <em>VOICES.</em>
        </span>
        <img
          src={asset("/images/community.webp")}
          srcSet={`${asset("/images/community-780.webp")} 780w, ${asset("/images/community-1080.webp")} 1080w, ${asset("/images/community.webp")} 1536w`}
          sizes="(max-width: 650px) 100vw, 60vw"
          alt="Conceptual imagery celebrating women's knowledge and conversation"
          width="1536"
          height="1024"
        />
        <small>CONCEPTUAL CAMPAIGN IMAGERY</small>
      </div>
      <section className="wrap section">
        <div className="section-heading">
          <h2>
            Six themes.
            <br />
            <em>Countless perspectives.</em>
          </h2>
          <p>
            These are editorial theme previews from the book. Contributor
            stories will appear only after conversation, consent and approval.
          </p>
        </div>
        <div className="voices-grid">
          {themes.map((t, i) => (
            <Link
              className={`voice-theme theme-${i}`}
              to={`/community/her-voices/${t.toLowerCase()}`}
              key={t}
            >
              <span className="eyebrow">
                {String(i + 1).padStart(2, "0")} · {t}
              </span>
              <h3>{themeCopy[i][0]}</h3>
              <p>{themeCopy[i][1]}</p>
              <span className="text-link">Explore the theme </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section dark">
        <div className="wrap two-col">
          <h2>
            Not only women
            <br />
            <em>already celebrated.</em>
          </h2>
          <div>
            <p className="lead">
              Market traders. Farmers. Teachers. Nurses. Engineers. Artists.
              Mothers. Students. Founders.
            </p>
            <p>
              Intelligence lives across every walk of life. No woman is featured
              without her consent, and she approves every word before
              publication.
            </p>
            <TextLink light to="/contact?interest=Her%20Voices%20nomination">
              Explore a nomination
            </TextLink>
            <TextLink light to="/community/her-story">
              Reflect on your own story
            </TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
export function VoiceDetail() {
  const { slug } = useParams();
  const i = themes.findIndex((t) => t.toLowerCase() === slug);
  if (i < 0) return <NotFound />;
  return (
    <>
      <PageIntro
        eyebrow={`HER VOICES · ${themes[i].toUpperCase()} · EDITORIAL PREVIEW`}
        title={themeCopy[i][0]}
        description={themeCopy[i][1]}
      />
      <section className="wrap section article-layout">
        <aside>
          <p className="eyebrow">FROM THE BOOK’S THEMES</p>
          <TextLink to={bookPath(books[0])}>The Future Belongs to Her</TextLink>
          <TextLink to="/community/her-voices">All editorial themes</TextLink>
        </aside>
        <article>
          <p className="article-lead">
            Whose knowledge belongs in the conversation about our technological
            future?
          </p>
          <p>
            The book’s Featuring section is intended to bring women and
            institutions into this theme through lived experience. The first
            voices are being gathered. This page previews the editorial
            invitation; it is not a published contributor article.
          </p>
          <h2>From a nomination to the page.</h2>
          <p>
            Any adult woman may be nominated by herself or by someone who knows
            her work. The Writing Studio then speaks with her, with consent,
            about the theme her life answers. Her words require her approval
            before publication.
          </p>
          <h2>A voice carried forward.</h2>
          <p>
            The vision invites featured women to the next table, with their
            contribution recorded in SHE.AI Commons. That future process is
            still being developed.
          </p>
          <InterestForm kind={`Her Voices nomination: ${themes[i]}`} />
        </article>
      </section>
    </>
  );
}
