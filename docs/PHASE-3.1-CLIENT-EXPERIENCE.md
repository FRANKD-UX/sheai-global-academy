# Phase 3.1 — client experience and launch preparation

## Delivery and deployment status

Implemented in the existing repository on `phase-3.1/client-experience`, based on merged main `c998dff`. Phase 3 is independently confirmed live on GitHub Pages as `12391f5139cadf8484d9c72c4b70ea9502532d55`. Phase 3.1 is a separate review build and has not been merged or deployed. No actual domain, DNS, authentication, payments, AI service, email delivery or learning backend was introduced.

This report distinguishes source implementation, verified local production output and the actual live deployment. Publication does not constitute organisational approval. Client dependencies remain in [CLIENT-ASSET-CHECKLIST.md](CLIENT-ASSET-CHECKLIST.md); the [presentation guide](CLIENT-PRESENTATION-GUIDE.md) and [design freeze checklist](DESIGN-FREEZE-CHECKLIST.md) support a controlled review rather than another redesign.

## Discovery and accepted visual foundation

Read Phase 2, Phase 3, the production URL audit, client checklist, content/architecture records and current source. Captured fresh live desktop/mobile baselines for the homepage, books, membership, Join and contact. Revisited the original Welcome, Passport, Workshops and Kitso implementation. The hosting badge initially covered the original guide launcher; reference inspection used the actual DOM action and dismissed the original name prompt without submitting personal information.

The official skill installer was retried for `frontend-skill`; the curated path remains unavailable. The available official frontend-app-builder instructions guided refinement of the existing accepted system. No Browser/IAB tool was exposed, so Playwright/system Chrome provided actual rendered inspection. The existing-system exception applies: no new campaign, logo, mascot, photograph or redesign concept was generated. Native interface components extend the accepted baseline instead.

The established hero headline, editorial typefaces, ivory/aubergine/violet, rounded button tokens, ten original curriculum colours, 100 official source covers, Passport collection/framework/houses/roadmap, ecosystem, sub-brand imagery and social art are preserved. No decorative diagonal arrows were added.

## Kitso restored

The original identifies Kitso as “Your SHE.AI guide” and explains that Kitso means knowledge in Setswana. The restored identity uses the existing source weave and typography, without a new character, robot, sparkle or live-agent representation.

Ask Kitso is an intentional header, mobile-menu and footer action. There is no floating widget, auto-opened conversation or typing simulation. A native dialog offers eleven curated questions, relevant follow-ups, deterministic title/level/topic search and an honest unknown-answer response. Existing book and curriculum models supply precise results; availability comes from the shared product configuration. The guide links to meaningful existing routes and the new launch overview. It makes clear that current guidance is curated and a future AI-powered guide is planned.

`data/kitso.ts` owns the typed topic knowledge. `features/kitso/service.ts` owns the deterministic `GuideService`/`GuideAnswer` boundary; presentation lives in its own lazy component. Exact supplied questions and explicit product terms take precedence over generic price/availability/entrepreneurship keywords. This prevents a Passport question being mistaken for general business guidance or a book-price question being mistaken for membership pricing. No conversation or personal question is stored, and no external AI request occurs. A future asynchronous provider can extend that boundary with separately authorised consent, provenance and service handling; it does not require rebuilding the guide presentation.

The dialog supports keyboard focus, native modality, Escape, a persistent close control, focus restoration and a separate scrolling reading area. Newly selected answers receive focus and are brought into view. The initial review exposed focus loss and a sticky-header overlap; the final composition separates header and body, with an explicit overlap regression assertion. Mobile dismissal returns to the navigation toggle when its original menu entry no longer exists.

## Book One identity and authorised preview

The homepage audit found a deliberate publishing composition, not a wrong-cover bug. Digital Confidence (Book Two) is secondary background artwork; The Future Belongs to Her is larger and in the foreground with its correct destination/alt text. Book One detail, catalogue, chapter feature, related learning and sharing collection retain the source artwork. No official cover was replaced.

Automated checks preserve all 100 unique identifiers, title routes and cover associations, including the special original Book One cover and numbered source covers. The foreground/background source associations are guarded. Original publishing artwork, book metadata and author attribution remain intact.

`LearningPreviewContent` and `LearningPreview` provide a reusable model for authorised extracts, chapter introductions, objectives, explanations, practical exercises, reflections and knowledge checks. The public Book One implementation supplies only verified source chapter questions with a chapter selector and a non-persisted outline counter. It explicitly states that no authorised manuscript or lesson sample has been supplied. No extract, exercise, answer key or founder-authored lesson was invented. The existing complete chapter-question explorer remains available.

The optional authorised-sample field is not populated publicly. Future content, LMS, progress, assessment and access-control boundaries are documented in [FUTURE-BACKEND-INTEGRATION.md](FUTURE-BACKEND-INTEGRATION.md).

## Membership, Join and real contact

Membership remains the decision surface: source prices/currencies/billing, intended benefits, founding recognition, sponsored participation, FAQs and selection. Standard USD30 monthly/USD300 annually and founding USD370 annually remain unchanged, along with existing BWP/ZAR prices. All prices now come from one typed configuration.

Join is a focused enquiry rather than a second membership page. Validated URL parameters carry plan, currency and billing; invalid values, including inherited object keys, fall back safely. It presents the selected option/price, a brief intended-benefit summary, availability, a change-selection link and clear contact steps. It has no payment fields, account creation or simulated activation. Standard/founding/sponsored options use the existing brand language; the summary is a selected interest, not an issued credential.

The live-looking Sign In action was removed from primary chrome in favour of Kitso. The existing useful public future-member preview remains reachable through an explicitly labelled footer link; no authentication is implied.

`data/contact.ts` is the authoritative verified WhatsApp number and topic-message configuration. `ContactAction` reuses it in footer, contact, Join, preview forms and contextual interest paths. Source-verified book/workshop identifiers can prepare the relevant title, while arbitrary form values and personal questions never enter external URLs. The visitor intentionally opens WhatsApp, reviews the topic-only message and chooses whether to send it. No message is sent automatically.

Contact is organised around enquiry intent and puts the real channel first; its useful future form remains behind an explicit preview disclosure. Existing forms retain validation and honest local review, with direct contact available before completion. The newsletter modal no longer collects an email while delivery is unavailable; it offers launch information and a verified contact alternative without claiming subscription success. No email, telephone, domain or social account was invented.

## Availability and launch information

`data/availability.ts` centralises available discovery, editorial/forthcoming publishing, planned learning/membership, products in development and unconfirmed events. Kitso, launch, membership and practical product copy use this model; original library entries retain their per-book verified editorial/forthcoming labels. Public pages are not evidence of operational availability.

`/launch` is the only new route, justified as a readable overview linked from the homepage, footer, guide and participation paths. It groups available exploration, publishing/learning and participation/development. It is not a dated or chronological launch schedule. Book One, High Tea, workshops, membership, Passport, Girls, Ventures and institutions keep transparent availability descriptions. No release date, delivery agreement or booking is fabricated.

The route inventory is now 183 content routes plus the custom 404. Existing slugs, filters, direct routes, hash mappings and GitHub Pages base are preserved.

## Performance and deployment architecture

A fresh baseline uses the current Phase 3 production build rather than historical measurements. The initial local preview run exposed Vite’s no-trailing-slash homepage fallback; it was discarded and rerun against each actual directory HTML route. The committed baseline is the corrected run. `verify:pages` now also rejects a homepage canonical served for an internal route and consistently requests directory-slash paths.

Measured bottlenecks were the homepage hero transfer, full font files and institutional photograph; catalogue lead text also painted late. Four responsive 780/1080 WebP derivatives preserve the original image content/crops; originals remain available. Latin/extended-Latin/punctuation/currency WOFF2 subsets retain the existing typefaces/layout features, and two critical fonts are preloaded. Optional guide and form code are separate chunks; the homepage no longer imports the newsletter form stack. No runtime dependency was added. [ASSET-OPTIMIZATION.md](ASSET-OPTIMIZATION.md) records reproducible generation and future-script limitations.

`deployment.config.mjs` centralises public origin, base and indexing for Vite, SEO, metadata, prerendering and audits. The explicit Pages shortcut retains the existing target. A separately executed, non-deployed root-domain preview using the reserved `academy.example` example passed all 184 HTML URL/sharing/deployment assertions and 183 static routes plus 404. It proves frontend portability, not an official domain, DNS, HTTPS or ownership configuration. No CNAME was created.

The existing no-local-URLs/base-path/asset-existence guards are preserved. Additional assertions cover exact indexing policy, canonical/OG/Twitter identity, sitemap inventory/origin and source organisation JSON-LD. Negative tests reject local/mismatched configuration, stale sitemap origins and incorrect noindex policies. INDEXING_MODE=public preserves current public marketing indexing; preview sets noindex/nofollow and allows crawlers to read those tags, without advertising the preview sitemap. Join/search/future-access/404 are utility noindex surfaces. These changes are documented and not silently published. Robots/noindex are not security controls. See [CUSTOM-DOMAIN-READINESS.md](CUSTOM-DOMAIN-READINESS.md).

## Visual review and fidelity ledger

| Point | Preservation or intentional improvement |
| --- | --- |
| First viewport | Same flagship wording, photographs, typography, palette and primary journey; optional guide replaces misleading primary sign-in |
| Publishing | Same official Book One foreground and Book Two secondary collection role; no invented cover/extract |
| Passport/ecosystem | Existing ten colours, product art, evidence/house/roadmap and interactions retained |
| Membership | Decision-making presentation retained; duplicate Join replaced with concise selected-interest enquiry |
| Kitso | Source identity restored using existing weave/type; final separate reading area fixes focus and title overlap |
| Contact/footer | Real verified channel and clear labels; no new contact facts or misleading delivery claims |
| Mobile | Accepted compositions retained, intentional guide layout and selection controls inspected at small-phone/tablet/desktop widths |

Baseline and final native-size screenshots are compared with `view_image`. The homepage hero copy is unchanged from Phase 3; header action and requested launch entry are intentional deviations. The Book One, new Join/contact/launch and Kitso surfaces were reviewed through actual screenshots, with multiple passes rather than accepting initial output. Browser-only eagerly decoded lazy images are used for full-page evidence; production loading behaviour is unchanged.

The first browser runs also exposed an existing hover-then-click menu race: pointer entry opened a menu and the following click closed it. Pointer activation now consistently opens the menu; keyboard activation can toggle, and Escape/outside departure still dismiss. A targeted keyboard/audience/curriculum regression passed after the fix. A multi-page accessibility scan exceeded its old timeout while competing with prerendering; its budget was increased to 90 seconds without disabling checks. Source-accurate preview expectations, the new launch inventory and focused Join selectors were updated to reflect the authorised customer journey changes.

## Client approvals and remaining scope

No official master-logo package, actual founder portrait, final biography approval, institutional image permissions, approved domain/email/social accounts, authorised manuscript sample, confirmed events/facilitators, commercial/legal terms or partnership approval was invented. Existing temporary treatments remain honest. These are organisational decisions, not partially implemented public backend services. The frontend stays suitable for a professional walkthrough while approval and operational integrations remain separate.



## Executed validation

| Check | Actual result |
| --- | --- |
| Dependency installation | Existing lockfile; 218 packages, zero reported audit vulnerabilities |
| Lint / typecheck | Passed |
| Unit and pipeline tests | 17 Vitest plus nine Node tests passed, including negative URL/sitemap/indexing checks |
| Complete Playwright suite | 45 passed in 10.6 minutes after the final Kitso product-name correction; no checks disabled |
| Final Pages build | 183 content routes plus custom 404; all 184 URL, sharing and deployment assertions passed |
| Final production preview | All 183 own-route HTML responses plus 404 verified under /sheai-global-academy/; direct links/reloads, assets, filters, mobile menu, Passport, ecosystem, Join, launch and Kitso passed |
| Root-domain portability preflight | Root-path/noindex build and 183 static routes plus 404 passed; no domain or DNS configured. The final preview robots fetch policy was additionally verified with isolated fixtures |
| Visual audit | 32 desktop/mobile page records plus eight guide-width records; zero overflow, broken images, page errors or failed requests |
| Console audit | 21 representative production routes checked separately; see console-audit.json |
| Additional arrival checks | Footer Kitso and newsletter links arrive at destination headings; no accidental return to footer |
| Whitespace / source integrity | git diff --check passed; source IP and all 100 cover associations preserved |

Axe scans cover WCAG A/AA tags including 2.2 for the new guide, Join, launch/contact and the established public experiences. This is not formal accessibility certification or a complete assistive-technology audit. Meaningful early failures were corrected: guide focus/overlap, source-accurate chapter expectation, new route inventory, specific Join selectors and the pointer menu timing race. Resource-bound scan timeouts were addressed without removing coverage. No failed run is reported as passing.

## Reproducible mobile-viewport lab results

Three fresh contexts per page/version, cache disabled, 390×844, default DPR 1, CPU 4× slowdown, 1.6Mbps down/750Kbps up and 150ms latency. The final accepted samples ran after our regression browsers finished. These are local production-build viewport measurements, not physical-device or real-user data. Values below are medians. “Blocking” sums observed long-task time above 50ms during the measurement window; it is not a Lighthouse TBT score. Formal TBT/INP and field Core Web Vitals were not measured.

| Page | LCP before → final (ms) | CLS before → final | Observed blocking before → final (ms) | Total transfer before → final (KiB) |
| --- | ---: | ---: | ---: | ---: |
| Homepage | 3320 → 2204 | 0.00025 → 0.00000 | 204 → 226 | 539.9 → 370.4 |
| Passport | 1348 → 1356 | 0.01153 → 0.00000 | 132 → 76 | 424.7 → 356.1 |
| Book catalogue | 3668 → 1412 | 0.00016 → 0.00000 | 181 → 68 | 510.9 → 442.9 |
| Membership | 1120 → 1880 | 0.05311 → 0.00000 | 231 → 478 | 422.1 → 328.5 |
| Institutions | 3452 → 2932 | 0.00032 → 0.00000 | 191 → 65 | 587.7 → 429.4 |

| Page | Initial JS payload before → final (KiB) | Image payload before → final (KiB) | Font payload before → final (KiB) | Font requests before → final |
| --- | ---: | ---: | ---: | ---: |
| Homepage | 233.5 → 212.5 | 118.2 → 42.7 | 155.9 → 80.9 | 3 → 3 |
| Passport | 237.0 → 240.9 | 0.0 → 0.0 | 155.9 → 80.9 | 3 → 3 |
| Book catalogue | 239.2 → 243.7 | 78.7 → 78.7 | 155.9 → 80.9 | 3 → 3 |
| Membership | 236.3 → 216.0 | 0.0 → 0.0 | 155.9 → 80.9 | 3 → 3 |
| Institutions | 236.2 → 240.2 | 166.7 → 76.9 | 155.9 → 80.9 | 3 → 3 |

Homepage median LCP improved from 3.32s to 2.20s and total initial transfer fell approximately 31%. Catalogue median LCP improved from 3.67s to 1.41s. All final samples recorded zero observed layout shift. Four of five page medians meet the approximate 2.5s LCP target; institutions remains at 2.93s, improved from 3.45s, and is an explicit remaining performance target. Membership paints later than the baseline but remains below 2.5s; its blocking samples are variable and not uniformly improved. Further startup/rendering profiling and eventual field measurements are appropriate before claiming broader performance gains. No visual-quality reduction or architectural rewrite was used to force a score.

The first faster-paint run exposed a real catalogue CLS regression of 0.11776. Attribution traced a two-to-one-line title change moving following content 44px. Metric-matched local fallbacks corrected the transient reflow while retaining the loaded brand typeface. An additional run overlapped regression activity and showed CPU contention; it is retained separately and excluded from the accepted comparison. All raw records remain available: [baseline](screenshots/phase-3.1/performance-baseline.json), [intermediate regression](screenshots/phase-3.1/performance-intermediate.json), [layout attribution](screenshots/phase-3.1/catalogue-layout-diagnostic.json), [contended run](screenshots/phase-3.1/performance-under-load.json), [accepted final](screenshots/phase-3.1/performance-final.json). These samples cover the final visual and asset optimisations; the subsequent isolated Kitso keyword-priority correction changes the optional guide logic, not the initial page rendering. Three samples are insufficient for guaranteed production or causal conclusions; no Lighthouse or field score is claimed.

## Before/after evidence and approval boundary

- [Baseline](screenshots/phase-3.1/baseline/) · [First pass](screenshots/phase-3.1/pass-1/) · [Second pass](screenshots/phase-3.1/pass-2/) · [Final production captures](screenshots/phase-3.1/final/)
- [Final production free-text Passport response](screenshots/phase-3.1/final/kitso-passport-search.jpg), inspected at native size; correct answer and no page errors.
- [Original Kitso reference](screenshots/phase-3.1/baseline/original-kitso.jpg) · [Final guide at 320px](screenshots/phase-3.1/final/kitso-320.jpg) · [Final guide at desktop](screenshots/phase-3.1/final/kitso-1440.jpg)
- [Join before](screenshots/phase-3.1/baseline/join-desktop.jpg) · [Join after](screenshots/phase-3.1/final/join-desktop.jpg)
- [Contact before](screenshots/phase-3.1/baseline/contact-mobile.jpg) · [Contact after](screenshots/phase-3.1/final/contact-mobile.jpg)
- [Homepage first viewport before](screenshots/phase-3.1/baseline/home-first-view.png) · [Homepage after](screenshots/phase-3.1/final/home-390.jpg) · [Book One preview](screenshots/phase-3.1/final/book-one-mobile.jpg) · [Launch overview](screenshots/phase-3.1/final/launch-desktop.jpg)

The accepted Phase 3 foundation and latest native-size rendered implementation were compared through view_image across the fidelity points above. No material visual mismatch remains in the reviewed surfaces; temporary fallback-font metrics do not replace the actual typefaces. The documented institutional LCP target and client approvals remain open. No formal design freeze, client acceptance or Phase 3.1 live publication is declared.
