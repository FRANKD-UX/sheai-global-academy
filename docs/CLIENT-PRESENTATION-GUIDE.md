# SHE.AI client walkthrough

Allow 20–25 minutes. Use the Phase 3.1 review branch and production preview, not the unchanged live site. Keep one desktop tab and a 390px mobile view ready.

1. **Flagship homepage:** preserve “The future belongs to her.” and the accepted editorial campaign. The new launch entry explains availability without weakening the opening story.
2. **Brand and institution:** show the Institute, founder and verified educational principle. The redesign replaced the original room interface with a clearer institution while retaining its African-born identity.
3. **Interactive curriculum:** select several of the ten original colours. The customer benefit is a visible progression from starting point to stewardship.
4. **The Hundred Books:** search/filter the complete verified catalogue. All one hundred titles and covers remain intact.
5. **Book One:** show its dominant official cover, chapter questions and new learning-preview treatment. It is a verified outline, not an invented manuscript extract.
6. **Workshops:** explain how chapter topics become intended learning formats. Topics are discoverable; schedules and facilitators are unconfirmed.
7. **Future Map:** demonstrate the six-question rules-based orientation. It is useful now without an account and is not presented as an AI assessment.
8. **Entrepreneurship Passport:** select editions and show five evidence categories, four houses and the roadmap. No credential or financial service is live.
9. **Interactive ecosystem:** select books, practice, Passport and houses. The model makes the original room relationships easier to understand.
10. **Ask Kitso:** open the optional guide, choose a verified question and demonstrate an unknown question. Kitso restores the original personality without a generic chatbot or fabricated answer.
11. **SHE.AI Girls:** show age-aware stages, trusted-adult language and adult-only enquiries. Safeguarding approval remains a client dependency.
12. **Community and events:** visit Her Voices and High Tea. Status language distinguishes editorial themes and planned gatherings from live programmes.
13. **Membership:** compare source prices, billing and intended benefits. This is the decision experience.
14. **Join SHE.AI:** carry Founding Membership into Join. The focused summary prepares a verified WhatsApp message but never requests payment or claims activation.
15. **Institutional partnerships:** show programme formats and context-specific contact. No unapproved partner names or logos are used.
16. **Launch overview:** review available, editorial, planned, development and date-to-be-announced states in one place.
17. **Mobile experience:** open Kitso and Join at 390px, then show Passport and catalogue interactions. Responsive checks also cover 320 through 1920px.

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

Close with `CLIENT-ASSET-CHECKLIST.md` and
`DESIGN-FREEZE-CHECKLIST.md`. This is a comprehensive frontend experience
awaiting organisational approval and future platform integration—not a live
LMS, registration, payment or credential system.
