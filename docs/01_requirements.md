# Requirements baseline

Status: submission baseline, 6 December 2026. Personal content is supplied and the site is deployed. Teacher approval did not occur.

## Target audience
Primary audience: the course teacher and classmates reviewing the student's work. Secondary audience: potential collaborators interested in the student's education, interests and projects. Visitors may prefer Kazakh, Russian or English and may use a phone or desktop with a keyboard or assistive technology.

## User goals
Understand the student's background; read genuine learning/project examples and future goals; navigate comfortably in a preferred language; find an approved professional contact link; understand publication and privacy boundaries.

## Scope
Build one original static page using HTML, CSS and JavaScript. Include introduction, education, subjects, activities, projects, plans, contact and privacy. Supply equivalent essential content in KK/RU/EN, responsive navigation and accessible controls. Use one approved HTTPS professional profile as the contact route to avoid form processing. Confirmed source facts: public name Zhengis Bakhtybay; KBTU, Information Systems, third-year bachelor's student; plays and hosts DnD campaigns for the last 2–3 years. Keep the supplied casual tone. DnD is an interest/activity only; do not infer professional skills, achievements or projects. Other personal content and the default language are pending; English is the provisional default.

## Requirements and acceptance criteria
`requirements.csv` is the canonical register: 9 FR, 7 NFR, 9 US and 9 Given/When/Then AC records. Parent IDs connect stories to functional requirements and acceptance criteria to stories. All AC records must appear in executed tests. NFR checks are additional tests and may leave ac_id empty under the course schema.

Iteration numbers denote planned primary delivery/verification: functional content and story delivery in iteration 1; acceptance verification and quality improvements in iteration 2. Privacy controls apply from the start even when the final security check occurs later.

## Constraints
- Submission deadline: 2026-12-06, 23:59 UTC+5.
- Public GitHub repository name: `tsis01-<StudentID>`; student ID and final remote URL pending. Keep the requested local folder name.
- InfinityFree free hosting/subdomain with HTTPS; upload only src/ contents to htdocs.
- Preserve exact course filenames, schemas and IDs. Use UTF-8.
- Commit completed submission.json at repository root before the final v1.0 tag; do not attach it to the form. The form includes the vibe-coding platform name.
- Use exactly one group value: `Tue, 13 - 16`, `Tue, 16 - 19`, or `Thu, 14 - 17`.
- Education includes previous high school as required by Lesson 14 pp.10/34. Name remains pending; a deliberate privacy omission needs recording and teacher clarification, not an invented school.
- Language controls: data-testid="lang-kk", "lang-ru", "lang-en". Switching updates html lang. If a mobile menu is introduced, its trigger needs data-testid="menu"; the simpler default is visible wrapping navigation.
- Sections use data-section="intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy".
- Include UTF-8 charset, viewport metadata, a meaningful translated title and image alt attributes; no horizontal scrolling at 375 px.
- Every public project URL and deployed asset uses HTTPS. No broken links or missing files.
- Keep genuine AI evidence across planning, implementation, testing, debugging, refactoring and review. Preserve the exact initial implementation prompt and first usable output in docs/evidence/.
- Record five real teacher supervision checkpoints and changes following feedback. A prepared document is not teacher approval.

## Risks
| Risk | Response |
| --- | --- |
| Personal content or translations arrive late | Collect the short content inventory now; keep explicit pending items and verify all three languages before launch. |
| Oversharing or false claims | Student approves public content; omit prohibited details and unverified achievements. |
| Hosting/HTTPS takes time | Arrange authorized hosting access early in iteration 2 and verify HTTPS before final packaging. |
| AI generates inaccessible or incorrect code | Inspect each change, execute traceable tests, verify review findings and retain reasons for decisions. |
| Evidence is forgotten | Save exact exchanges and initial output during work; record tests/checkpoints only when they happen. |
| Agent guidance drifts from requirements | Keep AGENTS.md concise and consistent with the requirements; include it in the repository and reference its actual use in the report. |
| AI tool has no acceptable shareable project URL | Confirm an accepted URL/tool choice with the teacher before final submission; do not fabricate a URL. |
| No contact form despite forms in test categories | Prefer profile-link contact for privacy; record form testing as not applicable with a reason and clarify with teacher if required. |

## Exclusions
Authentication, backend, database, payments, analytics, contact forms, stored visitor preferences, paid services, frameworks, package installations and fabricated portfolio projects. No private photos, grades, documents, phone numbers, home addresses, credentials or account data. Optional images are omitted unless approved and licensed. If a requirement changes, update this baseline and its traceability before implementation.

## Backlog and iterations
The dates below are proposed work windows, not completed activity. Adjust around actual teacher availability while preserving two distinct iterations and checkpoint evidence.

| ID | Priority | Iteration | Work and requirement links | Completion evidence |
| --- | --- | --- | --- | --- |
| B-01 | high | 1: Dec 1-3 | Confirm public content, submission identity, default language and privacy boundaries; FR-03..08, NFR-04 | Approved content inventory; requirements checkpoint record |
| B-02 | high | 1: Dec 1-3 | Create sitemap, mobile/desktop wireframes, sequence and component diagrams, and two decisions with trade-offs | Editable diagram sources and design checkpoint record |
| B-03 | high | 1: Dec 1-3 | Build semantic single-page sections and navigation; FR-02..08 | First usable output, inspected source and meaningful commit |
| B-04 | high | 1: Dec 1-3 | Add complete KK/RU/EN switching and metadata; FR-01 | Working local prototype and prototype checkpoint record |
| B-05 | high | 2: Dec 4-6 | Plan and execute >=12 traceable tests; verify AC-01..09 and NFR-01..07, including another person's manual test | Actual results, defect records, screenshots and fixes |
| B-06 | high | 2: Dec 4-6 | Improve accessibility, responsive layout, translation accuracy, security and maintainability; record debugging/refactoring/review exchanges | Verified changes; >=3 accepted, 1 corrected, 1 rejected AI suggestions with reasons/evidence; quality checkpoint |
| B-07 | high | 2: Dec 4-6 | Deploy to InfinityFree with HTTPS and retest desktop/mobile in all languages | Public URL, hosted results, screenshots and launch checkpoint |
| B-08 | high | 2: Dec 4-6 | Complete reflection, report (including the actual role of AGENTS.md), AI evidence, slides, JSON and link files; review repository/privacy and release | Five final submission files, meaningful commit history, v1.0 tag SHA and actual form submission |

## Verification plan
Prepare at least 12 executed test records covering: (1-3) each language and metadata, (4) eight-section navigation, (5) approved content and privacy, (6) 375 px mobile layout, (7) desktop layout, (8) keyboard/focus/contrast/alt text, (9) links and assets, (10) two-browser compatibility, (11) HTTPS/secrets and size budget, (12) hosted behavior and graceful JavaScript-unavailable fallback. Use additional rows where needed so AC-01..09 each appears at least once. Record another person's real task-based observations. Form/input validation and authentication are not applicable to the proposed scope; do not invent tests for absent features. tests.csv contains the dated source/fixture results; browser/manual/hosted acceptance remains pending. Do not mistake fixture results for completed acceptance.

The 1 MB initial asset target and two-browser check are proposed project quality targets, not quoted course thresholds. Confirm or revise them at the requirements checkpoint.

## Definition of done
The student can explain the implementation and decisions. All approved requirements are implemented, all ACs are traceable to real tests, remaining limitations are disclosed, at least 12 tests and another person's manual test are recorded, and six genuine stage-specific AI exchanges plus five actual checkpoints are documented. Complete design sources, licenses, screenshots, 400-600-word reflection, the five submission deliverables and submission.json agree with the final site. The public HTTPS site works in all languages on mobile/desktop, and the graded v1.0 commit is submitted before the deadline.

## Changes after checkpoints
No checkpoint has been recorded. After each real checkpoint, add the date, feedback, resulting requirement/backlog changes and supporting evidence to docs/08_checkpoints.md; update this baseline and CSV as needed.

## Confirmed content update, 2026-12-06
Official English name: Bakhtybay Zhengis; Kazakh: Бахтыбай Жеңіс. Student ID 24B031693 and group Tue, 16 - 19 are submission metadata only. The public English display name remains Zhengis Bakhtybay. Previous school: NIS, Nazarbayev Intellectual School of Pavlodar City. Web Development / Lost & Found website taught teamwork. Unreal Engine / Volcano Escape course project teaches consistency throughout a semester. The current DnD campaign is approaching two years and supports creativity and relaxation; this is a specific campaign duration, not a replacement claim about the entire hobby. No other courses, responsibilities, achievements or project URLs were inferred. The supplied repository is https://github.com/HellBuilder/SoftEngEndterm2026; required final name is tsis01-24B031693. Publication is planned by the student, not performed here. Career aim: cybersecurity or Big Data specialist, currently seeking opportunities. Approved public contact/profile: https://github.com/HellBuilder. Translation/reflection review, real checkpoints, classmates testing, accepted AI project URL and hosted release remain pending. Earlier dated status statements are historical.

Current content status: all requested personal inputs are now supplied, including the cybersecurity/Big Data career aim and approved GitHub profile https://github.com/HellBuilder. No employment or qualification is claimed. Student review of translations/reflection, genuine evidence, repository naming, hosting and release still remain. Historical pending-input notes above describe earlier states.

## Final scope amendment
The student requested the rollable d20: FR-09/US-09/AC-09, delivered in iteration2 with keyboard, localized live result and reduced-motion checks. Public URLs are in submission.json. Classmate testing was skipped by explicit student decision; five checkpoints and four AI stages remain unmet. Earlier pending-content statements describe planning history; current content is in docs/02_content_privacy.md.
