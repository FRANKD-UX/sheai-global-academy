# African Intelligence. Global Elegance.

## Creative concept

An editorial institution: the confidence of a publishing house, the warmth of a learning community and the ambition of a global women’s movement. The intended response is belonging with possibility. The homepage introduces transformation before the internal curriculum structure.

The official OpenAI `frontend-app-builder` skill was read at `/home/frankd/.codex/.tmp/plugins/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md`, including its image concept reference. The imagegen skill was also read and used. `frontend-skill` was not installed; an attempted official installer request for `openai/skills` → `skills/.curated/frontend-skill` returned “Skill path not found”. Work continued with the available official skill and the user’s supplied art direction. The linked OpenAI frontend article was consulted as a reference.

## Visual reference

`design-concept.png` is the generated four-panel direction board: homepage, publishing, curriculum and membership. It establishes the ivory field, expressive serif scale, restrained institutional navigation, sharp buttons, fine rules and publishing treatments. Its invented sample book and level names are deliberately excluded; the original Academy content takes precedence. The board is an art-direction reference rather than approved organisational content.

The implementation uses an independently generated campaign photograph, original verified book covers and a mobile composition that places readable typography before the photograph. The hero uses a neutral edge fade to integrate the asset into the ivory canvas; no violet photographic wash is used.

## Tokens

| Purpose | Value |
| --- | --- |
| Foundation | Warm ivory `#FAF7F1` |
| Institutional ink | Aubergine `#201A34` |
| Campaign violet | `#57378C` |
| Champagne highlight | `#D9AC65` |
| Accessible small gold text | `#80572D` |
| Body | `#25232B` |
| Muted text | `#65556E` |
| Quiet rule | `#DCD5D0` |
| Editorial lavender | `#E9E1EF` |
| Warm secondary field | `#EEE9E1` |

CSS variables and Tailwind theme tokens live in `src/styles.css`. Text contrast is adjusted by surface rather than applying gold or muted lavender indiscriminately.

## Typography and spacing

Cormorant Garamond Regular and Italic pair with Manrope. Fonts are self-hosted WOFF2 assets. Large headlines use fluid `clamp()` sizing and tight editorial tracking; body text uses generous line height. Interface labels remain a separate sans-serif system. Display typography varies by composition: the hero, institutional statement, publishing feature and closing campaign have different scales.

Page gutters range from 22px on mobile to 100px on wide screens. Section spacing ranges from 65px to 120px. Content width caps at 1440px. Fine horizontal rules organise information without putting every element in a card.

## Component language

Rounded primary and outlined secondary buttons from the original Workshops page, understated underlined text links, numbered editorial rows, native disclosure accordions, book-cover shelves, open pricing rows and inset paper surfaces. Icons use Lucide with restrained outline weights. No generic trust badges, fictional statistics, testimonials or partner logos are present.

## Image direction

Campaign imagery expresses African intellectual and professional confidence through warm architectural light, natural expressions and intergenerational collaboration. These are conceptual brand assets, not documentary depictions. The founder area uses her real book cover because an approved portrait was not available. See `IMAGERY.md` for provenance and prompts.

## Responsive and motion principles

The homepage changes composition on mobile: clear copy, then a full-width image. Catalogues use two book columns on mobile, three at intermediate widths and four on desktop. Pricing rows become purposeful two-column compositions before their CTA. Institutions and editorial stories become a single reading column. Mobile navigation uses expandable groups.

Motion for React provides modest one-time editorial reveals. CSS handles small hover feedback. Reduced-motion preferences suppress reveals and smooth scrolling. Navigation never hijacks scrolling or delays access to content.

## Accessibility

Skip link, semantic landmarks, one h1 per route, visible focus, native dialog focus containment, labelled inputs, inline validation, live status text and keyboard-operated audience tabs. Small accent text was darkened after axe contrast findings. No certification is claimed. Automated checks supplement rather than replace human assistive-technology review.

## Targeted action refinement

The original Workshops buttons were inspected in the browser, including computed default, hover and keyboard-focus styles. Their 999px radius, centred uppercase medium-weight labels, 50px minimum height, 12px × 30px padding and 12px grouping are restored. Manrope and the established violet remain; tracking is adapted from the original .18em to .12em. Compact header actions use 44px height, and mobile labels use 11px type with 24px horizontal padding. Secondary actions are outlined rather than a separate invented treatment.

`src/styles/actions.css` owns the shared tokens and states; `ButtonLink`, `ActionButton`, `TextLink` and `IconButton` provide reusable semantics. Filters, tabs and selection controls retain their existing visual role. Default, hover, active, focus-visible, disabled, busy and selected states are supported. No fake asynchronous work is introduced.

Decorative diagonal arrows and decorative forward arrows are removed from the executable frontend. Functional search, dropdown, accordion, close, save, back and scroll-to-top icons remain. The original source archive and previous screenshots remain unchanged as historical evidence. See `BUTTON-REFINEMENT.md` and `source/original-button-styles.json`.


## Phase 2 curriculum and product identity

The exact source curriculum swatches and Passport faces are documented in [Phase 2 refinement](PHASE-2-DESIGN-REFINEMENT.md#verified-ten-level-identity). `src/data/curriculum-themes.json` is the canonical theme configuration; `curriculum.ts` derives accessible foreground and selection tokens. Product, campaign, catalogue, commercial and institutional compositions share typography, navigation and the source-verified button system. `src/styles/phase2.css` contains the refinement layer; `src/lib/motion.ts` centralises restrained reveal timing.

## Phase 3 presentation refinements

The Cormorant/Manrope pairing, institution palette, ten curriculum themes and source-rounded action tokens remain unchanged. `src/styles/phase3.css` contains conservative reading-width, smallest-screen hero wrapping, form/catalogue legibility, founder composition and footer target adjustments. Mobile retains the source button geometry with a compact visible membership action.

The established wordmark remains a development treatment pending the client’s master-logo package. The favicon uses the existing gold S, outlined from Cormorant for consistent browser rendering. Two unapproved alternatives are isolated in `docs/brand-concepts/`; neither is part of the public identity.

Ten editorial sharing graphics share the master typography and source weave. Book and Passport artwork retain product-specific identity; event and membership graphics state development/availability limits. They are new creative proposals using existing assets, not evidence of launched products. See `PHASE-3-FINAL-POLISH.md` and `CLIENT-ASSET-CHECKLIST.md`.

## Phase 3.1 guided discovery and participation

The accepted master identity remains intact. Kitso uses the source weave with a typographic name inside an intentionally opened, square-edged ivory dialog; it has no avatar, floating bubble, typing animation or generated response. Native dialog semantics, persistent close control, focus return and selected-question feedback make it an optional guide. Responses and availability come from typed source-based configuration, with a clear unknown-answer state.

Membership comparison remains editorial. Join is a smaller two-column participation composition with a non-issued selection summary and a real contact alternative, not checkout. The launch overview uses open grouped editorial rows with integrated status text rather than dashboard badges or a fabricated chronological timeline. The authorised preview framework shares the publication typography and reading measure; its public content is source chapter questions only. Existing original-rounded action tokens are reused throughout; no diagonal arrows are introduced.
