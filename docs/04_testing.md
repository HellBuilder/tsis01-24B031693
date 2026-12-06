# Testing, security and quality

## Test plan
Cases below are planned, not PASS results. `tests.csv` contains only checks actually executed. Human content approval, browser checks, another tester and deployment remain separate evidence.

| ID | AC | Category | Action | Expected |
| --- | --- | --- | --- | --- |
| T-01 | AC-01 | language | Select KK | Text, title, description and html lang become Kazakh; selected state updates |
| T-02 | AC-01 | language | Select RU | Text, title, description and html lang become Russian; selected state updates |
| T-03 | AC-01 | language | Select EN after RU | English restored with current hash and focus preserved |
| T-04 | AC-02 | navigation | Activate all eight section links | Each reaches its matching data-section target |
| T-05 | AC-03 | content | Compare intro in each language against supplied facts | Name and DnD biography match; no invented claims |
| T-06 | AC-04 | content | Inspect education and subjects | Education including previous high school and approved subject descriptions are complete; high school and subjects currently pending |
| T-07 | AC-05 | content | Inspect activities and projects; open any approved links | Only confirmed experiences; project availability confirmed; content currently pending |
| T-08 | AC-06 | content | Inspect plans in all languages | Confirmed future goals shown; currently pending |
| T-09 | AC-07 | contact | Activate approved professional profile link | Correct HTTPS profile opens; currently link pending |
| T-10 | AC-08 | privacy | Compare privacy text and implementation | No forms/accounts/storage/analytics; external host processing acknowledged |
| T-11 |  | responsive | Review at 375 px and >=1280 px in all languages | No horizontal scroll, overlap or clipped content |
| T-12 |  | accessibility | Use keyboard and inspect contrast/headings/alt text | Visible focus; logical order; semantic structure and sufficient contrast |
| T-13 |  | compatibility | Repeat navigation and languages in two available browsers | Same core behavior; record browser versions |
| T-14 |  | failure handling | Disable JavaScript and reload | English content and navigation readable; language buttons disabled |
| T-15 |  | performance | Measure initial local file bytes; inspect requests | Under proposed 1 MB budget and no third-party requests |
| T-16 |  | security and deployment | Review source/history then hosted HTTPS page and assets | No credentials or insecure URLs; live assets/links work; hosting pending |
| T-17 |  | manual user testing | Ask another person to find activities and contact | Record actual observations and consent; contact currently pending |

## Automated checks
Run the repository check script: `node tools/check-site.cjs`. It checks HTML structure, local asset paths, translation parity, language behavior with a minimal DOM fixture, prohibited storage/network APIs, size budget and line endings. It does not render a browser or establish visual accessibility.

## Manual user testing
Pending. No other person's test or teacher approval is claimed.

## Defects and corrections
Subjects, project details, future plans and contact URL are pending. Do not count their content acceptance criteria as passed. KK/RU wording needs student review.

## HTTPS, input validation, secrets, authentication, failure handling, backup
Hosting and live HTTPS checks are pending. No form, user input processing or authentication exists, so those feature-specific tests are not applicable. English content remains available without JavaScript. Working files were backed up before replacement; review source and Git history before publication.

## Latest results
15 source/DOM-fixture checks passed on 2026-12-04; see evidence/local-review-checks.md and tests.csv. Two regressions were verified to fail against the committed pre-fix runtime. Browser/manual/hosted cases remain open. Earlier 11-check evidence is retained in evidence/local-checks.md.

## Acceptance traceability
No acceptance criterion is marked fully accepted without its remaining human/browser check.

| AC | Planned cases | Current evidence | Remaining work |
| --- | --- | --- | --- |
| AC-01 | T-01..03 | Language fixture PASS; T-26..29 resilience/parity PASS | Actual browser switching and translation review |
| AC-02 | T-04 | T-18 source target check PASS | Activate links in a browser |
| AC-03 | T-05 | Supplied name and DnD wording present in source | Student confirms all language meanings |
| AC-04 | T-06 | Education present | Previous high school and subject descriptions pending |
| AC-05 | T-07 | DnD activity present; project notice honest | Student confirms project content/availability |
| AC-06 | T-08 | Short pending notice | Confirm and add future goals |
| AC-07 | T-09 | No form or invented profile | Confirm and add HTTPS contact link |
| AC-08 | T-10 | T-21 source privacy check PASS | Verify final host behavior and translated notice |

Planned checks T-01..03 retain their IDs in the results register but explicitly identify fixture scope; browser execution remains pending. There are no invented FAIL rows for tests that have not run.

## Update, 2026-12-06
Local Edge smoke and screenshot inspection passed at 375/1280 px in all languages, including nav links, keyboard skip link and no-JavaScript fallback. Tests.csv records 29 cases: 25 PASS and four source-content FAIL (AC-04..07). Every AC now has recorded evidence; coverage does not mean acceptance. AC-03 English facts pass source inspection but multilingual approval remains pending. Read evidence/readiness-20261206.md for scope. Second-browser, full keyboard/accessibility, student, other-person and hosted checks are still open.

## Latest content recheck, 2026-12-06
All requested personal content is now supplied and implemented, including school, course projects, career aims and approved GitHub profile. T-44..48 record successful source-content rechecks after the four earlier failures. T-49..57 record successful local Edge reruns; see evidence/content-update-20261206.md. Historical rows remain unchanged. Translation/reflection approval, second-browser/full accessibility, other-person testing, teacher checkpoints and hosted checks remain open.
