# SHE.AI client presentation guide

Allow approximately 20 minutes. Phase 3 is publicly deployed at https://frankd-ux.github.io/sheai-global-academy/. Phase 3.1 is a separate review branch, `phase-3.1/client-experience`; do not describe its new features as live until that revision is deployed and independently verified. No organisational approval is implied by publication.

The original website contained a rich room-based ecosystem. The redesign makes that intellectual substance easier for a first-time visitor to understand. Preserve its accepted visual direction during the walkthrough and focus on practical value.

| Stop | Original challenge and improvement | Customer benefit and current demonstration | Future dependency |
| --- | --- | --- | --- |
| 1. Homepage | Internal room structure became a clear public introduction, retaining “The future belongs to her.” | Understand the women’s AI education/leadership proposition and find a starting point | Approved campaign imagery/copy |
| 2. Brand and institute | Institutional identity was difficult to scan; editorial hierarchy now establishes purpose | Explain the institute, Botswana roots and source-based founder story | Master logo, portrait, final biography and legal identity approval |
| 3. Curriculum | Ten levels are discoverable using original colours and exact names | Select levels; follow related books and intended workshops | Programme delivery and educational standards |
| 4. Hundred Books | The library now behaves like a curated publishing collection | Search/filter all 100 entries; save identifiers locally | Final publication and cover rights approval |
| 5. Book One | Featured book identity is unambiguous; Book Two is intentional secondary collection artwork | Original cover, verified questions and a navigable outline preview | Authorised manuscript/lesson sample; no invented extract is shown |
| 6. Workshops | Practical topics and enquiries are easier to find | Search/filter thirty verified Book One topics; prepare an enquiry | Dates, facilitators, delivery and future registrations |
| 7. Future Map | Visitors can identify a direction without account creation | Answer six questions and inspect transparent rules-based suggestions | Future assessment/LMS integration, separately authorised |
| 8. Passport | The original flagship becomes a distinctive product showcase | Select all ten editions; explore five evidence categories, four houses and roadmap | Final artwork, product development, governance; no issued credentials |
| 9. Ecosystem | Product relationships are selectable and readable | Explain how books, practice, community and the intended record connect | Operational programmes and partnerships |
| 10. Ask Kitso | Original culturally grounded guide returns as optional public discovery | Open intentionally; select a question, search a title/level, try an unknown question and dismiss with Escape | Future provider behind the service boundary; no generative AI or live agent today |
| 11. SHE.AI Girls | Seeing/Understanding/Shaping are framed for adults guiding young learners | Parents/educators explore the vision and make adult enquiries | Safeguarding, guardian consent and delivery approvals |
| 12. Community/events | Dedicated campaign experiences replace undifferentiated rooms | Explore High Tea, conference and Her Voices with honest timing/content labels | Dates, venues, speakers, contributor consent; no bookings claimed |
| 13. Membership | A decision-making page retains prices and intended benefit comparison | Compare currency/billing, standard/founding and sponsored participation | Client-confirmed commercial terms and rollout |
| 14. Join SHE.AI | A focused enquiry replaces the duplicated membership page | Carry a selected option/price, change it, intentionally open a topic-only WhatsApp message | Future enrolment and payments are separate; none are simulated |
| 15. Institutions | Corporate/education/partnership routes communicate practical value | Follow a context-specific enquiry; prospective relationships remain explicit | Approved delivery agreements and partner permissions |
| 16. Launch overview | Different development states are understandable in one place | Explore available tools, editorial books, planned programmes and unconfirmed events without a fictional schedule | Confirmed releases and client status maintenance |
| 17. Mobile | Dedicated composition retains typography and comfortable controls | Show the first viewport, navigation, Kitso, catalogue, Passport and membership enquiry | Continue device QA as approved content changes |

## Demonstration boundaries

Forms validate locally but do not deliver enquiries. The real contact alternative opens WhatsApp with a short topic-only message; the visitor reviews and sends it intentionally. Do not enter a child’s details or sensitive stories. The newsletter does not collect an email or create a subscription. Saved books/pathways are non-sensitive local preferences, not account progress. The member-access page is a future concept, not authentication. Product imagery and generated campaign scenes remain labelled conceptual treatments.

## Review build

Switch to `phase-3.1/client-experience`, run `npm install`, `npm run build:pages`, then `npm run preview -- --port 4371`. Open `http://localhost:4371/sheai-global-academy/`. Stop the preview before prerendering another build to avoid Vite’s project lock. Static route checks use trailing slashes in the preview so each route serves its own HTML.

Use `docs/PHASE-3.1-CLIENT-EXPERIENCE.md` for executed test evidence, `CLIENT-ASSET-CHECKLIST.md` for approvals and `DESIGN-FREEZE-CHECKLIST.md` for the boundary between engineering completion and formal client acceptance. Agree a controlled freeze and separate future integrations rather than reopening successful design decisions.
