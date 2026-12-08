# Phase 3 — final polish and client presentation

> Deployment update (8 December 2026): Phase 3 was subsequently merged as c998dff and published to gh-pages revision 12391f5139cadf8484d9c72c4b70ea9502532d55, independently confirmed built and verified live. Statements below about unchanged live branches or review-only assets describe the historical task state. Phase 3.1 is a new review branch and is not deployed by this update.


## Review status

Implemented on `phase-3/client-presentation`, based on main `1c6bdea`. Phase 3 was subsequently merged as `c998dff` and published as gh-pages revision `12391f5139cadf8484d9c72c4b70ea9502532d55`. The live deployment and its routes were independently verified. The screenshots, tests and before/after comparisons below record the original Phase 3 review work; Phase 3.1 is a separate refinement branch awaiting review and deployment.

The frontend is ready for a client walkthrough and editorial review. That does not mean products, registration, payments, credentials or events are operational. Remaining organisational approvals are recorded in [the asset checklist](CLIENT-ASSET-CHECKLIST.md). The [presentation guide](CLIENT-PRESENTATION-GUIDE.md) provides a suggested walkthrough and review-build instructions.

## Discovery and authenticity

Inspected the live redesign, the original Welcome, Workshops, Passport and Author experiences in Chrome, the archived original source, Phase 2 documentation, production URL audit and current implementation. Desktop/mobile baseline screenshots precede the changes. [The internal audit](PHASE-3-VISUAL-AUDIT.md) records the genuine weaknesses selected for work.

The original has a typographic SHE/weave/AI composition and a ten-part weave. A standalone approved master logo package was not supplied. The established development wordmark is retained across navigation, footer and sharing graphics. The favicon keeps the existing gold S/aubergine treatment, now using an outlined Cormorant glyph rather than browser-dependent Georgia. Local PNG 32/192/512 and Apple 180 assets complement the SVG.

Two original monochrome explorations in [brand-concepts](brand-concepts/README.md) are explicitly unapproved discussion material. They are not imported into the application or promoted as official assets.

Pretty Segwai Themba’s name, role in the curriculum, source biography, Waseda/Japan background, St. Gallen selection and wider work remain source-based. No new qualifications or achievements were added. No approved founder portrait was supplied or found; the page remains text-led. Its book artwork is explicitly an authorship feature, not a photograph of the founder. The institutional principle “Unfamiliarity with a technology does not cancel existing intelligence” is reproduced from the original framework, attributed as a framework principle rather than an invented personal quotation. Final biography approval remains with the founder.

The institute name, ten-level framework, product status and source WhatsApp contact remain visible. No social accounts, partner logos, accreditation or testimonials were invented.

## Implemented visual and customer-experience improvements

- The smallest-screen hero retains “The future belongs to her.” with more deliberate wrapping. Supporting copy explicitly identifies an AI education and leadership academy for women and girls. The primary action is visible in the tested first views.
- Mobile navigation now retains a compact visible Join SHE.AI action using the existing button geometry. Announcement text is direct and factual. Closing navigation with Escape returns keyboard focus to its toggle.
- Founder storytelling pairs a proportionate original Book One cover with the educational philosophy. Mobile places the philosophy before the artwork. The verified biography remains intact; “Invite the founder” reaches the existing enquiry form.
- Homepage founder identification is more explicit. “Become a founder” becomes “Explore founding membership”, avoiding ambiguity about the organisational founder. Workshop registration copy becomes “Enquire about open workshops”, preserving its contact destination and honest availability.
- The repeated collaboration photo in Learn/Lead/Build is replaced by a restrained typographic institutional-purpose composition. The stronger audience-discovery photograph remains; the homepage retains its meaningful learning, books, Passport, girls, events, membership and institutional entry points.
- Reading widths, heading balance, catalogue descriptions/metadata, pathway text, form notices, captions and ecosystem status text receive selective proportion adjustments. The typefaces, source button tokens and master colour system remain unchanged.
- Footer labels and contact links are more readable. Direct founder, institute, standard membership and founding membership links improve discovery. Contact target heights were increased after an automated accessibility finding.

These are editorial presentation changes, not new organisational facts. Existing participation forms still validate and review temporary page state without transmission. No payment, registration or activation success has been introduced.

### Fidelity ledger

| Foundation | Final treatment |
| --- | --- |
| Flagship hero, warm photography, Cormorant/Manrope, ivory/aubergine | Preserved; smallest-screen wrapping and explicit supporting description refined |
| Source rounded buttons, ten curriculum colours and original product terminology | Preserved; compact mobile sizing and label legibility refined |
| All 100 titles/covers and publishing collections | Preserved; metadata/caption readability refined, no new manuscripts or covers |
| Passport ten editions, evidence, houses, roadmap and ecosystem | Preserved; caption/status text refined, keyboard/selection regression-tested |
| Institutional/community compositions and source availability distinctions | Preserved; no replacement photography, false social proof or new operational claims |

## Photography and cultural direction

Both established conceptual campaign photographs are retained with their warm, coherent lighting. No new photograph was generated. Existing desktop/mobile compositions were inspected for subject cropping and text contrast; no evidence justified replacing successful hero or campaign crops. Removing the duplicated homepage use improves rhythm without diluting the campaign. The existing source weave, curriculum identity and Botswana-rooted narrative remain the cultural foundation; no additional decorative pattern system was imposed.

Sharing artboards reuse the conceptual hero/community photographs or verified source covers. The two photographic sharing images explicitly identify conceptual campaign imagery. Source artwork is not evidence of publication. Rights and final artwork approvals remain in the checklist and [imagery provenance](IMAGERY.md).

## External brand presentation and metadata

Ten purpose-designed 1200×630 JPEG artboards cover Home, Academy, Hundred Books, Passport, Girls, Membership, Partnerships, High Tea, Global Conference and Her Voices. They use local typography, the established wordmark and source weave, with appropriate product-specific layouts. They are not screenshots of web pages. Events and development products retain explicit status language; conceptual Passport artwork makes no issuance or accreditation claim.

`src/data/metadata.ts` centralises titles, descriptions, sharing images and alt text. All 100 book, ten pathway and thirty workshop detail descriptions remain specific to their verified source items. Browser and SPA route updates set canonical, OG URL/title/description/image/alt/dimensions and Twitter summary metadata. The existing sitemap and verified organisation structured data remain unchanged.

`scripts/sharing-html.mjs` checks all 183 prerendered HTML documents for canonical/OG/Twitter consistency, meaningful descriptions, correct sharing image URL bases, alt text, 1200×630 JPEG dimensions and asset sizes below 250KB. It runs after the unchanged production HTML URL audit. Asset generation is an intentional design-time command, `npm run assets:brand`; it adds no runtime dependency. Normal page loads do not request the sharing graphics.

The sharing URLs were published with Phase 3 and verified live under the repository base path. At the original review handoff they existed only in the review build; publication followed the user’s explicit instruction after the PR was merged. Phase 3.1 additions remain in their separate review branch.

## Visual review evidence

Two refinement passes were captured and reviewed before the final production captures. Pass one exposed a footer target-size regression; pass two increased those targets and improved the compact membership label. The final captures show the corrected production build.

- [Baseline](screenshots/phase-3/baseline/): initial redesign desktop/mobile, first views and original-site references.
- [First review](screenshots/phase-3/pass-1/) and [second review](screenshots/phase-3/pass-2/).
- [Final](screenshots/phase-3/final/): all thirteen requested page surfaces at desktop/mobile, both navigation states, 320/375/430/768 first views and tablet Passport.
- Final [visual audit JSON](screenshots/phase-3/final/visual-audit.json): no overflow or broken images across the 26 main captures, no page errors or failed requests.

| Comparison | Before | After |
| --- | --- | --- |
| Smallest hero | [Baseline](screenshots/phase-3/baseline/home-320.jpg) | [Final](screenshots/phase-3/final/home-320.jpg) |
| Founder | [Baseline](screenshots/phase-3/baseline/founder-desktop.jpg) | [Final](screenshots/phase-3/final/founder-desktop.jpg) |
| Mobile navigation | [Baseline](screenshots/phase-3/baseline/navigation-mobile.jpg) | [Final](screenshots/phase-3/final/navigation-mobile.jpg) |
| Flagship Passport | [Baseline](screenshots/phase-3/baseline/passport-mobile.jpg) | [Final](screenshots/phase-3/final/passport-mobile.jpg) |
| Membership | [Baseline](screenshots/phase-3/baseline/membership-mobile.jpg) | [Final](screenshots/phase-3/final/membership-mobile.jpg) |

## Executed verification

| Command/check | Result |
| --- | --- |
| npm install, existing lockfile | Up to date; 218 packages audited, zero reported vulnerabilities |
| npm run lint | Passed |
| npm run typecheck | Passed |
| npm run test | 13 Vitest tests and five Node production-pipeline tests passed |
| PRERENDER_PORT=4186 npm run build:pages | Passed; 182 routes and custom 404 generated |
| Build URL guard / npm run assert:production-html | Passed across 183 HTML files; valid base paths, existing referenced assets, no localhost/loopback/development URL references |
| Build sharing metadata audit | Passed across 183 HTML files; ten valid 1200×630 images |
| npm run test:e2e | 40 passed, 7.4 minutes; no tests disabled |
| verify:pages against completed production preview | All 182 routes plus 404, direct links/reloads, images, filtering, mobile navigation, Passport and ecosystem checks passed under /sheai-global-academy/ |
| Sharing/favicon HTTP check | All fifteen assets returned 200 under the deployment base |
| git diff --check | Passed |

The first complete browser run caught two accessibility failures caused by the added footer’s closely spaced contact links; the links were corrected and the complete 40-test suite rerun successfully. An initial static-route check overlapped prerender output generation and saw the temporary empty build shell; verification was rerun successfully against the completed build on a fresh preview. Neither failure was suppressed.

The browser tests cover the six requested audience journeys through learning/Future Map, professional workshops/books, entrepreneurship/Ventures/Passport, corporate enquiries, adult parent/educator enquiries and founding membership selection. Existing validation, book saving, search, selection, reduced-motion configuration and responsive checks remain active. Five Phase 3 tests add mobile first-view membership/focus, authentic founder enquiry, ten sharing identities, accessibility coverage and visitor destinations. Three new unit tests cover the sharing inventory, route identity and 140 distinct educational detail descriptions.

Axe checks cover the modified header/footer, founder, books, Passport and existing major public pages against WCAG A/AA tags including 2.2. Focus visibility, mobile Escape return, non-colour selected states, existing modal behaviour and reduced motion remain supported. Automated results are not formal accessibility certification or a complete manual screen-reader audit.

## Measured performance

Three fresh Chrome contexts per version: 390×844, cache disabled, CPU 4× slowdown, 1.6Mbps download/750Kbps upload, 150ms latency. Observers run through network idle plus three seconds. These are local lab samples; no Lighthouse score, field Core Web Vitals, INP measurement or guaranteed production speed is claimed.

| Median metric | Phase 2.1 baseline | Phase 3 |
| --- | ---: | ---: |
| Largest contentful paint | 3,400ms | 3,260ms |
| First contentful paint | 1,440ms | 1,372ms |
| Observed layout shift | 0.00331 | 0.00025 |
| Observed long-task blocking | 263ms | 174ms |
| Encoded transfer, each run | 547,781 bytes | 552,889 bytes |
| Requests, each run | 12 | 12 |

[Baseline samples](screenshots/phase-3/performance-baseline.json) and [final samples](screenshots/phase-3/performance-final.json) retain the raw data. Small samples and machine scheduling limit causal conclusions. The approximately 5KB transfer increase accompanies metadata and small visual refinements; hero image quality, local font loading, lazy below-fold images and route splitting are preserved. Sharing graphics do not add ordinary page requests. No performance library or new runtime dependency was added.

## Tools, approvals and limitations

The requested frontend-skill was not installed; the official installer was attempted but its curated frontend-skill path was unavailable. The available official `frontend-app-builder` instructions guided preservation of the accepted design and rendered visual review. Browser/IAB and performance MCP tools were not exposed; Playwright/system Chrome and CDP supplied actual evidence. Native SVG/HTML was appropriate for typography and the existing vector system, so replacement campaign imagery was not generated.

Client approval is still needed for master logo assets, actual founder photography/biography, campaign and cover rights, final Passport artwork, membership terms, confirmed event information, legal documents and any real partnership/social claims. These are documented rather than fabricated. The frontend provides appropriate honest temporary treatments. Backend services remain a separate future scope. The original review branch was delivered without changing live main/gh-pages; the subsequent merge and publication are recorded above. Phase 3.1 has its own review and deployment status.
