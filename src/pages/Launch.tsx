import { launchAvailability } from "../data/availability";
import { ButtonLink, PageIntro, TextLink } from "../components/UI";

export default function Launch() {
  return (
    <>
      <PageIntro
        eyebrow="EXPLORE THE ACADEMY"
        title="What you can discover now—and what we are building next."
        description="See what is open to explore today, follow Book One’s journey and discover the programmes taking shape."
      >
        <ButtonLink to="/contact">Ask the Academy</ButtonLink>
      </PageIntro>
      <section className="wrap section launch-overview">
        <div className="launch-introduction">
          <h2>
            Begin with what is here.
            <br />
            <em>Stay close to what comes next.</em>
          </h2>
          <p>
            The Academy is unfolding in chapters. Each entry below tells you
            what you can explore and how to express your interest.
          </p>
        </div>
        <ol className="launch-list">
          {launchAvailability.map((item) => (
            <li key={item.id}>
              <div>
                <p className="launch-status">{item.label}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <TextLink to={item.path}>{item.action}</TextLink>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="launch-contact section">
        <div className="wrap two-col">
          <div>
            <h2>
              Interested now?
              <br />
              <em>Begin a conversation.</em>
            </h2>
          </div>
          <div>
            <p>
              Tell us what interests you. The SHE.AI team can answer questions
              about membership, learning, events and institutional
              participation.
            </p>
            <ButtonLink to="/contact">Choose an enquiry</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
