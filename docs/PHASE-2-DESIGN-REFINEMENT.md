# Phase 2 — SHE.AI brand identity restoration

> Deployment update (8 December 2026): Phase 3 was subsequently merged as c998dff and published to gh-pages revision 12391f5139cadf8484d9c72c4b70ea9502532d55, independently confirmed built and verified live. Statements below about unchanged live branches or review-only assets describe the historical task state. Phase 3.1 is a new review branch and is not deployed by this update.


Implemented in the existing React project. The master typography, photography, homepage headline, navigation structure, catalogue interactions and GitHub Pages base path are preserved.

## Discovery and provenance

The original Netlify site was revisited with Chrome/Playwright. Twenty-one room hashes were inspected, including the Workshops, Passport, membership, library, institutional and Ventures surfaces. The current live redesign was captured before any implementation changes on thirteen representative surfaces at desktop and mobile sizes. See [browser discovery](source/phase-2-browser-discovery.json), [baseline screenshots](screenshots/phase-2/baseline/) and the original archived HTML/library.

A fresh download of the original embedded curriculum was compared with the archive: all ten names, colour references and CSS product palettes match. The extracted theme configuration is `src/data/curriculum-themes.json`; `curriculum.ts` supplies typed tokens and accessible variants. The existing content model derives its colour reference from this configuration.

The requested `frontend-skill` was not installed. The official skill installer was attempted; the first automatic approval review timed out, and the subsequent successful network attempt reported that `skills/.curated/frontend-skill` does not exist in `openai/skills`. The available official OpenAI `frontend-app-builder` skill was read and applied. No Browser/IAB tool was exposed, so actual rendering and interactions were inspected with Playwright and system Chrome.

## Original button identity

[Fresh computed styles](source/phase-2-original-buttons.json) confirm the original Workshops primary and secondary controls: 999px radius, 50px height, 12px 30px padding, 1px border, Jost 12.5px, weight 500, uppercase and 2.25px tracking. Primary source colour is #6A2EFB; secondary is transparent with a matching outline. The visible Enquire text action is an 11px uppercase, unfilled link, rather than a large CTA. Hover and focus snapshots are included in that JSON.

The earlier refinement had already restored this shared button geometry and removed decorative diagonal arrows. It is retained here: Manrope replaces Jost to preserve the accepted redesign, institutional #57378C replaces the brighter source violet, and .12em tracking balances the existing typography. Shared components cover link buttons, submission/loading/disabled states, outlined actions and functional icon controls. Text links remain understated and underlined. Workshop actions now directly expose the original purposes: organisational delivery and open-workshop enquiries, through the improved public routes. No live registration is implied.

A source and rendered-control regression guard checks that diagonal decorative arrows remain absent. Functional search, menu, accordion, save and back controls remain.

## Verified ten-level identity

| Level | Official name | Original collection reference | Original Passport face | Face foreground | Source supporting light |
| --- | --- | --- | --- | --- | --- |
| 1 | Digital Awareness | `#6C33FF` | `#6A2EFB` | `#FFFFFF` | `#EFE9EF` |
| 2 | Digital Literacy | `#2850FB` | `#2245F0` | `#FFFFFF` | `#EBEAEE` |
| 3 | AI Fundamentals | `#13AFB5` | `#008287` | `#FFFFFF` | `#E9EEE8` |
| 4 | AI Tools Mastery | `#D05320` | `#C44E1E` | `#FFFFFF` | `#F5EBE2` |
| 5 | AI for Business | `#33A550` | `#26863F` | `#FFFFFF` | `#EBEEE4` |
| 6 | AI Leadership | `#BA3043` | `#AE2239` | `#FFFFFF` | `#F4E8E3` |
| 7 | AI Entrepreneurship | `#0396C2` | `#037EA3` | `#FFFFFF` | `#E9EEEA` |
| 8 | AI Strategy | `#8F3EBB` | `#711A9A` | `#FFFFFF` | `#F0E8E9` |
| 9 | AI Innovation | `#F2B100` | `#F2B100` | `#17123A` | `#F1EDE2` |
| 10 | AI Mastery and Influence | `#F3E6C4` | `#0E0B24` | `#FFFFFF` | `#EAE7E3` |

The original collection reference and original Passport face are intentionally distinct. Level Three's bright teal reference uses a darker teal product face; Level Ten's cream collection reference accompanies a dark ink Passport face. No invented replacement palette is used.

Theme tokens include primary, face, foreground, pale support, dark support, border, accessible ink, focus and selected treatments. Small text uses a source ink or source dark shade where it meets 4.5:1, falling back to institutional ink if both fail. The original Level Nine gold shades were insufficient on the pale support surface; that small-text variant is adjusted without altering the artwork. Unit tests compare names/colours against the original archive and calculate contrast.

Applied to Passport editions, collection spines, book catalogue/detail treatments, pathway rows and summaries, workshop markers, homepage curriculum and Future Map recommendations. Number/name labels and explicit selected states supplement colour.

## Passport showcase

`Passport.tsx` is a dedicated lazy route, replacing only the former generic editorial rendering of `/passport`. Existing route metadata remains centralised. `PassportArtwork.tsx` creates lightweight HTML/SVG artwork from the original product design language and original ten-part weave. The original motif's polygon geometry is preserved in `BrandWeave.tsx`.

The product hero uses aubergine, gold typography and layered original-colour edition edges. The collection contains ten accessible tabs with mouse, touch, ArrowUp/ArrowDown/Home/End support, visible selection and a labelled panel. Selection updates artwork, level number, official name, curriculum arc, book links and workshop availability. Mobile uses a readable two-column selector. The artwork is explicitly a design concept; no record is issued.

The five original evidence categories are Books, Workshops, Capstones, Gatherings and Contributions. Their source descriptions are preserved and framed as the intended framework. The four houses are SHE.AI Ventures, SHE.AI Capital, SHE.AI Markets and SHE.AI Commons. The five roadmap stages are Foundations, First records, The card and the app, The houses open and Across borders. Only Foundations is described as in progress. No launch dates, funding access, financial functionality, credit recognition or existing partners are invented.

The partnership section addresses the source's four groups: digital banks/payment platforms, governments/development agencies, universities/colleges and companies/employers. Its validated enquiry form remains an honest frontend review.

## Ecosystem and publishing

`Ecosystem.tsx` is reused on the homepage (compact), Passport and Institute. Six ordered, selectable elements explain books/levels, workshops/High Teas, capstones/credentials, Passport, the four houses and community/institutions. Selection reveals purpose, availability, relationship in the detailed version, and a relevant public route. Controls use real buttons, pressed states, explicit relationships and a live detail region. On mobile the ordered map becomes a vertical progression, rather than a shrunken desktop diagram. No information is hover-only.

`BookCollections.tsx` adds ten collection selectors as a coordinated conceptual spine series. All hundred original source-supplied cover assets remain unchanged. Selecting a collection updates the existing level filter; visitors retain direct search, full catalogue access, saved books and availability filters. The long Level Ten name wraps within its spine. A Book One feature uses the original cover, verified title, author, six themes, editorial status and expandable source chapter questions. It does not invent or expose manuscript content. Book detail pages retain original cover art, source chapter outlines, collection navigation and honest release interest.

## Five compositional families and sub-brands

| Family | Refinement |
| --- | --- |
| Institutional | Preserved editorial imagery and founder story; reduced repetitive section spacing; readable long-form widths and hierarchy. |
| Educational catalogue | Collection-led publishing, practical catalogue headings, colour-linked rows, existing filters and stronger metadata. |
| Product showcase | Immersive Passport artwork/selector, evidence ledger, ecosystem and roadmap; Future Map remains a functional local questionnaire with themed recommendations. |
| Campaign/community | Girls' verified Seeing/Understanding/Shaping stages form an age-aware band; tea retains warm hospitality tones; conference retains bold contrast with restrained gold; Her Voices keeps the magazine composition; Ventures receives a green enterprise accent. |
| Commercial | Institutional copy becomes direct, enquiry actions move into opening sections, content uses a tighter two-column composition; membership retains its practical comparison and adds conceptual identity artwork. |

These are compositional variants within one master system, not separate brands or invented official sub-brand palettes. The Girls supporting sage/clay and Ventures accent are new creative treatments, not claims about official brand standards. No new logos were introduced.

## Typography, copy and cultural treatment

Cormorant Garamond and Manrope remain unchanged. Body defaults move from 14px to 15px; long-form content uses 16px with controlled reading width. Navigation moves to 12px where space permits; the intermediate desktop layout retains an 11px adaptation. Header height becomes 88px desktop while mobile keeps 72px. Internal headlines use a smaller responsive scale than the homepage. Section rhythm changes from a 120px maximum to 96px, with product-specific spacing where needed.

The flagship 'The future belongs to her.' remains intact. Hero copy and primary action fit the initial representative viewports. Catalogue headings now explain learning, workshops and the publishing collection directly. Institutional headlines state AI education, workforce development, partnership and sponsorship purposes. Founder quotations, official curriculum content, prices and names are not rewritten. 'Dumela' is used naturally in the institutional introduction, without requesting a name or forcing personalisation.

The original ten-part weave connects Passport, collection and membership treatments. It is an existing SHE.AI motif; no claim is made that a new pattern reproduces a particular protected Botswana craft. Existing Sikwane/Botswana founder context and successful African editorial photography remain.

## Membership and motion

Standard and founding options retain all source-listed USD/BWP/ZAR amounts, periods and intended benefits. A pricing summary appears in the opening section, with a comparison anchor. Conceptual membership artwork follows selection, with violet for standard and aubergine/gold for founding. It is not an issued credential or payment card. The comparison clearly marks development-dependent benefits; sponsored participation, form validation and selection still work without payments or accounts.

Motion timing is centralised in `lib/motion.ts`; Reveal is a restrained .45s entrance. Colour transitions and collection feedback use .2s tokens. Existing accepted transitions remain. The CSS and MotionConfig respect reduced motion; no floating objects, parallax, new animation dependency or animated decorative arrows were added.

## Visual review and fidelity ledger

The generated [product art-direction reference](design/phase-2/product-direction.png) was viewed alongside the original Passport and accepted redesign before implementation. It is a reference board, not a production asset or an authority for organisational facts. Its invented navigation, alternative curriculum names, fabric-like covers and square buttons were deliberately rejected in favour of the existing navigation, verified names, original cover assets and source-verified rounded button identity. These are intentional, task-required deviations.

| Comparison point | Evidence and resolution |
| --- | --- |
| Master identity | Baseline homepage vs final: same H1, photos, serif/sans pairing, ivory/aubergine and navigation. |
| Product composition | Concept/source vs Passport: source landscape record, layered editions, exact weave geometry, gold restraint and clear development caption. |
| Curriculum | Original vs final: all ten swatches and product-face colours restored, including cream/dark Level Ten distinction. |
| Publishing | Concept vs final: collection spines and Book One composition implemented in code; official source covers retained instead of generated replacements. |
| Typography/spacing | First pass exposed long spine names and oversized spacing; names now wrap and related content is more closely connected. A final 320px optical check also moved the pathway save control beneath the number and gave long headings the full remaining width. |
| Mobile | First pass exposed a 320px evidence ledger overflow and header mismatch; smallest phones now use a single-column ledger, mobile header remains 72px. |
| Accessibility | Tests exposed visible '07' versus accessible '7' naming and a caption contrast issue at a narrower desktop viewport; padded accessible names and an explicit caption surface resolve both. |
| Commercial clarity | Second review brought original membership prices into the intro and separated adjacent enquiry text links. |

Two browser refinement passes were performed. Full-page desktop (1440×1000) and mobile (390×844) captures cover all thirteen requested surfaces, with an additional 768px Passport capture. Responsive assertions also cover 320, 375, 768, 1024 and 1920. Native viewport renders and the reference board were inspected with `view_image`. Above-fold copy review confirms no change to homepage H1, eyebrow, description or primary destination; membership and institutional intros have the documented practical actions/pricing additions. Passport has the deliberately new verified-content presentation.

- [Before homepage](screenshots/phase-2/baseline/home-desktop.jpg) · [After homepage](screenshots/phase-2/home-desktop.jpg)
- [Before Passport](screenshots/phase-2/baseline/passport-desktop.jpg) · [After Passport](screenshots/phase-2/passport-desktop.jpg)
- [Before books](screenshots/phase-2/baseline/books-desktop.jpg) · [After books](screenshots/phase-2/books-desktop.jpg)
- [Before membership](screenshots/phase-2/baseline/membership-desktop.jpg) · [After membership](screenshots/phase-2/membership-desktop.jpg)
- [First-pass evidence](screenshots/phase-2/pass-1/) · [Final capture audit](screenshots/phase-2/visual-audit.json)

Early full-page captures showed native lazy images outside the viewport not yet loaded. The final QA script eagerly decodes images only in the capture browser, retaining production lazy loading. The final production capture is run against the repository base path after source edits stop. A development capture during hot reload exposed removeChild errors; production verification is used to distinguish editor reload effects from application regressions. The final production capture completed successfully: 26 desktop/mobile surface records, no runtime errors, no failed requests, no broken images and no horizontal overflow. Results are recorded in visual-audit.json.

## Validation and deployment

Dependency installation completed with zero reported audit vulnerabilities. Lint and TypeScript checks passed. All ten unit tests passed. The final full Playwright run reported **35 passed (5.2m)**, including all catalogue detail routes, navigation, search, filters, saved preferences, Future Map, membership/forms, dialogs, keyboard behaviour, seven viewport widths, accessibility scans, Passport editions, ecosystem controls and the strengthened mobile optical regression. All ten selected Passport editions were additionally scanned for contrast with axe; no violations were found. The GitHub Pages production preview verified all 182 static routes, assets, direct links/reloads, mobile navigation, Passport selection and ecosystem controls. The first run exposed the contrast, label and narrow-ledger issues described above. One early 1920px test suffered an artifact collision because a focused Playwright run shared its output directory; subsequent regression runs are isolated. Some long-running command wrappers were terminated by the execution environment while child test processes continued writing their logs. The final full runner completed with 35 passing tests; final targeted tests and the Pages build also obtained clean command exits. The prerender script now accepts PRERENDER_PORT and requires a strict port, avoiding accidental use of another preview server. No failing result is treated as a pass.

The app remains frontend-only, lazy-route split and statically deployable. Passport, book spines, weave and membership artwork use native HTML/CSS/SVG with no new runtime dependency or production bitmap. The large generated reference and QA captures are documentation-only and are not copied into the production app. All asset URLs retain the existing Vite base handling. The final `PRERENDER_PORT=4180 npm run build:pages` command completed with exit code 0. The Pages build prerenders all 182 public routes and the custom 404, with `.nojekyll` and the existing branch-based publisher.

## Remaining organisational dependencies

No requested public interaction is intentionally left incomplete. The source still requires organisational approval for legal drafts, final product art, publication/release readiness, current membership delivery terms, safeguarding operations and final events. No actual founder photograph or verified social accounts were supplied. Existing campaign photographs remain explicitly conceptual. The Passport, institutional recognition, houses and future credentials remain development ambitions. These are content/service dependencies, not hidden backend implementations.


Publication: the existing public GitHub repository was updated on `main`; the verified production build was pushed to `gh-pages`. GitHub Pages reports build `96e4674d7fdb06b1482a95b9fa87b7dc98badf5d` as built with no reported build error. Live verification results are recorded in the final handoff.
