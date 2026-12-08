import { describe, expect, it } from "vitest";
import { availability, launchAvailability } from "./availability";
import {
  contact,
  enquiryMessages,
  enquiryTopicFor,
  whatsappUrl,
} from "./contact";
import {
  membershipPlans,
  membershipPrice,
  isMembershipPlan,
  isMembershipCurrency,
} from "./membership";
import { books, cover } from "./content";
import { findKitsoResponse, kitsoTopics } from "../services/kitso";

describe("Phase 3.1 customer experience models", () => {
  it("keeps availability explicit and free of invented dates", () => {
    expect(launchAvailability).toHaveLength(8);
    expect(availability.bookOne.state).toBe("editorial");
    expect(availability.passport.state).toBe("development");
    expect(availability.highTea.state).toBe("date-tba");
    expect(
      launchAvailability.some((item) =>
        /\b20\d{2}\b/.test(`${item.label} ${item.description}`),
      ),
    ).toBe(false);
  });

  it("uses one verified contact destination and topic-specific messages", () => {
    expect(contact.whatsappNumber).toBe("26778594449");
    expect(whatsappUrl("membership")).toContain(
      `wa.me/${contact.whatsappNumber}`,
    );
    expect(decodeURIComponent(whatsappUrl("membership"))).toContain(
      enquiryMessages.membership,
    );
    expect(enquiryTopicFor("Workshop hosting")).toBe("workshops");
    expect(enquiryTopicFor("Founding membership interest")).toBe(
      "founding-membership",
    );
  });

  it("validates membership selections and preserves verified prices", () => {
    expect(Object.keys(membershipPlans)).toEqual([
      "member",
      "founding",
      "sponsored",
    ]);
    expect(membershipPrice("member", "USD", "monthly")?.amount).toBe(30);
    expect(membershipPrice("member", "USD", "annual")?.amount).toBe(300);
    expect(membershipPrice("founding", "BWP", "annual")?.amount).toBe(5000);
    expect(membershipPrice("sponsored", "USD", "monthly")).toBeNull();
    expect(isMembershipPlan("invented")).toBe(false);
    expect(isMembershipCurrency("constructor")).toBe(false);
    expect(isMembershipPlan("constructor")).toBe(false);
    expect(isMembershipPlan("__proto__")).toBe(false);
  });

  it("matches Kitso deterministically and handles unknown questions honestly", () => {
    expect(kitsoTopics.length).toBeGreaterThanOrEqual(10);
    expect(findKitsoResponse("Where should a beginner start?")?.id).toBe(
      "begin",
    );
    expect(findKitsoResponse("How much is founding membership?")?.id).toBe(
      "membership",
    );
    expect(findKitsoResponse("quantum weather on mars")).toBeNull();
    expect(
      findKitsoResponse("Tell me about the SHE.AI Entrepreneurship Passport")
        ?.id,
    ).toBe("passport");
    expect(findKitsoResponse("Digital Confidence")?.question).toBe(
      "Digital Confidence",
    );
    expect(findKitsoResponse("AI Leadership")?.question).toBe("AI Leadership");
  });

  it("keeps Book One associated with its official cover", () => {
    expect(books).toHaveLength(100);
    expect(books[0].t).toBe("The Future Belongs to Her");
    expect(cover(books[0])).toContain("/images/book-one-original.jpg");
    expect(cover(books[1])).toContain("/images/covers/002.jpg");
  });
});
