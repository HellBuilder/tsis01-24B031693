# TSIS #01 report source

Submission version, 6 December 2026. The site is deployed. This report identifies incomplete course evidence explicitly.

Part A. Project and scope

Bakhtybay Zhengis (Бахтыбай Жеңіс), student 24B031693, group Tue, 16 - 19, studies Information Systems at KBTU in the third year and previously attended NIS Pavlodar. Public English display: Zhengis Bakhtybay. The site contains eight sections in KK/RU/EN. Lost & Found from Web Development taught teamwork; Volcano Escape from Unreal Engine teaches consistent semester-long work. The almost-two-year DnD campaign supports creativity and relaxation. Career aim: cybersecurity or Big Data specialist, currently seeking opportunities. The approved GitHub profile is the contact route.

Part B. Requirements and plan

The final register contains 9 functional requirements, 7 non-functional requirements, 9 stories and 9 Given/When/Then acceptance criteria across two planned iterations. FR-09/US-09/AC-09 record the later user-requested rollable d20. The backlog covers requirements, content, design, implementation, quality, review and launch. Original dates describe a plan, not teacher supervision. All five required checkpoints did not occur and remain pending.

Part C. Content, privacy and ethics

Only supplied facts are used. Student ID/group appear in required submission metadata, not on the website. No phone, address, grades, documents, private photos or credentials are included. Risks include oversharing, false AI claims, translation errors, copyright and account security. Controls are limited approved facts, source/owner records in LICENSES.md, no downloaded artwork, no forms/accounts/analytics/storage and keeping credentials outside the project. Hosting and GitHub may process requests independently. Final linguistic approval is not recorded.

Part D. Design and decisions

The page uses semantic sections, ordinary anchors and visible wrapping navigation. The five static files separate English fallback HTML, styling, translation data, language logic and d20 logic. Editable sitemap, wireframes, component and sequence diagrams are in docs/diagrams/. A framework-free page is easy to host but translations require manual maintenance. A single page reduces navigation complexity but links wrap on narrow screens. An original SVG die references DnD without downloaded assets. The die is a native button with click/Enter/Space activation, a 1-20 result, localized live announcement and reduced-motion support. It stores no visitor data.

Part E. Implementation and AI workflow

Codex assisted with requirements, design, code and checks. AGENTS.md supplied scope, constraints and acceptance guidance. The exact initial delegated implementation prompt and first usable output are saved. Two complete internal exchanges document implementation and review; these are not a full outer-chat export. Planning, testing, debugging and refactoring stage records remain incomplete. No suitable shareable Codex project URL is available, so the JSON field remains blank rather than invented.

Part F. Testing, defects and review

The CSV preserves 49 executed cases: 45 PASS within their stated scopes and four historical missing-content FAIL followed by successful rechecks. Every AC has evidence. Fifteen source/fixture checks pass; initial assets total 30,479 bytes and calculated text-palette contrast is at least 8.53:1. Edge tests at 375/1280 px cover translations, navigation, skip link, overflow and fallback. Deterministic d20 checks cover boundary values, keyboard activation, repeated-result announcements, language preservation and reduced motion.

Missing/incomplete dictionaries previously broke controls; validation now preserves English fallback. Two regression cases failed on the earlier runtime and passed after the fix. Accepted review suggestions: validate translations, read actual CSS contrast values, derive fixtures from HTML. Corrected suggestion: match real id attributes, excluding data-testid. Rejected suggestion: persistent language storage conflicts with the no-storage scope. Reasons and evidence are in docs/05_ai_review.md.

Part G. Deployment and launch evidence

Public site: https://24b031693.freedev.app/. Repository: https://github.com/HellBuilder/tsis01-24B031693. The student uploaded the five files to InfinityFree on 6 December 2026. The coordinator verified HTTPS without certificate bypass, three-language metadata at desktop/mobile widths, eight sections without horizontal overflow, d20 click/Enter, contact navigation and an empty browser error log. InfinityFree initially redirects to ?i=1. Canonical submitted URL is the root. Exact scope: docs/evidence/hosted-smoke-20261206.md. No exhaustive hosted navigation, external-link test or saved hosted screenshot is claimed.

Part H. Reflection and limitations

The reflection appears in the appendix. Final student approval is not recorded. The student explicitly skipped classmate testing. Five teacher checkpoints, four AI stage records, a shareable Codex project URL, comprehensive accessibility and formal second-browser comparison remain incomplete. Successful deployment and release do not satisfy these missing requirements.

Part I. Submission and release

The five required files are in submission/. Root submission.json is committed before v1.0; it is not attached to the form. The form includes identity, exact group, site/repository URLs, the full 40-character v1.0 SHA, platform Codex and no login credentials because authentication is absent. The immutable SHA is supplied separately to avoid embedding a commit's own hash inside itself. Deadline: 6 December 2026, 23:59 UTC+5.
