# Phase 3.1 asset optimisation

The original photographs and original font files are retained. Responsive WebP derivatives change resolution/encoding only, preserving the entire image, natural proportions, art direction, alt text and CSS crops. Hero variants are approximately 43KB/64KB at 780/1080 wide versus the original 119KB; community variants approximately 77KB/112KB versus the original 167KB. Chrome WebP encoding quality is .88. Sizes vary slightly with encoder versions.

Regenerate those four assets with `node scripts/optimize-assets.mjs`, using the existing Playwright/system Chrome tooling. This is optional design-time work; a build uses the committed assets and does not require generation. `srcset`/`sizes` choose an appropriate derivative. Desktop originals remain available.

A local Georgia fallback is metric-matched to the normal/italic Cormorant advance widths and vertical metrics, preventing the measured catalogue heading from changing line count during font loading. The actual loaded brand font is unchanged. Institutional lead imagery is explicitly high priority after being identified as its LCP element.

The existing Cormorant normal/italic and Manrope WOFF2 fonts are subset to Latin/extended Latin, Latin Additional, general punctuation and currency ranges (U+0000–024F, U+1E00–1EFF, U+2000–206F, U+20A0–20CF). Existing layout features are retained. The three active subsets total approximately 82KB versus 160KB. Existing font licences remain in public/fonts. No typeface or visual weight change is intended. Add appropriate subsets if approved future content introduces scripts outside this range; never discard original files.

The installed system FontTools generated the committed subsets; it is not a frontend/build dependency. Optional regeneration with that tool:

```sh
pyftsubset public/fonts/cormorant-garamond-normal.woff2 --output-file=public/fonts/cormorant-garamond-normal-latin.woff2 --flavor=woff2 --layout-features='*' --unicodes='U+0000-024F,U+1E00-1EFF,U+2000-206F,U+20A0-20CF'
```

Repeat for Cormorant italic and Manrope normal, preserving each filename pairing. Font display remains swap; only the normal editorial font and body font are preloaded. Italic loads when used. The optional guide and enquiry form code remain separate chunks; Kitso is not requested on an ordinary homepage load. Sharing art is still metadata-only and does not add normal page image requests.

See the performance JSON in docs/screenshots/phase-3.1 for current measured transfers and lab metrics. This document describes the asset treatment, not a field-performance guarantee.
