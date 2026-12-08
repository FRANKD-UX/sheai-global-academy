# Custom-domain and indexing readiness

No official domain has been supplied, purchased or configured. No CNAME file was created. `academy.example` below is a reserved documentation example used only for a non-deployed build test, never an asserted SHE.AI domain.

## Current deployment and configuration

The live target is `https://frankd-ux.github.io/sheai-global-academy/`, using legacy GitHub Pages publication from `gh-pages` at `/`. The application base is `/sheai-global-academy/`. `deployment.config.mjs` is the single build configuration for origin, base and indexing. SITE_URL includes the deployment subpath, as in the existing publisher. A mismatched origin/base fails early. Local hosts, ports, HTTP origins and invalid indexing values are rejected.

- Current Pages build: `npm run build:pages` (explicit existing origin/base).
- Review build with noindex: `npm run build:preview` (existing origin/base unless overridden).
- Future root build, after an official domain is supplied: `SITE_URL=https://<approved-domain> BASE_PATH=/ npm run build && SITE_URL=https://<approved-domain> BASE_PATH=/ npm run prerender`.
- Root configuration test only: `SITE_URL=https://academy.example BASE_PATH=/ INDEXING_MODE=preview npm run build:preview`. Do not deploy the test output.

The development server keeps its local root URL; production preview uses the configured base. All internal routes continue through React Router; local assets resolve through the same Vite base. Build-injected metadata, source organisation JSON-LD, sitemap, robots, canonical and OG/Twitter URLs share the configured public URL. Existing social artwork remains local and reusable.

## Preview versus public indexing

`INDEXING_MODE=public` preserves the currently published public indexing policy. `INDEXING_MODE=preview` writes `noindex, nofollow` into every prerendered page and allows crawlers to fetch the HTML so they can see noindex; the preview sitemap is not advertised in robots.txt. Join, search, future sign-in and 404 carry noindex even in public mode; they are utility experiences rather than indexable marketing content. The public sitemap excludes join/search/sign-in as before. This utility-page policy extension is intentional and documented; the live deployment has not been changed by the review build.

As [Google’s noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing) explains, blocking crawling would prevent a crawler from reading the noindex instruction. Robots/noindex are crawler instructions, not access controls or confidentiality. A confidential presentation requires separate hosting access controls in a future infrastructure scope. No such service is introduced here.

## Required client information

Obtain the approved domain, legal ownership, DNS operator, apex versus www preference, canonical hostname, certificate authority restrictions, redirect expectations and an explicit publication decision. Obtain approved legal/contact/marketing information separately. Never infer a domain from the brand name.

## Migration procedure after approval

1. Record the current main and gh-pages revisions, current Pages source configuration and DNS records. Preserve a deployable archive of the verified current build.
2. Verify ownership through GitHub’s recommended domain-verification procedure. Configure the approved custom domain in repository Pages settings only after ownership is confirmed. If GitHub creates a CNAME file, ensure the deployment process preserves the approved value; the current publisher replaces generated files and therefore needs an explicit approved CNAME addition before the first domain deployment.
3. Have the authorised DNS operator configure the records shown by GitHub Pages for the chosen apex/www setup. Review existing records and mail/service dependencies before altering DNS. Consult GitHub’s current documentation for actual address values; none are hardcoded in this repository.
4. Set SITE_URL to the approved canonical origin, BASE_PATH=/ and the approved INDEXING_MODE. Rebuild all static routes, asset paths, canonical/OG/Twitter metadata, JSON-LD, sitemap and robots. No photography or route slugs need to change.
5. Run lint, typecheck, unit/pipeline tests, browser regressions, production HTML assertions, deployment and sharing audits. Serve the build at a root path for direct-route, reload, image, Kitso and contact checks. Do not use the explicit `build:pages` shortcut for a root-domain build because that command intentionally pins the existing repository target.
6. Deploy only the approved build, retaining the same SITE_URL, BASE_PATH and INDEXING_MODE environment for assertions and the publisher; omitted settings intentionally default to the existing GitHub Pages target. Confirm Pages reports the expected commit, domain validation and certificate issuance. Enable/enforce HTTPS after GitHub confirms readiness; verify HTTP-to-HTTPS and alternate-host behaviour.
7. Run SITE_URL/BASE_PATH-aware `verify:pages` against the new public origin. Inspect all 183 content routes plus custom 404, social assets, fonts, curriculum/books, direct reloads, enquiries and metadata. Verify there are no stale GitHub repository paths or local development URLs.
8. Confirm canonical host redirects and any old-host handling supported by GitHub. Update approved external links and submit the new sitemap through client-owned search tools. Refresh social previews where those services provide tools. Monitor indexing and broken links after the change; no search account integration is built here.

## Rollback

Restore the recorded DNS and Pages domain settings through their authorised operators. Remove or restore the approved CNAME as appropriate. Rebuild with the existing Pages origin and `/sheai-global-academy/` base, repeat all production audits, deploy the verified rollback build and confirm the expected gh-pages revision is live. DNS/certificate propagation can delay recovery; retain both revision records and the build archive.

## Verification boundaries

The configuration can be tested without a real domain. That proves frontend URL portability, not domain ownership, DNS routing, TLS issuance, redirects or client approval. Those are external actions that remain outstanding. No credentials or real domain changes were requested during this phase.
