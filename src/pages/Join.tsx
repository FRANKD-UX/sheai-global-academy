import { Check } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { availability } from "../data/availability";
import { whatsappUrl } from "../data/contact";
import { membershipPlan } from "./join-helpers";
import { membershipPlans, membershipPrice } from "../data/membership";
import { ButtonLink, PageIntro, TextLink } from "../components/UI";

export default function Join() {
  const [params] = useSearchParams();
  const selected = membershipPlan(params);
  const plan = membershipPlans[selected.plan];
  const price = membershipPrice(
    selected.plan,
    selected.currency,
    selected.billing,
  );
  const topic =
    selected.plan === "founding" ? "founding-membership" : "membership";

  return (
    <>
      <PageIntro
        eyebrow="BEGIN YOUR SHE.AI JOURNEY"
        title="Your interest, clearly prepared."
        description="Review the membership option you selected and choose an honest next step. This is not a checkout, registration or payment experience."
      >
        <TextLink to="/membership">Change membership selection</TextLink>
      </PageIntro>
      <section className="wrap section join-summary">
        <div className="join-selection">
          <p className="eyebrow">{plan.eyebrow}</p>
          <h2>{plan.name}</h2>
          <p className="lead">{plan.summary}</p>
          {price ? (
            <p className="join-price">
              {price.symbol}
              {price.amount.toLocaleString("en-US")}
              <span>
                {selected.currency} / {price.period}
              </span>
            </p>
          ) : (
            <p className="join-price">
              Partner funded
              <span>Availability must be confirmed</span>
            </p>
          )}
          <p className="preview-availability">
            {availability.membership.label} · No payment or activation here
          </p>
        </div>
        <div className="join-next-step">
          <p className="eyebrow">WHAT THIS INTEREST INCLUDES</p>
          <ul>
            {plan.benefits.map((benefit) => (
              <li key={benefit}>
                <Check size={17} aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
          <p>
            Review the prepared message before sending it through your own
            WhatsApp application. No personal information is placed in the URL.
          </p>
          <a
            className="button"
            href={whatsappUrl(topic)}
            target="_blank"
            rel="noreferrer"
          >
            Ask about {plan.name}
          </a>
          <ButtonLink secondary to="/contact?interest=Membership">
            Choose another contact route
          </ButtonLink>
        </div>
      </section>
      <section className="join-options section">
        <div className="wrap section-heading">
          <div>
            <p className="eyebrow">NOT THE RIGHT OPTION?</p>
            <h2>Choose another way to participate.</h2>
          </div>
          <div className="join-change-links">
            {Object.values(membershipPlans).map((item) => (
              <Link
                key={item.id}
                className="text-link"
                to={`/join?plan=${item.id}`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
