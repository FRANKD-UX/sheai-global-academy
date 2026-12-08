import { useSearchParams, Link } from "react-router-dom";
import { PageIntro, TextLink } from "../components/UI";
import { ContactAction } from "../components/ContactAction";
import {
  membershipSelection,
  membershipNames,
  membershipPrice,
} from "../data/membership";
import { availability } from "../data/availability";
import { BrandWeave } from "../components/BrandWeave";
export default function Join() {
  const [params] = useSearchParams();
  const { plan, currency, annual } = membershipSelection(params);
  return (
    <>
      <PageIntro
        eyebrow="JOIN SHE.AI"
        title="Let’s talk about membership."
        description="Choose your participation, understand its availability and speak directly with the Academy. No payment or account is needed to enquire."
      />
      <section className="wrap section join-summary" id="membership-interest">
        <div className={`join-identity ${plan}`}>
          <BrandWeave />
          <p className="eyebrow">YOUR SELECTED INTEREST</p>
          <h2>{membershipNames[plan]}.</h2>
          <p className="join-price">
            {membershipPrice(plan, currency, annual)}
          </p>
          <p>
            {plan === "founding"
              ? "All intended member benefits, plus founding recognition, a signed first edition and launch privileges."
              : plan === "sponsored"
                ? "Intended for women who cannot yet pay, supported as partner-funded places open. No sponsored place is guaranteed."
                : "The intended community connects books, Digital High Teas, member learning and entrepreneurial participation."}
          </p>
          <TextLink
            to={`/membership?${new URLSearchParams({ plan, currency, billing: annual ? "yearly" : "monthly" })}#membership-options`}
          >
            Change or compare membership
          </TextLink>
        </div>
        <div className="join-next">
          <p className="eyebrow">A CONVERSATION, BEFORE A COMMITMENT</p>
          <h2>
            Confirm the details <em>with SHE.AI.</em>
          </h2>
          <p>{availability.membership.description}</p>
          <ol>
            <li>Review your selected option and published price.</li>
            <li>Open the prepared enquiry in WhatsApp.</li>
            <li>
              Confirm benefits, terms and availability with the team before
              making a commitment.
            </li>
          </ol>
          <ContactAction topic={plan === "member" ? "membership" : plan}>
            Ask about{" "}
            {plan === "founding"
              ? "founding membership"
              : plan === "sponsored"
                ? "sponsored membership"
                : "membership"}
          </ContactAction>
          <p className="caption">
            WhatsApp opens with a short topic-only message for you to review and
            send. No personal details are included, no place is reserved and no
            membership is activated here.
          </p>
          <Link className="text-link" to="/launch">
            See what is available to explore
          </Link>
        </div>
      </section>
    </>
  );
}
