import { launchAvailability } from "../data/availability";
import { ButtonLink, PageIntro, TextLink } from "../components/UI";

export default function Launch() {
  return (
    <>
      <PageIntro
        eyebrow="WHAT IS HERE · WHAT COMES NEXT"
        title="An ambitious ecosystem, introduced honestly."
        description="Explore what visitors can use today, what is in editorial and what remains planned or in development. No unconfirmed dates or operational claims."
      >
        <ButtonLink to="/contact">Ask the Academy</ButtonLink>
      </PageIntro>
      <section className="wrap section launch-overview">
        <div className="launch-introduction">
          <p className="eyebrow">LAUNCH READINESS</p>
          <h2>
            Discovery is open.
            <br />
            <em>Delivery follows responsibly.</em>
          </h2>
          <p>
            A public page does not automatically mean a product is available.
            This overview brings the Academy’s verified statuses into one
            customer-facing place.
          </p>
        </div>
        <ol className="launch-list">
          {launchAvailability.map((item, index) => (
            <li key={item.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className="eyebrow">{item.label}</p>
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
            <p className="eyebrow">A CLEAR NEXT STEP</p>
            <h2>
              Interested now?
              <br />
              <em>Begin a conversation.</em>
            </h2>
          </div>
          <div>
            <p>
              Where a service is not yet operational, the verified SHE.AI
              contact remains the practical route for membership, learning,
              events and institutional enquiries.
            </p>
            <ButtonLink to="/contact">Choose an enquiry</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
