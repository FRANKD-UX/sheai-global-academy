# Future backend integration

No backend is included or required by the current frontend.

## Introduce services deliberately

Replace local review-only behaviour with typed adapters once the organisation approves a real service. Suggested boundaries are `ContentRepository`, `EnquiryService`, `MembershipService`, `IdentityService`, `LearningRecordService` and `CredentialService`. These are future interfaces, not installed infrastructure.

Each should return explicit pending, confirmed, unavailable and error states. A validated form is not evidence of server receipt. A selected membership is not a paid or activated membership. A saved interest is not an enrolment. A completed reflection is not an assessed credential.

## Content and governance

Confirm publication readiness for every book, workshop formats, facilitator identities, event dates/venues, programme availability, institution identity and currency-specific pricing. Replace theme previews with approved articles only when contributor consent and editorial sign-off exist. Preserve status fields rather than inferring availability from a scheduled date.

## Forms and stories

Implement server validation, rate controls, consent records, retention, deletion and access controls before enabling submissions. Provide an organisational privacy contact. Her Story requires a separate publication-consent workflow; no sensitive story text should enter analytics, logs or browser storage. Children’s information needs a guardian and safeguarding process; the current site collects none.

## Membership and payments

Establish terms, cancellation, refunds, supported currencies and actual benefit delivery. Verify billing server-side with an approved payment provider and signed webhooks. Keep payment state separate from identity and membership entitlements. Never issue success based on a client callback alone.

## Identity and learning

Use an approved identity service, secure cookies and server-authorised access. Define record ownership, assessment criteria, moderation, audit history and data access rights. The current sign-in route intentionally does not collect passwords.

## Passport and accreditation

The Passport is in development. Establish credential standards, issuer identity, revocation, verification and institutional recognition before representing records as verified. Do not imply accreditation, financial eligibility, credit transfer or access to funding without documented agreements.

## Kitso

The current site uses local discovery and rules-based Future Map logic. A future AI guide requires an approved knowledge corpus, source attribution, privacy and safety review, and a server-side integration. No AI credentials belong in the Vite client bundle. An AI-generated response must never become an institutional promise without verification.

## Production operations

Approve legal drafts, deployment domain, asset rights and accessibility review. Add monitoring, release procedures, privacy-aware analytics if appropriate, backup/export procedures and actual service-level commitments only once the underlying operations exist.


## Phase 2 product boundaries

Passport edition selection and ecosystem selection are presentation state only. They create no holder, credential, evidence, finance or institution records. Any future Passport adapter must obtain verified evidence and consent from a trusted service; never infer achievement from a selected colour, saved book or frontend question response. Collection selection reuses local filters. Membership identity art follows local selection and is not an activation record.

## Phase 3.1 boundaries

Kitso presentation lives in `features/kitso/Kitso.tsx`; `GuideService` in `service.ts` supplies a typed response contract. The current adapter is deterministic and local, using verified topics plus existing books/levels. A future provider needs explicit consent, content provenance, data retention rules, safeguards, abuse handling, failure states and authentication only if justified by the approved product. No conversation or personal question is persisted now, and no remote AI request is made.

`LearningPreviewContent` supports authorised extracts, objectives, explanations, exercises, reflections and knowledge checks. Public use currently supplies only source chapter questions. Populate `authorisedSample` only with client-approved material and attribution. A future content repository can supply this model; LMS progress, assessments and membership access controls belong behind separately authorised services. Client-side visibility is never an access-control mechanism, and the current outline counter is not recorded learning progress.

Membership selection is a validated, non-sensitive URL contract (plan/currency/billing). Join only prepares a topic-only WhatsApp enquiry that the visitor chooses to send. Future enrolment should replace this contact step with verified server-side plan/pricing and explicit consent; this frontend must not be mistaken for checkout. Existing enquiry forms retain local validation only; newsletter delivery is not implemented and no email is collected by its modal.
