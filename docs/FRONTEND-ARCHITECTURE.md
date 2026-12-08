# Frontend architecture

## Stack and structure

React and TypeScript run on Vite with Tailwind CSS v4. Motion for React supplies restrained reveals; React Router handles routes; Lucide provides icons; React Hook Form and Zod validate interest forms. Vitest checks domain logic and catalogue integrity. Playwright and axe inspect the working browser experience.

- `src/main.tsx`: route composition, lazy feature modules and per-route metadata.
- `src/components/Layout.tsx`: branding, navigation, mobile experience, footer and newsletter dialog.
- `src/components/UI.tsx`: links, buttons, page introductions, books, FAQs, breadcrumbs and motion primitives.
- `src/components/Forms.tsx`: local validation, honest review states and private story reflection.
- `src/pages/Home.tsx`: flagship marketing narrative and editorial curriculum/audience interactions.
- `src/pages/Catalogue.tsx`: typed catalogue filters and detail pages.
- `src/pages/FutureMap.tsx`: local questionnaire and transparent recommendation presentation.
- `src/pages/Membership.tsx`: selection, billing, currencies and planned-benefit comparison.
- `src/pages/Editorial.tsx`: long-form institutional and organisational narratives.
- `src/pages/Community.tsx`, `Events.tsx`, `Utility.tsx`: distinct magazine, event and utility experiences.
- `src/data/library.json`: verified books, chapter outlines and ten levels.
- `src/data/applied-chapters.json`: Book One’s ten applied chapter topics.
- `src/data/content.ts`: models, paths, curriculum helpers, navigation, FAQs and workshop topics.
- `src/data/pages.ts`: structured long-form page content.
- `src/hooks/useSaved.ts`: resilient, non-sensitive local preferences.
- `src/lib/recommend.ts`: deterministic Future Map rules.
- `scripts/routes.mjs`: complete static route inventory.
- `scripts/seo.mjs`: sitemap and robots generation.
- `scripts/prerender.mjs`: optional browser-based static rendering.

## State and privacy

Catalogue filters use local React state; a level can also initialise from a route query. Global search uses `?q=`. Contact interest uses `?interest=`. Membership selection lives in page state and can initialise from `?plan=`. No personal answers are encoded in URLs.

Only book/pathway/workshop IDs are persisted in localStorage. Malformed or unavailable storage falls back to memory. Future Map answers, stories and form values remain in component memory. Navigating away or refreshing clears them. Story drafts are not stored, unlike the original implementation.

## Routing and hosting

All requested static public paths exist. Book, pathway, workshop, event and theme detail routes resolve meaningful local data. Unknown slugs display the custom 404. Legacy room hashes map to the new public structure; book and level hashes also map to the corresponding detail routes. Static hosting uses a Netlify SPA fallback. Optional prerendering creates actual HTML files before that fallback.

## Performance

Public feature areas are lazy-loaded. React/router, Motion and form dependencies have separate vendor chunks. Campaign photographs are WebP; covers have explicit dimensions and lazy loading; the hero has fetch priority. Fonts are local WOFF2. The initial content includes the verified book outline data to support local search without services. There are no analytics or external runtime API requests.

## Extension boundaries

Future content management can replace structured local data behind the existing models. Authentication, enrolment, enquiries, payments, assessments and credential issuance should be implemented behind explicit service adapters. UI selection must not become a trusted authorisation or payment record.

## QA

The automated suite covers public rendering, catalogue details, navigation, filtering, saved preferences, Future Map, membership forms, search, dialogs, privacy, legacy routing, seven responsive widths and representative axe scans. Visual QA is documented separately with desktop and mobile screenshots.


## Phase 2 components

`Passport.tsx` is a dedicated lazy product route. `PassportArtwork` adapts the original weave and face palettes in native markup. `BookCollections` drives existing catalogue state rather than duplicating filtering. `Ecosystem` supplies compact and detailed instances with local selection only. Typed curriculum themes and contrast variants live in `data/curriculum.ts`; source facts for evidence, houses and roadmap live in `data/passport.ts`. No service layer or backend was introduced. Run `node scripts/phase2-visual-qa.mjs` with an optional `QA_ORIGIN` for repeatable full-page captures.

## Phase 3 metadata and review tooling

`src/data/metadata.ts` is the typed source for ten sharing identities and route-specific metadata. The existing route effect updates canonical, description, Open Graph and Twitter fields; prerendering preserves them in every static HTML document. `scripts/sharing-html.mjs` audits all 182 routes plus 404 for canonical/OG/Twitter consistency and local 1200×630 sharing asset dimensions/size. It runs after the unchanged production HTML URL guard. The route inventory and GitHub Pages base remain unchanged.

`npm run assets:brand` regenerates committed social/favicon assets using local typography and existing imagery. It is a design-time command, not a runtime dependency or normal build requirement. `scripts/phase3-visual-qa.mjs` captures desktop/mobile evidence; `scripts/phase3-performance.mjs` records a three-run throttled CDP lab measurement. Neither is shipped in the browser bundle.

## Phase 3.1 customer experience

`data/contact.ts` owns the sole verified direct channel and safe topic-only message templates. No typed form fields enter external URLs. `data/membership.ts` owns existing USD/BWP/ZAR amounts and validates plan/currency/billing parameters (including inherited object-key rejection). `data/availability.ts` owns product states used by the launch overview, guide and practical product copy; source library entries retain their verified per-book editorial/forthcoming labels.

`/launch` adds one justified route: 183 content routes plus custom 404. Membership remains the comparison/selection surface; lazy `/join` is a concise enquiry. Kitso is imported only on an intentional request, with native dialog semantics, focus return and a local service boundary. Future member access remains a clearly labelled public preview in the footer. `LearningPreview` separates public source outlines from an optional explicitly authorised content model; no manuscript or exercise is fabricated.

`deployment.config.mjs` supplies Vite, prerendering, sitemap, metadata and production verification settings. The current Pages shortcut remains pinned to the existing origin/base; a separately tested root/noindex mode prepares future domain migration. URL, sharing and new sitemap/structured-data/indexing guards all run before the production completion marker. Local preview verification uses directory-slash routes so it tests actual route HTML rather than the SPA fallback shell.
