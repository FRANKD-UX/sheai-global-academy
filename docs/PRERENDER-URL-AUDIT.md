# Production HTML URL audit

> Deployment update (8 December 2026): Phase 3 was subsequently merged as c998dff and published to gh-pages revision 12391f5139cadf8484d9c72c4b70ea9502532d55, independently confirmed built and verified live. Statements below about unchanged live branches or review-only assets describe the historical task state. Phase 3.1 is a new review branch and is not deployed by this update.


Both the previous generated output and the published site contained preview-server URLs in 182 of 183 HTML files (182 public routes plus the custom 404). Vite creates absolute `modulepreload` links when a lazy route loads in the browser. Saving `page.content()` copied these preview-origin links into production HTML. Writing snapshots into the served `dist` directory during capture also allowed later SPA fallback requests to inherit earlier snapshots and their preload links.

The fix is limited to build, verification and deployment tooling. React components, design tokens, content and visual assets are unchanged.

## Pipeline changes

- Canonical metadata is set to the production URL before serialization, including the custom 404.
- Only asset URLs from the known preview origin are normalized to repository-base-relative paths. The Passport preload becomes `/sheai-global-academy/assets/Passport-….js`.
- Assets outside the configured base, unknown local origins and missing asset files cause a failure rather than being silently rewritten or removed.
- All snapshots are captured and validated in memory before any route HTML replaces the original Vite entry file.
- The completed output is recursively audited, including every route, `404.html` and any additional HTML files.
- The GitHub Pages publisher runs the same assertion before uploading anything.
- Published verification now applies this assertion to the response HTML for all 182 routes and the custom 404, in addition to browser interaction checks.

`npm run assert:production-html` audits an existing Pages build independently. `npm run build:pages` runs the assertions as part of prerendering and fails on violations. A root-hosted prerender uses its configured `BASE_PATH` instead.

The assertion rejects loopback URLs, private network addresses, local hostnames, explicit URL ports, file URLs and Vite development endpoints. Script, stylesheet, preload, icon, image, responsive image and media references must use the deployment base path. Their files must exist in the generated output.

## Regression coverage

`npm run test` runs the existing ten Vitest tests and five Node test cases for snapshot normalization, production metadata preservation, forbidden development URL variants, invalid base paths, unknown preview origins, responsive image references, missing assets, missing routes and recursive auditing of extra HTML/404 output. The new guard was also run against the old production output and rejected its local 404 preload as expected.

Final build and published verification results are recorded in the delivery message.


Validation before publication: lint and type checking passed; ten Vitest tests and five pipeline test cases passed; the Pages build prerendered and audited all 183 HTML files; the standalone assertion and production-preview browser verification passed. All 15 hashed production assets are byte-identical to the previous deployment, confirming no JavaScript or CSS changes.

Published verification passed for deployment `e9f1979dc6b09cbd3da8eec7601877e49facc629`: all 182 route responses plus `404.html` contain no rejected URLs and use the correct asset base. Live browser checks for images, direct links, reloads, catalogue filtering, mobile navigation, Passport selection and ecosystem controls also passed. The published Passport preload is `/sheai-global-academy/assets/Passport-BKLP-jI4.js`.
