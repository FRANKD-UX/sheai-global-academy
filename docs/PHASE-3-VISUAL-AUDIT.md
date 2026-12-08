# Phase 3 baseline audit

Baseline: live Phase 2.1, main commit 1c6bdea; desktop 1440×1000 and mobile 390×844, plus 320, 375, 430 and 768 first views. Original Welcome, Workshops, Passport and Author inspected in Chrome. Sources: Phase 2 report, design system, imagery provenance, production URL audit and current source.

Preserve: flagship hero and photography, ivory/aubergine, Cormorant/Manrope, source-rounded buttons, source curriculum colours, all 100 source covers, Passport variants/framework, ecosystem and page architecture.

Genuine weaknesses selected for implementation:

1. Browser/share identity: Georgia S favicon differs from established editorial type; no PNG/touch icon; all routes reuse a generic hero OG image; no route-specific sharing URL/image alt/Twitter metadata. Metadata needs one typed source and a production HTML check.
2. Founder: no genuine portrait supplied. Huge book-only figure with caption at the bottom of an otherwise empty column delays the actual philosophy. Retain the source cover as authorship evidence, reduce it and pair with verified institutional philosophy. Keep biography/achievements unchanged.
3. Mobile: 320px hero makes ‘The future’ split unnecessarily. Keep headline but tune its smallest-width scale. Membership action is only inside the menu. Restore a compact visible header action with the existing button geometry, keeping tap targets and gutters.
4. Conversion: homepage ‘Become a founder’ is ambiguous; use ‘Explore founding membership’. Institutional footer omits direct membership/founder discovery. Workshop ‘Join’ can imply an active registration; clarify enquiry action while preserving destination.
5. Legibility: 8–10px catalogue metadata/captions and form notices are disproportionately small. Increase practical labels and product descriptions selectively, rather than changing all typography.
6. Photography repetition: homepage JourneyFinder and Learn/Lead/Build repeat the same photograph near one another. Preserve the stronger audience finder image; let the three-pillar composition use its existing typographic structure with a concise institutional link instead of repeating the photograph.
7. Product layout: preserve current Passport and collections. Check art captions, level selection touch targets, book-spine long names, ecosystem detail states and mobile gutter alignment in the final captures.

Brand provenance: the original identity is a typographic SHE/weave/AI composition, with an embedded ten-part weave; no standalone client master-logo file or approved founder portrait was supplied. Keep the established development wordmark. Refine the existing S favicon to the established Cormorant letter, without promoting a new logo. Any future mark options stay in docs/brand-concepts and remain unapproved.

Tools: frontend-skill installation retried via the official installer; curated path not found. Available official frontend-app-builder applied. No Browser/IAB or performance MCP is exposed; Playwright/system Chrome and CDP are the fallback. Native SVG/HTML suits the existing vector brand system and sharing typography, so no replacement campaign imagery is generated.
