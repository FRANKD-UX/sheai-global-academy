import { BrandWeave } from "../components/BrandWeave";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check } from "lucide-react";
import { faq, memberBenefits } from "../data/content";
import { TextLink, FAQ, PageIntro } from "../components/UI";
import { InterestForm } from "../components/Forms";
export default function Membership({
  founding = false,
  join = false,
}: {
  founding?: boolean;
  join?: boolean;
}) {
  const [params] = useSearchParams();
  const [plan, setPlan] = useState(
    founding ? "founding" : params.get("plan") || "member",
  );
  const [annual, setAnnual] = useState(false);
  const [currency, setCurrency] = useState<"USD" | "BWP" | "ZAR">("USD");
  const prices = {
    USD: { monthly: 30, annual: 300, founding: 370, symbol: "$" },
    BWP: { monthly: 450, annual: 4500, founding: 5000, symbol: "P" },
    ZAR: { monthly: 550, annual: 5500, founding: 6800, symbol: "R" },
  };
  const price = prices[currency];
  return (
    <>
      <PageIntro
        eyebrow={
          join
            ? "BEGIN YOUR SHE.AI JOURNEY"
            : founding
              ? "THE FOUNDING CHAPTER"
              : "SHE.AI MEMBERSHIP"
        }
        title={
          founding
            ? "Be part of the beginning."
            : join
              ? "Explore SHE.AI membership."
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
            Conceptual membership identity artwork. Benefits depend on launches;
            no membership is activated or paid for here.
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
          <button
            className="button"
            onClick={() => {
              setPlan("member");
              document
                .getElementById("membership-interest")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Select membership
          </button>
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
          <button
            className="button secondary"
            onClick={() => {
              setPlan("founding");
              document
                .getElementById("membership-interest")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Select founding
          </button>
        </div>
        <div className="sponsored-row">
          <div>
            <h3>Ambition should have a way in.</h3>
            <p>
              Sponsored memberships are intended for women who cannot yet pay,
              funded as partner places open.
            </p>
          </div>
          <button
            className="text-link"
            onClick={() => {
              setPlan("sponsored");
              document
                .getElementById("membership-interest")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore sponsored membership
          </button>
        </div>
        <p className="form-notice">
          Published prices from the existing academy. Benefits depend on future
          launches. No payment or activation is available here; confirm prices,
          terms and availability with SHE.AI.
        </p>
      </section>
      <section id="benefits" className="benefits-section section">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">THE VALUE OF BELONGING</p>
            <h2>
              A network.
              <br />A library.
              <br />
              <em>A shared ambition.</em>
            </h2>
            <p>
              Membership connects the Academy’s vision. Book One is in
              editorial, and the Passport, Capital and Markets are in
              development. These are intended benefits, not a promise of
              immediate delivery.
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
      <section id="membership-interest" className="wrap section two-col">
        <div>
          <p className="eyebrow">YOUR SELECTED INTEREST</p>
          <h2>
            {plan === "founding"
              ? "Founding membership."
              : plan === "sponsored"
                ? "Sponsored membership."
                : "SHE.AI membership."}
          </h2>
          <p>
            This is the first step in exploring your interest. Your selection
            does not reserve a place or create an account.
          </p>
          <TextLink to="/contact">Speak to the team directly</TextLink>
          {!founding && (
            <TextLink to="/membership/founding">
              Learn about the founding chapter
            </TextLink>
          )}
        </div>
        <InterestForm
          key={plan}
          kind={`${plan === "founding" ? "Founding" : plan === "sponsored" ? "Sponsored" : "SHE.AI"} membership interest`}
        />
      </section>
      <section className="wrap section two-col">
        <div>
          <p className="eyebrow">BEFORE YOUR NEXT STEP</p>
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
