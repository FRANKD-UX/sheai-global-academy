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
- Ten named curriculum pathways with individual pages.
- Thirty planned Book One workshop topics with search, level/category/status filters and detail pages.
- Book, pathway and workshop interests saved as identifiers in localStorage.
- A six-question Future Map with transparent local recommendation rules.
- Membership selection, monthly/yearly comparison and verified USD/BWP/ZAR prices.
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

`npm run build` produces `dist/`. Netlify can use the included `netlify.toml` and `_redirects`. No environment variables or credentials are required. For a different canonical domain, set `SITE_URL` when building and update organisation/OG metadata in `index.html` before public launch.

For search engines that do not execute JavaScript, run:

```sh
npm run build
npm run prerender
```

This optional Playwright step writes crawlable initial HTML for every content route into `dist/`, including page titles, descriptions and canonical URLs. It needs a local Chromium installation. Client React then creates the interactive page tree. The normal static SPA build remains deployable without this step. Netlify serves generated files before its SPA fallback. Vercel can deploy the Vite output with an SPA fallback rewrite if prerendering is not used.

The original academy URL is the default sitemap origin because it is the only verified public deployment address. No new site was published as part of the build.

## Organisational review

Before public launch, approve the legal drafts, publication rights, campaign assets, membership prices and delivery terms, event logistics, safeguarding process and contact details. The source does not contain an actual founder photograph or verified social accounts. The author feature uses the verified Book One cover. Generated campaign photographs are conceptual and never identified as members or event participants.

See [content inventory](docs/CONTENT-INVENTORY.md), [design system](docs/DESIGN-SYSTEM.md), [architecture](docs/FRONTEND-ARCHITECTURE.md), [backend integration](docs/FUTURE-BACKEND-INTEGRATION.md) and [visual QA](docs/VISUAL-QA.md).
