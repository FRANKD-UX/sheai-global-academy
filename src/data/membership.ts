export type MembershipPlanId = "member" | "founding" | "sponsored";
export type MembershipCurrency = "USD" | "BWP" | "ZAR";
export type BillingPeriod = "monthly" | "annual";

export const membershipPrices = {
  USD: { monthly: 30, annual: 300, founding: 370, symbol: "$" },
  BWP: { monthly: 450, annual: 4500, founding: 5000, symbol: "P" },
  ZAR: { monthly: 550, annual: 5500, founding: 6800, symbol: "R" },
} satisfies Record<
  MembershipCurrency,
  { monthly: number; annual: number; founding: number; symbol: string }
>;

export const membershipPlans = {
  member: {
    id: "member",
    name: "SHE.AI Member",
    eyebrow: "THE CONNECTED JOURNEY",
    summary: "Books, conversation, learning and a place for your venture.",
    benefits: [
      "Every new book first, when launched",
      "A seat at each Digital High Tea, when scheduled",
      "Member programme pricing and future Member Circle access",
    ],
  },
  founding: {
    id: "founding",
    name: "Founding Member",
    eyebrow: "PART OF THE BEGINNING",
    summary:
      "Intended member benefits, founding recognition and launch privileges.",
    benefits: [
      "Intended standard member benefits",
      "Signed first edition and founding recognition, when available",
      "Priority invitations connected to the opening chapter",
    ],
  },
  sponsored: {
    id: "sponsored",
    name: "Sponsored Membership",
    eyebrow: "AMBITION SHOULD HAVE A WAY IN",
    summary: "Intended partner-funded places for women who cannot yet pay.",
    benefits: [
      "Availability depends on funded partner places",
      "No price or allocation is confirmed",
      "The Academy can explain the current participation route",
    ],
  },
} satisfies Record<
  MembershipPlanId,
  {
    id: MembershipPlanId;
    name: string;
    eyebrow: string;
    summary: string;
    benefits: string[];
  }
>;

export function isMembershipPlan(
  value: string | null,
): value is MembershipPlanId {
  return !!value && Object.hasOwn(membershipPlans, value);
}

export function isMembershipCurrency(
  value: string | null,
): value is MembershipCurrency {
  return !!value && Object.hasOwn(membershipPrices, value);
}

export function membershipPrice(
  plan: MembershipPlanId,
  currency: MembershipCurrency,
  billing: BillingPeriod,
) {
  if (plan === "sponsored") return null;
  const prices = membershipPrices[currency];
  const amount =
    plan === "founding"
      ? prices.founding
      : billing === "annual"
        ? prices.annual
        : prices.monthly;
  return {
    amount,
    symbol: prices.symbol,
    period: plan === "founding" || billing === "annual" ? "year" : "month",
  };
}
