# TSIS #01 report source

DRAFT — local prototype only, 2026-12-04. Student review and missing evidence required before submission. This source is intended for a draft report, not a claim of completion.

Part A. Project and scope

Zhengis Bakhtybay is a third-year Information Systems bachelor's student at KBTU. The supplied personal description says he plays and hosts DnD campaigns and has done so for the last 2–3 years. The portfolio has eight sections and KK/RU/EN text. No other personal achievements, professional skills or projects are claimed. Subjects, projects, plans and a contact link remain pending.

Part B. Requirements and plan

The baseline contains 8 functional requirements, 7 non-functional requirements, 8 user stories and 8 Given/When/Then acceptance criteria. The two-iteration plan covers prototype delivery followed by quality, review and launch preparation. Scope: plain static HTML/CSS/JS, no login, database, form processing, analytics or stored language preference. See 01_requirements.md and requirements.csv for exact IDs and the prioritized backlog. The original dates are planned windows, not proof that teacher checkpoints occurred.

Part C. Content and privacy

Only supplied name, education and DnD facts are used. Public/private boundaries are in 02_content_privacy.md. No phone number, home address, grades, documents, credentials or private photos are included. The site has no forms or visitor storage. Hosting providers can process requests independently; the privacy notice does not promise otherwise. LICENSES.md records origins without inventing a license.

Part D. Design

One page uses semantic HTML with ordinary section anchors and visible wrapping navigation. A dark slate palette, gold accents and an original decorative SVG die reflect the confirmed hobby. Source files: index.html, styles.css, content.js and app.js. The English HTML is a readable fallback. Editable sitemap, sequence/component diagrams and desktop/mobile wireframes are in docs/diagrams/. Trade-offs: no framework reduces setup but content remains manually edited; one page is simple but navigation wraps on mobile. No browser screenshots have been captured.

Part E. Implementation and AI use

AGENTS.md supplied scope, content boundaries, conventions and acceptance guidance. The initial delegated implementation prompt and first usable source snapshot are preserved in docs/evidence/. Two real internal Codex exchanges are documented: ai/exchange-02.md (implementation) and ai/exchange-06.md (review). Four other stage templates remain incomplete; the six-stage AI evidence requirement is not yet met. Internal delegations are labeled and are not represented as a complete export of the user's chat.

Part F. Testing and review

There are 17 planned browser/content/manual cases and 15 current executed source/DOM-fixture checks. All 15 narrow checks pass; they do not prove full browser or assignment acceptance. The initial four files total 24,615 bytes. The actual CSS text palette has calculated contrast of at least 8.53:1. The tests cover three-language logic, section targets, translation parity, local assets, privacy API inspection and fallbacks. Missing and incomplete translation data previously broke the controls; the corrected code preserves readable English and disabled controls. Both new regression cases fail against the original committed runtime and pass after the fix. Evidence: docs/tests.csv and docs/evidence/local-review-checks.md.

Review decisions: accept translation validation, actual-CSS contrast checks and HTML-derived control/fallback checks; correct the anchor-ID matcher to exclude data-testid; reject persistent language storage because the approved scope has no browser storage. Full reasons and evidence are in 05_ai_review.md. Traceability and remaining checks for every AC are in 04_testing.md.

Part G. Deployment and current limits

No publishing was authorized or performed. InfinityFree with HTTPS remains the plan. There is no live demo URL, release tag or hosted test evidence. Browser-tool access to local file URLs was blocked; no workaround or browser acceptance claim was made. Actual rendering at 375 px and desktop widths, keyboard use, second-browser behavior, translation review and another-person testing remain pending. All five teacher checkpoints remain unapproved. See 06_deployment.md and 08_checkpoints.md.

Part H. Reflection

Use the 400–600-word provisional first-person draft in 07_reflection.md only with its student-review label. The student must revise and approve it before final submission; no unreported personal learning or launch experience is asserted.

Part I. Final package status

Required final names: 01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt and 05_presentation.pptx in submission/. PDF/PPTX drafts may be prepared next, but they must be visibly marked provisional and contain the same pending statuses. Identity fields, repository/project URLs, six complete AI stages, teacher/manual evidence, hosted checks, final v1.0 SHA and form submission remain incomplete. Deadline: 6 December 2026, 23:59 UTC+5.
