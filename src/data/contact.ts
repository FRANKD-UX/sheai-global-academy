export const contact = {
  whatsappNumber: "26778594449",
  whatsappDisplay: "+267 78594449",
  whatsappLabel: "WhatsApp the SHE.AI team",
} as const;

export type EnquiryTopic =
  | "general"
  | "membership"
  | "founding-membership"
  | "book-one"
  | "workshops"
  | "passport"
  | "high-tea"
  | "conference"
  | "institution"
  | "partnership"
  | "girls"
  | "ventures"
  | "newsletter";

export const enquiryMessages: Record<EnquiryTopic, string> = {
  general: "Dumela, I would like to learn more about SHE.AI.",
  membership: "Dumela, I would like more information about SHE.AI Membership.",
  "founding-membership":
    "Dumela, I would like more information about SHE.AI Founding Membership.",
  "book-one":
    "Dumela, I would like more information about The Future Belongs to Her.",
  workshops: "Dumela, I would like more information about SHE.AI workshops.",
  passport:
    "Dumela, I would like more information about the SHE.AI Global Entrepreneurship Passport.",
  "high-tea":
    "Dumela, I would like more information about the SHE.AI Digital High Tea.",
  conference:
    "Dumela, I would like more information about the SHE.AI Global Conference.",
  institution:
    "Dumela, I would like to discuss a SHE.AI programme for my organisation.",
  partnership: "Dumela, I would like to discuss a partnership with SHE.AI.",
  girls: "Dumela, I am an adult enquiring about SHE.AI Girls.",
  ventures:
    "Dumela, I would like more information about the SHE.AI Ventures vision.",
  newsletter: "Dumela, I would like to hear about future SHE.AI announcements.",
};

export function whatsappUrl(topic: EnquiryTopic = "general") {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(enquiryMessages[topic])}`;
}

export function enquiryTopicFor(label: string): EnquiryTopic {
  const value = label.toLowerCase();
  if (value.includes("founding")) return "founding-membership";
  if (value.includes("membership")) return "membership";
  if (value.includes("workshop")) return "workshops";
  if (value.includes("passport")) return "passport";
  if (value.includes("book") || value.includes("release")) return "book-one";
  if (value.includes("high tea")) return "high-tea";
  if (value.includes("conference")) return "conference";
  if (value.includes("girl")) return "girls";
  if (value.includes("venture")) return "ventures";
  if (value.includes("partner") || value.includes("sponsor"))
    return "partnership";
  if (value.includes("institution") || value.includes("organisation"))
    return "institution";
  if (value.includes("newsletter")) return "newsletter";
  return "general";
}
