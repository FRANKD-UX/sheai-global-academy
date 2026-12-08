import {
  isMembershipCurrency,
  isMembershipPlan,
  type BillingPeriod,
  type MembershipCurrency,
  type MembershipPlanId,
} from "../data/membership";

export interface MembershipSelection {
  plan: MembershipPlanId;
  currency: MembershipCurrency;
  billing: BillingPeriod;
}

export function membershipPlan(params: URLSearchParams): MembershipSelection {
  const plan = params.get("plan");
  const currency = params.get("currency");
  const billing = params.get("billing");
  return {
    plan: isMembershipPlan(plan) ? plan : "member",
    currency: isMembershipCurrency(currency) ? currency : "USD",
    billing: billing === "annual" ? "annual" : "monthly",
  };
}
