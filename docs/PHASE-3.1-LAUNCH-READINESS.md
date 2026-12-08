# Phase 3.1 — client experience and launch readiness

## Status

Implemented in source for review. This work has not been published to the live
GitHub Pages site. The live Phase 3 deployment remains unchanged until separate
publication approval.

## Implemented improvements

- Restored **Ask Kitso** as a branded, optional Academy guide. A typed
  deterministic knowledge service handles verified questions, keyword matching,
  follow-ups, links and an honest unknown-answer state. The guide is lazy-loaded
  and clearly identifies future AI integration as planned.
- Separated **Membership** (comparison and decision) from **Join SHE.AI**
  (selected option, verified price, short benefit summary and intentional
  contact). Invalid URL selections fall back safely. No checkout, payment,
  account or activation is simulated.
- Removed Sign In from primary navigation and retained it as an understated
  future-member preview in the footer.
- Added a central typed **availability model** and `/launch` overview covering
  discovery, Book One, High Tea, workshops, membership, Passport, Girls and
  institutional conversations without invented dates.
- Added a central **contact configuration** and topic-specific WhatsApp
  messages. Messages contain no form values or sensitive personal information.
- Added reusable typed **learning preview** components. Book One uses verified
  chapter questions and explicitly labels them as an outline, not a manuscript
  extract. Other books show an honest authorised-content-unavailable treatment.
- Added configurable `INDEXING_MODE=preview|public` and documented root-domain
  migration without inventing an official domain.

## Preserved design and intellectual property

The flagship headline, Cormorant/Manrope typography, ivory/aubergine/violet
palette, original button language, ten curriculum colours, all one hundred
books/covers, Passport editions/evidence/houses/roadmap, ecosystem interaction,
photography, search/filtering, responsive navigation and sharing assets remain.
No decorative diagonal arrows, robot avatar, sparkle icon, generic chat bubble,
fake testimonial, date, partner or accreditation was introduced.

## Book artwork audit

Book One consistently resolves to `book-one-original.jpg` in the homepage
feature, detail route, founder authorship treatment and catalogue data. The
homepage’s `covers/002.jpg` is intentionally retained behind Book One as
labelled “Digital Confidence, forthcoming book cover”; Book One remains visually
dominant. Automated coverage verifies the first two identifiers and cover paths.

## Kitso architecture and limitations

`src/services/kitso.ts` contains the typed knowledge configuration and matching
boundary. `KitsoGuide.tsx` is presentation-only and can later call another
provider through the same response shape. The current guide does not use a
backend, generative AI, typing simulation or conversation persistence.

## Learning preview integration boundary

`LearningPreview.tsx` supports verified outlines, authorised extracts and
unavailable states, with objectives, reflection questions and related
navigation. A future LMS/content service can supply authorised content,
assessment state, progress and access controls without changing the public
component contract. None of those services is implemented here.

## Performance

Three fresh mobile production-build contexts per route were measured at
390×844, cache disabled, 4× CPU slowdown, 1.6Mbps down/750Kbps up and 150ms
latency. These are local lab observations, not field Core Web Vitals or
Lighthouse scores.

| Route | Median LCP | FCP | CLS | Observed long-task blocking |
| --- | ---: | ---: | ---: | ---: |
| Homepage | 1,288ms | 1,180ms | 0 | 666ms |
| Passport | 1,224ms | 656ms | 0 | 419ms |
| Books | 1,824ms | 660ms | 0.052 | 405ms |
| Membership | 1,064ms | 640ms | 0 | 426ms |
| Institutions | 1,256ms | 680ms | 0 | 473ms |

The historical Phase 3 homepage median was 3,260ms LCP and 0.00025 observed
layout shift under its recorded harness. Phase 3.1 adds a 768px, 32.8KB mobile
hero derivative and preloads only the two critical normal font faces. The new
harness intercepts finite `dist` assets instead of measuring Vite development
modules. Because the harness differs, the comparison is directional rather than
a controlled A/B. Kitso remains a separate lazy chunk (3.73KB gzip).

## Accessibility and visual QA

The new browser suite covers Kitso dialog behaviour, keyboard focus return,
topic/fallback responses, Membership-to-Join transfer, invalid parameters,
launch statuses, contact actions, Book One artwork, learning-preview
transparency and automated WCAG A/AA checks. Responsive checks cover 320, 375,
390, 430, 768, 1024, 1440 and 1920px. Final desktop/mobile captures are in
`docs/screenshots/phase-3.1/final/`; the visual audit reports no overflow, broken
images, runtime errors or failed requests.

## Executed verification

| Command/check | Result |
| --- | --- |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run test` | 18 Vitest tests and five production-pipeline tests passed |
| Complete Playwright suite | 56 passed, including existing Phase 2/3 regressions and Phase 3.1 coverage |
| Responsive Phase 3.1 journeys | Passed at 320, 375, 390, 430, 768, 1024, 1440 and 1920px |
| Automated accessibility | Modified surfaces passed configured WCAG A/AA checks; no formal certification claimed |
| Preview/public indexing builds | Preview noindex and default public output both verified |
| `npm run build:pages` | 183 routes and custom 404 prerendered |
| Production URL/sharing audit | 184 HTML files passed base-path, canonical, OG/Twitter, asset and no-localhost assertions |
| Final visual audit | No overflow, broken images, runtime errors or failed requests |

The existing 500KB vendor-chunk warning remains. The React vendor bundle is an
existing shared dependency; route-specific Phase 3.1 code remains split, with
Kitso loaded only when requested.

## Remaining client dependencies

Master logo assets, founder portrait/biography approval, photography and cover
rights, final Passport artwork, membership terms, authorised Book One sample,
confirmed workshops/events, monitored contact ownership, official email/social
accounts/domain, contributor consent, legal documents and safeguarding approval
remain client responsibilities. See `CLIENT-ASSET-CHECKLIST.md`.

## Recommended next phase

Approve the frontend and enter a controlled design freeze. Then integrate only
authorised content and operational services behind the established service
boundaries. Authentication, payment, enrolment, content management, learning
progress, assessments and credential issuance remain separate backend work.
