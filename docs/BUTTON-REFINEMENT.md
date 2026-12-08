# Targeted button and link refinement

This change preserves the existing photography, editorial typography, palette, layouts, navigation, content and frontend behaviour. It changes action styling and removes repetitive decorative arrows.

## Verified reference

The original rendered Workshops page was opened in Playwright at https://sheaiglobalacademy.netlify.app/#workshops. Computed default, hover and keyboard-focus styles were recorded in `source/original-button-styles.json`; `screenshots/original-workshop-buttons.png` captures the actual reference.

| Characteristic | Original Workshops | Refined implementation |
| --- | --- | --- |
| Shape | 999px radius | 999px radius |
| Main height | 50px minimum | 50px minimum; labels wrap when necessary |
| Padding | 12px 30px | 12px 30px; 24px horizontal on mobile |
| Alignment | Flex centring | Flex centring, including multiline labels |
| Typography | Jost, 12.5px, weight 500, uppercase | Existing Manrope, 12.5px, weight 500, uppercase |
| Tracking | .18em / 2.25px | .12em, adapted for Manrope and the existing layouts |
| Primary | Violet #6A2EFB, white text, transparent 1px border | Established violet #57378C, white text, transparent 1px border |
| Secondary | Transparent with violet outline | Transparent with established violet outline |
| Hover | Deeper violet #3D1B92, 1px lift | Deeper palette violet #402568; no decorative lift |
| Keyboard focus | Visible browser outline | 3px contrast-aware ring with 4px offset |
| Group spacing | 12px, wrapping | 12px, wrapping |
| Enquire | Plain text action, not a filled button | Understated text actions remain separate from buttons |

Existing inverted light-on-dark action colours remain appropriate to dark sections. The header uses the compact button size at 44px minimum height; its existing mobile visibility is preserved. Filters, curriculum levels and billing selectors retain their own existing control language.

## Shared implementation

- `src/styles/actions.css`: source-inspired tokens; default, hover, active, focus-visible, disabled, busy and selected states; restrained text actions; functional icon controls.
- `ButtonLink`: primary or outlined navigation actions.
- `ActionButton`: native button semantics, variants and optional disabled/busy handling; used by the existing forms. No fake network operation is added.
- `TextLink`: understated navigation links without decorative icons.
- `IconButton`: functional icon controls, including book saving.

All decorative upward-right icons and Unicode arrows are removed from executable frontend source. Decorative forward arrows are also removed from CTA labels; they are not used as replacements. Functional search, dropdown, accordion, close, back, reset, bookmark and scroll-to-top icons remain.

Where an arrow was the only visible content of a route link, it is replaced with the word **Explore** while keeping its original destination and accessible name. No button or link is left empty. Original source archives, old screenshots and the initial concept board retain their historical visual information; they are not executed as part of the public website.

## Actions and scope

Original workshop organisation enquiries map to the existing institutional pages and workshop enquiry forms. Open-workshop interest maps to the existing workshop catalogue and detail enquiry experience. Topic discovery links retain their detail routes. Enquiry, membership, event interest, saving, filters, the Future Map and newsletter review keep their existing frontend behaviour. No backend, authentication, API or payment integration is introduced.

## Verification

The original reference and actual rendered implementation were inspected with Playwright and `view_image`. Desktop (1440px), tablet (768px) and mobile (390px) screenshots are saved with the `refinement-` prefix under `docs/screenshots/`. The review covered the homepage, workshops and a workshop detail, learning pathways, books, membership, institutions, community and events.

The original 27 browser tests passed, including seven responsive widths, form interactions, search/filtering, keyboard controls and eight representative axe scans. Two additional browser tests passed for the rounded button identity, hover/focus/disabled behaviour, source-level diagonal-arrow absence, rendered arrow absence across all main routes, and non-empty controls. The additional route audit uses a longer timeout and batched DOM reads to cover the full public surface reliably.

Lint, TypeScript and all seven unit tests passed. The GitHub Pages production build and 182-route prerender passed. Automated accessibility results are evidence rather than certification.

Visual comparison confirms unchanged campaign composition, type hierarchy, photography, section rhythm and responsive arrangements. Intentional differences are the restored rounded button geometry, source-inspired action hierarchy and label treatment, centred spacing and removal of decorative arrows. No unrelated redesign was performed.
