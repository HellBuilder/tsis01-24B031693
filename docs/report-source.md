# TSIS #01 report source

DRAFT — local prototype, 2026-12-06. Student review, remaining evidence and deployment are required before submission.

Part A. Project and scope

Bakhtybay Zhengis (Бахтыбай Жеңіс) is a third-year Information Systems student at KBTU, previously at NIS, Nazarbayev Intellectual School of Pavlodar City. The public English display name is Zhengis Bakhtybay. The one-page portfolio contains eight sections and KK/RU/EN text. Web Development and the Lost & Found website taught teamwork; the Unreal Engine course project Volcano Escape teaches consistent semester-long work. The current DnD campaign is approaching two years and supports creativity and relaxation. Career aim: cybersecurity or Big Data specialist, currently seeking opportunities. Approved public contact/profile: https://github.com/HellBuilder.

Part B. Requirements and plan

The register contains 8 functional requirements, 7 non-functional requirements, 8 user stories and 8 Given/When/Then acceptance criteria across two planned iterations. The backlog covers content, design, implementation, quality, review and launch. Scope is static HTML/CSS/JS without login, database, forms, analytics or stored language preferences. The original schedule is a plan, not proof of teacher checkpoints.

Part C. Content and privacy

Only supplied facts are used. Student ID and group appear in required submission metadata, not on the site. No phone number, home address, grades, documents, private photos or credentials are published in site content. Source/ownership records are in LICENSES.md. Hosting providers may process requests independently; the privacy notice does not promise otherwise. Translation wording needs student review.

Part D. Design

Semantic sections, ordinary anchors and visible wrapping navigation serve one page. A dark slate palette, gold accents and original SVG die reflect the stated hobby. index.html supplies an English fallback; styles.css owns layout; content.js stores translations; app.js updates text and metadata. Editable sitemap, component/sequence diagrams and desktop/mobile wireframes are in docs/diagrams/. Trade-offs: no framework simplifies hosting but content requires manual translation edits; one page simplifies navigation but links wrap on narrow screens. Local browser screenshots are in docs/evidence/.

Part E. Implementation and AI use

AGENTS.md supplied scope, constraints and acceptance guidance. The initial delegated prompt and first usable source are preserved. Two complete internal Codex exchanges document implementation and review, not a full export of the user's chat. Planning, testing, debugging and refactoring templates remain incomplete. Missing history is not reconstructed.

Part F. Testing and review

Source/DOM-fixture checks cover language logic, assets, privacy APIs, contrast and fallbacks. Local headless Edge smoke covers KK/RU/EN at 375/1280 px, navigation, keyboard skip link, overflow and JavaScript-off fallback. The dated tests.csv preserves actual results, including initial content failures and later rechecks; old FAIL records are not erased. Every AC has evidence, but human translation approval and final acceptance remain separate. See docs/evidence/ for current output and screenshots.

Review decisions: accept translation-data validation, actual-CSS contrast checks and HTML-derived fixtures; correct the anchor-ID matcher; reject stored language preferences because scope excludes browser storage. Two regression tests failed on the earlier runtime and passed after correction. Reasons and evidence remain in docs/05_ai_review.md. Content updates keep English HTML and all dictionaries synchronized.

Part G. Deployment and current limits

The student supplied https://github.com/HellBuilder/SoftEngEndterm2026. Its name differs from required tsis01-24B031693; no rename, network verification or push occurred. InfinityFree publication is planned after checks. No live URL, launch screenshots, hosted results or final tag is claimed. Second-browser, comprehensive accessibility, another-person tests and all five teacher checkpoints remain pending.

Part H. Reflection

The first-person 400–600-word reflection is a provisional draft requiring student review. It does not establish unreported learning, teacher approval or launch experience.

Part I. Submission

Keep all five required files in submission/. Commit completed root submission.json before v1.0; do not attach JSON to the form. Form fields include identity, exact group, website/repository URLs, full 40-character SHA, vibe platform name and test login only if needed. Identity is supplied; site URL, accepted AI project URL, final repository naming, evidence and release remain incomplete. Deadline: 6 December 2026, 23:59 UTC+5.
