# Imagery provenance

## Original Academy assets

`public/images/covers/001.jpg` through `100.jpg` were retrieved from the original Academy’s `/covers/t/NNN.jpg` paths. Missing initial downloads were retried against `/covers/NNN.jpg`. All 100 local images were checked in the browser without failures. These remain source-supplied cover artwork for planned books; the presence of a cover is not evidence of publication.

`public/images/book-one-original.jpg` is the source’s embedded 640×960 Book One JPEG. It is used in the publishing and author features. It does not depict the founder. The source includes photographic labels but no actual founder portrait. The previously assumed portrait was identified as a book cover during visual QA and corrected before delivery.

## Generated assets

The built-in OpenAI image generation tool was used. No API key or external AI service is part of the website.

| Asset | Local path | Role |
| --- | --- | --- |
| Four-panel art-direction board | `docs/design-concept.png` | Reference only; not used as a screenshot masquerading as UI |
| Hero photograph | `public/images/hero.webp` | Conceptual campaign portrait; no real-person identity claim |
| Collaborative learning photograph | `public/images/community.webp` | Conceptual adult intergenerational learning; not actual members or event attendees |

PNG outputs were generated first, then converted to WebP for the local production assets. Conceptual-image disclosures appear in the hero and long-form image captions. Alt text describes conceptual scenes.

### Concept prompt

Premium desktop design board for SHE.AI Global Women’s AI Academy: homepage first viewport, publishing, curriculum explorer and membership. Ivory #FAF7F1, aubergine #201A34, sparse champagne gold. Dramatic Cormorant Garamond with Manrope. Sharp buttons, fine rules, editorial whitespace and African architectural photography. Header with the six requested navigation areas. Hero “The future belongs to her.” Publishing books, ten-level rows and horizontal membership pricing. No fake logos or statistics. The generated board’s sample titles/level labels were replaced by verified source content as required by the brief.

### Hero prompt

Premium African editorial campaign photograph, landscape 1536×1024. Confident adult Black African woman with natural short textured hair, cream linen tailoring, warm Botswana-inspired architectural courtyard, ochre plaster and stone, late-afternoon side light. Woman at the right with quiet left-hand stone space. Natural expression, realistic skin, understated jewellery, no text, watermark, robots or technological effects. Conceptual brand photograph, not a founder or member.

### Community prompt

Wide editorial photograph of three adult Black African women from different generations around a book and laptop in a contemporary sunlit stone library. Violet blouse, cream shirt and terracotta jacket. Natural engaged conversation, warm analogue feeling, realistic people, no text or watermark. Conceptual campaign image, not documentary event photography.

## Native visual compositions

The Passport, High Tea, conference and shop use editable HTML/CSS typography and geometry. They are clearly conceptual or planned products. The Passport does not claim a functioning financial card or official credential. No stock or generated portraits are attributed to actual institutional representatives.

## Fonts

Cormorant Garamond and Manrope were retrieved through Google Fonts and converted locally to WOFF2. SIL Open Font License texts are in `public/fonts/`. Fonts are served locally; no third-party font request is required at runtime.

## Approval

The organisation should approve publication rights for original covers, brand artwork and generated campaign use before public launch. A supplied real founder photograph can replace the book-cover author treatment when rights and identity are confirmed.
