# SHE.AI Global Women’s AI Academy

A complete, static React frontend for an African-born, globally ambitious academy. Creative direction: **African Intelligence. Global Elegance.**

## Run locally

Requires Node 22.12+.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. The development server defaults to port 5173.

```sh
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

The Playwright configuration uses `/usr/bin/google-chrome` in this workspace. Elsewhere, install Chromium with `npx playwright install chromium` and set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to that browser’s executable, or remove the explicit executablePath in the configuration.

## What is included

- A complete editorial homepage and all requested public route families.
- 100 verified book titles, original cover assets and individual book pages.
- Ten named curriculum pathways with original curriculum colours and individual pages.
- Interactive ten-edition Entrepreneurship Passport, evidence framework, entrepreneurial houses and development roadmap.
- Collection-first publishing, conceptual series spines, featured Book One and an accessible SHE.AI ecosystem explorer.
- Thirty planned Book One workshop topics with search, level/category/status filters and detail pages.
- Book, pathway and workshop interests saved as identifiers in localStorage.
- A six-question Future Map with transparent local recommendation rules.
- Ask Kitso, a deterministic guided Academy assistant with verified responses.
- A central launch-readiness overview with consistent product statuses.
- Membership selection, monthly/yearly comparison and verified USD/BWP/ZAR prices.
- A focused Join experience that carries a validated membership selection into an intentional contact action.
- Institutional, community, founder, girls, events and sponsorship experiences.
- Consent-aware private story reflection and validated interest forms.
- Native accessible newsletter dialog, mobile navigation, mega menus, search, accordions and curriculum/audience explorers.
- Responsive design, local WOFF2 fonts, WebP campaign imagery and lazy route modules.
- SEO metadata, a generated sitemap, verified organisation JSON-LD and optional static prerendering.
- Source archive, content inventory, visual concepts, screenshot evidence and backend integration notes.

## Frontend boundaries

No backend, live forms, payments, authentication, AI calls, user accounts, credential issuance or admin system are implemented. Form review explicitly states that nothing was sent. Personal information, stories and questionnaire responses are never saved to localStorage. Saved catalogue identifiers are non-sensitive device preferences.

Book One is in editorial; the remaining titles are forthcoming. The 3,000-workshop ecosystem and Entrepreneurship Passport are development ambitions. Events have no confirmed dates. Her Voices pages are editorial theme previews, not invented published articles. Shop items are conceptual previews with no checkout.

## Deployment

`npm run build` produces `dist/`. Netlify can use the included `netlify.toml` and `_redirects`. The default build targets the existing GitHub Pages subdirectory. For root hosting, set `SITE_URL` to the approved root origin and `BASE_PATH=/`; metadata is derived from that configuration.

Phase 3 is published at the documented GitHub Pages URL. Phase 3.1 customer
experience and launch-readiness refinements are currently implemented in source
for review and have not been published. Deployment requires separate approval.
Use `INDEXING_MODE=preview` for a noindex review build or the default
`INDEXING_MODE=public` for an approved public build. See
[`docs/CUSTOM-DOMAIN-READINESS.md`](docs/CUSTOM-DOMAIN-READINESS.md).

For search engines that do not execute JavaScript, run:

```sh
npm run build
npm run prerender
```

This optional Playwright step writes crawlable initial HTML for every content route into `dist/`, including page titles, descriptions and canonical URLs. It needs a local Chromium installation. Client React then creates the interactive page tree. The normal static SPA build remains deployable without this step. Netlify serves generated files before its SPA fallback. Vercel can deploy the Vite output with an SPA fallback rewrite if prerendering is not used.

Root-hosted builds default to the original Academy domain. The GitHub Pages build uses the verified project URL documented below.

## Organisational review

Before public launch, approve the legal drafts, publication rights, campaign assets, membership prices and delivery terms, event logistics, safeguarding process and contact details. The source does not contain an actual founder photograph or verified social accounts. The author feature uses the verified Book One cover. Generated campaign photographs are conceptual and never identified as members or event participants.

See [content inventory](docs/CONTENT-INVENTORY.md), [design system](docs/DESIGN-SYSTEM.md), [architecture](docs/FRONTEND-ARCHITECTURE.md), [backend integration](docs/FUTURE-BACKEND-INTEGRATION.md) [visual QA](docs/VISUAL-QA.md) and [Phase 2 refinement report](docs/PHASE-2-DESIGN-REFINEMENT.md).

## GitHub Pages

The public site is hosted at **https://frankd-ux.github.io/sheai-global-academy/** from the `gh-pages` branch. The source remains on `main`.

```sh
npm run build:pages
npm run deploy:pages
npm run verify:pages
```

Deployment requires Git and an authenticated GitHub CLI. The deploy script publishes the generated `dist/` to `gh-pages`, preserving branch history. Asset resolution and React Router share Vite’s `/sheai-global-academy/` base path. All 183 content routes are prerendered for direct navigation and refresh. The generated `404.html` handles unknown paths and `.nojekyll` preserves the static files.

Branch-based publishing is used because the connected OAuth app does not have the `workflow` scope. An optional Actions example is saved at `docs/github-pages-workflow.yml`; it is not active. If enabling that workflow later, switch Pages to GitHub Actions and install the example under `.github/workflows/` using an account with workflow permission.


## Production HTML guard

Prerendering normalizes browser-generated preload URLs to the configured deployment base and audits every generated HTML file before completing. The Pages publisher repeats the audit before uploading. Run `npm run assert:production-html` to check an existing Pages build. The check rejects local development URLs, incorrect asset base paths and missing asset files. See [the URL audit](docs/PRERENDER-URL-AUDIT.md).

## Phase 3 and current refinement status

Phase 3 was merged as c998dff and published to GitHub Pages as 12391f5. Phase 3.1 reconciles the client-experience work with subsequent Figma changes on `main`; publishing the generated site remains a separate step. It includes targeted mobile, founder, footer and catalogue refinements, ten branded social graphics and expanded favicon assets. All public products retain their availability labels and frontend-only interactions.

- [Refinement report](docs/PHASE-3-FINAL-POLISH.md)
- [Client asset and approval checklist](docs/CLIENT-ASSET-CHECKLIST.md)
- [Client presentation guide](docs/CLIENT-PRESENTATION-GUIDE.md)
- [Before and after evidence](docs/screenshots/phase-3/)

Run `npm run assets:brand` only when intentionally regenerating artwork. `npm run build:pages` retains the production URL assertions and adds sharing metadata/asset assertions across 184 HTML files. Do not run `deploy:pages` during client review.


Phase 3.1 adds an optional, lazy-loaded Kitso guide, focused Join enquiry, central availability/contact/pricing models, `/launch`, authorised learning-preview scaffolding and measured asset optimisations. See [the Phase 3.1 report](docs/PHASE-3.1-CLIENT-EXPERIENCE.md), [domain readiness](docs/CUSTOM-DOMAIN-READINESS.md) and [design freeze checklist](docs/DESIGN-FREEZE-CHECKLIST.md). No new runtime dependency or backend is introduced.

`deployment.config.mjs` centralises SITE_URL, BASE_PATH and INDEXING_MODE. Existing `build:pages` preserves current Pages settings; `build:preview` selects noindex. `npm run assert:deployment` checks sitemap, structured-data origin and indexing alongside existing URL/sharing guards. Future root-domain instructions use an explicit approved domain; no active CNAME is committed.

## Keeping Figma and local work synchronized

Start local work from `main` with `git pull --ff-only origin main`. Before editing in Figma Make, synchronize its project with the latest GitHub `main` as well. After pushing from Figma, pull again locally before making further edits. Use a feature branch for local changes and merge current `origin/main` into it before opening or updating a pull request. Avoid editing the same files in both places at once.

The Figma deployment scripts build with a root asset path and preview indexing; their `SITE_URL` can be overridden for the actual preview host. GitHub Pages keeps its explicit subdirectory build. Historical pre-reconciliation local screenshots are preserved under `docs/screenshots/phase-3.1/local-review-before-figma/`; earlier validation reports describe their original revisions, not the reconciled interface.
