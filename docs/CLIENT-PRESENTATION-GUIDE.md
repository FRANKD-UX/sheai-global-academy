# SHE.AI client walkthrough

Allow 15–20 minutes. Use the Phase 3 review branch and production preview, not the unchanged live site. Keep one desktop tab and a 390px mobile view ready.

1. **Homepage:** open with “The future belongs to her.” Point out the explicit AI education/leadership proposition and visible learning action. The imagery is a conceptual campaign, not a founder or member photograph.
2. **Academy and Institute:** explain the Institute behind the Academy and the verified educational philosophy. On the founder page, show how the source book now supports the philosophy rather than standing in for a portrait. An approved portrait remains a client asset request.
3. **Curriculum:** select levels in the ten-colour explorer. Explain that original names and colours connect pathways, books and Passport editions. Use the Future Map as a rules-based local orientation tool, not an AI assessment.
4. **The Hundred Books:** use a collection spine to filter the catalogue, then search a title. Open Book One and its verified chapter questions. All 100 source covers and titles remain; covers do not imply publication.
5. **Passport:** select several editions, including gold Level Nine and ink Level Ten. Show the five evidence categories, four houses and five-stage roadmap. The visual is conceptual and no record, payment capability or accreditation is issued.
6. **Ecosystem:** select books, capstones and houses. The ordered map turns the original room-based complexity into an understandable relationship between knowledge, practice and contribution.
7. **Girls and community:** show the source age stages and adult enquiry routes. Visit Her Voices and High Tea to demonstrate distinct editorial/campaign compositions. Events are planned; voices are theme previews awaiting consent and approval.
8. **Membership:** show current source pricing, annual/monthly preferences, founding distinctions and planned benefit comparison. Select a plan and demonstrate validation. Explain that reviewing an interest does not send information, reserve a place, activate membership or charge anyone.
9. **Institutions:** show the corporate value proposition and direct programme enquiry. Credibility comes from curriculum, founder/institute context and development transparency, not invented partner logos.
10. **Mobile and sharing:** open the navigation, show the visible Join action and clear first-viewport learning CTA. Demonstrate Passport selection and catalogue filtering at 390px. Show the dedicated 1200×630 sharing artwork rather than webpage screenshots.

## Strong design decisions to explain

- The accepted editorial typography, ivory/aubergine identity and original button geometry are preserved.
- Source intellectual property has visible continuity: ten curriculum colours, real cover artwork, Passport and the original weave.
- Practical copy, readable product metadata and direct enquiry labels reduce friction without removing aspiration.
- The founder treatment is honest about missing photography. Concept art is labelled, not passed off as issued products.
- The public site supports discovery and enquiries; the future learning/service platform remains a separate integration phase.

## Review build

```sh
git switch phase-3/client-presentation
npm install
PRERENDER_PORT=4186 npm run build:pages
BASE_PATH=/sheai-global-academy/ npm run preview -- --port 4176
```

Open `http://localhost:4176/sheai-global-academy/` locally. The generated HTML itself contains production URLs and portable asset paths, never local preview URLs. The live `gh-pages` branch is deliberately unchanged. New public sharing-image URLs become available only after the reviewed version is approved and deployed.

Close with `CLIENT-ASSET-CHECKLIST.md`. Discuss approvals and authentic client material before describing future operational services. Avoid presenting the frontend as a functioning LMS or credential platform.
