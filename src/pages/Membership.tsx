import { BrandWeave } from "../components/BrandWeave";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check } from "lucide-react";
import { faq, memberBenefits } from "../data/content";
import { TextLink, FAQ, PageIntro, ButtonLink } from "../components/UI";
import {
  isMembershipPlan,
  membershipPrices,
  type MembershipCurrency,
} from "../data/membership";
export default function Membership({
  founding = false,
}: {
  founding?: boolean;
}) {
  const [params] = useSearchParams();
  const requestedPlan = params.get("plan");
  const [plan, setPlan] = useState(
    founding
      ? "founding"
      : isMembershipPlan(requestedPlan)
        ? requestedPlan
        : "member",
  );
  const [annual, setAnnual] = useState(false);
  const [currency, setCurrency] = useState<MembershipCurrency>("USD");
  const price = membershipPrices[currency];
  return (
    <>
      <PageIntro
        eyebrow={founding ? "THE FOUNDING CHAPTER" : "SHE.AI MEMBERSHIP"}
        title={
          founding
            ? "Be part of the beginning."
            : "Learning, community and participation."
        }
        description={
          founding
            ? "The founding vision brings together one hundred places for Book One: a commitment to the institution’s first chapter. Availability must be confirmed directly with the team."
            : "Every book first. A seat at the table. A network to build with. Explore the membership vision and choose the way you would like to take part."
        }
      >
        <div className="membership-intro-summary">
          <span>
            {founding ? "US$370 / year" : "US$30 / month · US$300 / year"}
          </span>
          <a className="text-link" href="#membership-options">
            Compare prices and benefits
          </a>
          <small>Published prices · Confirm availability with SHE.AI</small>
        </div>
      </PageIntro>
      <section
        className="membership-identity wrap"
        aria-label="Membership identity concept"
      >
        <div
          className={`membership-identity-art ${plan === "founding" ? "founding" : ""}`}
        >
          <BrandWeave className="identity-weave" />
          <span className="identity-brand">SHE.AI</span>
          <strong>
            {plan === "founding"
              ? "Founding Member"
              : plan === "sponsored"
                ? "A place to participate."
                : "A learning community."}
          </strong>
          <small>BOOKS · CONVERSATION · PRACTICE · ENTERPRISE</small>
        </div>
        <div className="membership-identity-copy">
          <p className="eyebrow">PARTICIPATION WITH PURPOSE</p>
          <h2>
            {plan === "founding"
              ? "Support the institution’s beginning."
              : "Choose how you take part."}
          </h2>
          <p>
            Standard membership connects the planned books, Digital High Teas
            and member programmes. Founding membership adds recognition, a
            signed first edition and launch privileges.
          </p>
          <p className="caption">
            A preview of the membership identity. We’ll confirm each benefit
            with you as programmes open.
          </p>
          <TextLink to="/membership#benefits">
            Compare intended benefits
          </TextLink>
        </div>
      </section>
      <section id="membership-options" className="wrap section membership-main">
        <div className="section-heading">
          <h2>
            Compare your
            <br />
            <em>membership options.</em>
          </h2>
          <div className="membership-controls">
            <div>
              <label htmlFor="membership-currency">Currency</label>
              <select
                id="membership-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as typeof currency)}
              >
                <option>USD</option>
                <option>BWP</option>
                <option>ZAR</option>
              </select>
            </div>
            <div className="billing-toggle" aria-label="Billing preference">
              <button aria-pressed={!annual} onClick={() => setAnnual(false)}>
                Monthly
              </button>
              <button aria-pressed={annual} onClick={() => setAnnual(true)}>
                Yearly · two months free
              </button>
            </div>
          </div>
        </div>
        <div className={`plan-row ${plan === "member" ? "selected" : ""}`}>
          <label className="plan-name">
            <input
              type="radio"
              name="membership"
              value="member"
              checked={plan === "member"}
              onChange={() => setPlan("member")}
            />
            <span>
              <small>THE CONNECTED JOURNEY</small>
              <strong>SHE.AI Member</strong>
            </span>
          </label>
          <p>Books, conversation, learning and a place for your venture.</p>
          <div className="price">
            {price.symbol}
            {(annual ? price.annual : price.monthly).toLocaleString("en-US")}
            <small>
              {currency} / {annual ? "year" : "month"}
            </small>
          </div>
          <ButtonLink
            to={`/join?plan=member&currency=${currency}&billing=${annual ? "annual" : "monthly"}`}
          >
            Continue with membership
          </ButtonLink>
        </div>
        <div className={`plan-row ${plan === "founding" ? "selected" : ""}`}>
          <label className="plan-name">
            <input
              type="radio"
              name="membership"
              value="founding"
              checked={plan === "founding"}
              onChange={() => setPlan("founding")}
            />
            <span>
              <small>PART OF THE BEGINNING</small>
              <strong>Founding Member</strong>
            </span>
          </label>
          <p>
            All member benefits, plus founding recognition and launch
            privileges.
          </p>
          <div className="price">
            {price.symbol}
            {price.founding.toLocaleString("en-US")}
            <small>{currency} / year</small>
          </div>
          <ButtonLink
            secondary
            to={`/join?plan=founding&currency=${currency}&billing=annual`}
          >
            Continue with founding
          </ButtonLink>
        </div>
        <div className="sponsored-row">
          <div>
            <h3>Ambition should have a way in.</h3>
            <p>
              Sponsored memberships are intended for women who cannot yet pay,
              funded as partner places open.
            </p>
          </div>
          <Link className="text-link" to="/join?plan=sponsored">
            Explore sponsored membership
          </Link>
        </div>
        <p className="form-notice">
          These are the Academy’s published prices. We’ll confirm current
          availability, terms and the programmes open to you before you join.
        </p>
      </section>
      <section id="benefits" className="benefits-section section">
        <div className="wrap two-col">
          <div>
            <h2>
              A network.
              <br />A library.
              <br />
              <em>A shared ambition.</em>
            </h2>
            <p>
              Membership is designed to connect the Academy’s books,
              conversations and enterprise pathways. We’ll introduce each
              benefit as its programme opens.
            </p>
          </div>
          <div>
            <table className="benefits-table">
              <caption className="sr-only">
                Planned membership benefits comparison
              </caption>
              <thead>
                <tr>
                  <th>Planned benefit</th>
                  <th>Member</th>
                  <th>Founding</th>
                </tr>
              </thead>
              <tbody>
                {memberBenefits.map((b) => (
                  <tr key={b}>
                    <th scope="row">{b}</th>
                    <td>
                      <Check size={17} aria-label="Included when launched" />
                    </td>
                    <td>
                      <Check size={17} aria-label="Included when launched" />
                    </td>
                  </tr>
                ))}
                {[
                  "Signed first edition of Book One",
                  "Name printed among Founding Members",
                  "Founding rate held while membership continues",
                  "Conference showcase and priority invitation",
                  "Founding Passport card when launched",
                ].map((b) => (
                  <tr key={b}>
                    <th scope="row">{b}</th>
                    <td>—</td>
                    <td>
                      <Check size={17} aria-label="Planned founding benefit" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="membership-next section">
        <div className="wrap two-col">
          <div>
            <h2>
              Compare here.
              <br />
              <em>Continue when ready.</em>
            </h2>
          </div>
          <div>
            <p>
              Choose the option that feels right. We’ll carry it into a short
              summary, then you can speak directly with the team before making
              any commitment.
            </p>
            <ButtonLink
              to={`/join?plan=${plan}&currency=${currency}&billing=${annual ? "annual" : "monthly"}`}
            >
              Continue with this selection
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="wrap section two-col">
        <div>
          <h2>
            Your questions,
            <br />
            <em>thoughtfully answered.</em>
          </h2>
          <Link to="/faq">All questions </Link>
        </div>
        <FAQ items={faq} />
      </section>
    </>
  );
}
