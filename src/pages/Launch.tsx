import { Link } from "react-router-dom";
import { availability, type OfferingId } from "../data/availability";
import { PageIntro } from "../components/UI";
import { ContactAction } from "../components/ContactAction";
const groups: { title: string; copy: string; ids: OfferingId[] }[] = [
  {
    title: "Open to exploration",
    copy: "Public discovery and guided tools can be used today, without an account.",
    ids: ["discovery", "kitso"],
  },
  {
    title: "Publishing and learning",
    copy: "Book One leads the intended publishing programme. These statuses are not a dated release schedule.",
    ids: ["bookOne", "books", "curriculum", "workshops"],
  },
  {
    title: "Participation and development",
    copy: "Confirm rollout, terms and delivery directly with the Academy. Dates and access are not promised by these previews.",
    ids: [
      "membership",
      "tea",
      "conference",
      "passport",
      "girls",
      "ventures",
      "institutions",
    ],
  },
];
export default function Launch() {
  return (
    <>
      <PageIntro
        eyebrow="LAUNCH INFORMATION"
        title="What you can explore. What is being built."
        description="A clear view of the Academy’s public experience, publishing programme and planned products. No launch dates or delivery agreements are implied."
      />
      <div className="wrap launch-overview">
        {groups.map((group) => (
          <section className="launch-group" key={group.title}>
            <div>
              <h2>{group.title}</h2>
              <p>{group.copy}</p>
            </div>
            <dl>
              {group.ids.map((id) => {
                const item = availability[id];
                return (
                  <div key={id}>
                    <dt>
                      <Link to={item.to}>{item.title}</Link>
                      <span>{item.status}</span>
                    </dt>
                    <dd>{item.description}</dd>
                  </div>
                );
              })}
            </dl>
          </section>
        ))}
      </div>
      <section className="wrap section two-col">
        <h2>
          Have a question <em>about availability?</em>
        </h2>
        <div>
          <p>
            Ask the Academy to confirm the current position before making plans,
            reserving a place or paying for a service.
          </p>
          <ContactAction topic="newsletter">
            Ask about launch updates
          </ContactAction>
        </div>
      </section>
    </>
  );
}
