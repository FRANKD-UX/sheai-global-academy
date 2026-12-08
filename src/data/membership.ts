export const prices = {
  USD: { monthly: 30, annual: 300, founding: 370, symbol: "$" },
  BWP: { monthly: 450, annual: 4500, founding: 5000, symbol: "P" },
  ZAR: { monthly: 550, annual: 5500, founding: 6800, symbol: "R" },
} as const;
export type Currency = keyof typeof prices;
export type MembershipPlan = "member" | "founding" | "sponsored";
export function membershipSelection(params: URLSearchParams) {
  const raw = params.get("plan"),
    currency = params.get("currency");
  return {
    plan: (["member", "founding", "sponsored"].includes(raw || "")
      ? raw
      : "member") as MembershipPlan,
    currency: (currency && Object.hasOwn(prices, currency)
      ? currency
      : "USD") as Currency,
    annual: raw === "founding" || params.get("billing") === "yearly",
  };
}
export function joinPath(
  plan: MembershipPlan,
  currency: Currency,
  annual: boolean,
) {
  return `/join?${new URLSearchParams({ plan, currency, billing: plan === "founding" || annual ? "yearly" : "monthly" })}`;
}
export const membershipNames = {
  member: "SHE.AI membership",
  founding: "Founding membership",
  sponsored: "Sponsored membership",
} as const;
export function membershipPrice(
  plan: MembershipPlan,
  currency: Currency,
  annual: boolean,
) {
  const p = prices[currency];
  return plan === "sponsored"
    ? "Availability and support to be confirmed"
    : `${p.symbol}${(plan === "founding" ? p.founding : annual ? p.annual : p.monthly).toLocaleString("en-US")} ${currency} / ${plan === "founding" || annual ? "year" : "month"}`;
}
