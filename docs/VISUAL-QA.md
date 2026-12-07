# Visual and functional QA

## Browser and reference

No Browser/IAB plugin was exposed in this session. Playwright with the installed Google Chrome executable was used as the available browser automation fallback. The live source was navigated through 132 discovered hash destinations before delivery, with its content archived locally.

The art-direction reference is `design-concept.png`. It was opened with `view_image`, then compared with actual browser screenshots. The board’s four panels establish a coherent design system rather than a literal tall-page screenshot. The implementation intentionally replaces unverified sample content in the generated board with the original organisation’s actual curriculum.

## Refinement pass one

Full-page desktop (1440×1000) and mobile (390×844) homepage captures were inspected. Findings and corrections:

| Finding | Evidence | Correction |
| --- | --- | --- |
| Mobile “belongs” and “to” joined when a line break was hidden | Initial mobile homepage screenshot | Restored intentional three-line composition and proper whitespace |
| Publishing headline joined words when a mobile break disappeared | Initial mobile publishing section | Kept the editorial line break and explicit spacing |
| High Tea circles competed with copy | Initial mobile event artwork | Lowered geometric opacity and layered copy above it |
| Full-page capture did not load below-fold lazy imagery | Initial founder region appeared empty | QA scrolls through the page before capture and checks loaded images |
| An embedded source JPEG was initially assumed to be a founder image | Direct `view_image` inspection showed the book cover | Corrected the asset name, image role, alt text and caption; no fictional founder portrait used |

## Refinement pass two

Desktop and mobile captures covered the homepage, learning pathways, books, book detail, membership, institutions, community, Future Map, author and event experiences. The following were inspected against the concept:

1. **First viewport:** restrained institutional header, an ivory typographic field and warm African campaign portrait.
2. **Typography:** expressive serif scale, deliberate italic emphasis, separate sans-serif interface hierarchy and readable mobile line breaks.
3. **Colour:** ivory foundation, aubergine institutional/publishing sections, violet as a selective feature and warm gold accents.
4. **Container language:** fine-rule rows, open compositions and book shelves rather than repeated rounded cards.
5. **Publishing:** physical book-cover layering, status disclosure and editorial context; source covers replace fictional reference titles.
6. **Curriculum:** numbered progression with a clearly selected level and related books.
7. **Membership:** horizontal editorial pricing and a real comparison table, composed deliberately on mobile.
8. **Page rhythm:** image-led narrative, typographic bands, reading columns, magazine themes, event posters and a memorable closing statement.
9. **Mobile:** imagery is repositioned after readable copy, tables fit, forms remain legible and navigation has dedicated expandable groups.
10. **Meaningful imagery:** generated campaign adults are not attributed to the founder or actual learners. Author imagery is the verified book cover.

Contrast findings in small gold indices, Passport captions and an institutional closing label were fixed. The logo’s accessible name was changed to use its visible text, resolving a speech-input label mismatch. Hidden newsletter fields are mounted only while the dialog is open, preventing duplicate form matches and unnecessary retention.

## Copy and intentional deviations

The first-viewport headline matches the requested “The future belongs to her.” The user-supplied eyebrow and supporting proposition are retained. Desktop navigation adds the requested search and sign-in affordances to the concept’s quieter header. Mobile uses a stacked campaign composition for legibility. The generated board’s invented book and curriculum labels are omitted. Membership prices come from the source, with USD/BWP/ZAR selection added from its embedded pricing data. These are deliberate requirements-driven deviations, not unresolved implementation errors.

Hero, publishing, curriculum and membership compositions were checked directly against the reference with `view_image`; final screenshots were also inspected. No material visual mismatch remains against the chosen art direction. This is a faithful implementation of that direction with verified-content and responsive adaptations, rather than a claim of pixel-identical reproduction of the generated concept board.

## Automated results

Executed successfully:

| Command | Result |
| --- | --- |
| `npm install` | Installed; a read-only default cache and transient network reset were resolved with a writable `/tmp` cache and retry |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run test` | 7 tests passed |
| `npm run build` | Passed; split production bundles generated |
| `npm run test:e2e` | 27 browser tests passed |
| `npm run prerender` | 182 content routes rendered into static HTML |

After the final public-copy refinement, a further focused run passed all 12 selected tests, covering public routes, membership, 320px/390px layouts and all eight axe scans. Lint, typecheck, unit tests, build and 182-route prerendering were also rerun successfully.

The full browser suite covers all main public pages, all 100 book details, ten pathway details, navigation, audience keyboard tabs, curriculum selection, search, filters, local saves, Future Map recommendations/revision, honest form review, membership selection, native dialog dismissal, private story behaviour, legacy hash mapping and 404.

Responsive overflow checks passed at **320, 375, 390, 768, 1024, 1440 and 1920 pixels** across seven representative page families. Runtime-error collection reported none in the public-route test. All images on the ten visually inspected experiences loaded successfully.

Axe checks passed with zero reported violations for WCAG A/AA tags through 2.2 on eight representative routes: homepage, books, Future Map, membership, institutions, girls, Her Voices and contact. This is automated evidence, not accessibility certification. Human assistive-technology, editorial and organisational review remains appropriate before public launch.

The production smoke test checks actual prerendered HTML, client JavaScript, six page families and published BWP monthly/yearly selection. See `production-smoke.json`.

## Screenshots

`docs/screenshots/` contains the first-pass homepage evidence plus final full-page desktop/mobile captures and production first-viewport images. Final captures use local fonts, locally optimised imagery and reduced motion for deterministic inspection.
