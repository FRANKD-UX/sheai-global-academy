import { asset } from "../lib/assets";
import { useLocation } from "react-router-dom";
import { pages } from "../data/pages";
import { TextLink, Closing, PageIntro, Reveal } from "../components/UI";
import { InterestForm, StoryForm } from "../components/Forms";
import { Ecosystem } from "../components/Ecosystem";
import NotFound from "./NotFound";
export default function Editorial() {
  const { pathname: rawPathname } = useLocation();
  const pathname = rawPathname.replace(/\/+$/, "") || "/";
  const p = pages[pathname];
  if (!p) return <NotFound />;
  const institutional =
    pathname.includes("institutions") ||
    ["/partnerships", "/sponsorship"].includes(pathname);
  return (
    <div
      className={`editorial-page ${p.theme || ""} ${institutional ? "institutional-page commercial-page" : pathname.includes("/community") ? "campaign-page" : "institutional-story"} ${pathname === "/community/girls" ? "girls-campaign" : pathname === "/community/ventures" ? "ventures-campaign" : ""}`}
    >
      <PageIntro
        eyebrow={p.eyebrow}
        title={p.title}
        description={p.description}
        dark={p.theme === "dark"}
      >
        {p.form && (
          <a className="button" href="#participation-enquiry">
            {institutional ? "Discuss a programme" : "Explore participation"}
          </a>
        )}
        {p.image === "founder" ? (
          <span className="intro-signature">
            From Sikwane,
            <br />
            <em>to the world.</em>
          </span>
        ) : null}
      </PageIntro>
      {p.image && (
        <figure
          className={`editorial-image wrap ${p.image === "founder" ? "founder-image" : ""}`}
        >
          <img
            src={asset(
              `/images/${p.image === "founder" ? "book-one-original.jpg" : "community.webp"}`,
            )}
            alt={
              p.image === "founder"
                ? "Book One by Pretty Segwai Themba"
                : "Conceptual editorial scene of African women in conversation"
            }
            width="1536"
            height="1024"
          />
          <figcaption>
            {p.image === "founder"
              ? "The opening book by Pretty Segwai Themba · The Future Belongs to Her"
              : "Conceptual campaign imagery · An expression of the SHE.AI learning vision"}
          </figcaption>
        </figure>
      )}
      {p.quote && (
        <section className="wrap editorial-quote section">
          <span aria-hidden="true">“</span>
          <blockquote>{p.quote}</blockquote>
          <p>THE PRINCIPLE THAT BEGINS THE JOURNEY</p>
        </section>
      )}
      {pathname === "/community/girls" && (
        <section
          className="girls-learning-band wrap"
          aria-label="Three age-aware learning stages"
        >
          {p.sections.slice(0, 3).map((s, i) => (
            <article id={`chapter-${i}`} key={s.title}>
              <span className="eyebrow">
                {["SEEING", "UNDERSTANDING", "SHAPING"][i]}
              </span>
              <h2>
                {["10–12", "13–15", "16–18"][i]}
                <small>YEARS</small>
              </h2>
              <p>{s.text}</p>
            </article>
          ))}
        </section>
      )}
      <div className="editorial-body wrap section">
        <aside>
          <span className="eyebrow">ON THIS PAGE</span>
          {p.sections.map((s, i) => (
            <a href={`#chapter-${i}`} key={s.title}>
              {String(i + 1).padStart(2, "0")} <span>{s.title}</span>
            </a>
          ))}
          <div className="editorial-related">
            {p.links.map(([label, to]) => (
              <TextLink to={to} key={to}>
                {label}
              </TextLink>
            ))}
          </div>
        </aside>
        <div>
          {p.sections.map((s, i) =>
            pathname === "/community/girls" && i < 3 ? null : (
              <Reveal className="editorial-chapter" key={s.title}>
                <section id={`chapter-${i}`}>
                  <p className="eyebrow">
                    {String(i + 1).padStart(2, "0")} / {p.eyebrow}
                  </p>
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                  {s.items && (
                    <ul className="plain-list">
                      {s.items.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  )}
                </section>
              </Reveal>
            ),
          )}
        </div>
      </div>
      {pathname === "/community/her-story" && (
        <section className="story-section section">
          <div className="wrap two-col">
            <div>
              <p className="eyebrow">A SPACE FOR YOUR WORDS</p>
              <h2>
                Tell it only
                <br />
                <em>if you choose.</em>
              </h2>
              <p>
                Begin with a moment technology changed your work or home. A time
                your knowledge was not counted. A decision you wish you had been
                part of.
              </p>
            </div>
            <StoryForm />
          </div>
        </section>
      )}
      {pathname === "/about/institute" && <Ecosystem />}
      {p.form && (
        <section id="participation-enquiry" className="enquiry-section section">
          <div className="wrap two-col">
            <div>
              <p className="eyebrow">LET’S BEGIN A CONVERSATION</p>
              <h2>
                {institutional
                  ? "Discuss a programme for your organisation."
                  : "Explore participation with SHE.AI."}
              </h2>
              <p>
                Explore your interest below or reach the team through the
                verified WhatsApp contact.
              </p>
              <a
                className="text-link"
                href="https://wa.me/26778594449"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp the SHE.AI team
              </a>
            </div>
            <InterestForm kind={p.form} />
          </div>
        </section>
      )}
      <Closing />
    </div>
  );
}
