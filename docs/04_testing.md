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
| T-06 | AC-04 | content | Inspect education and subjects | Education and approved subject descriptions are complete; currently subjects pending |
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
11 narrow source/DOM-fixture checks passed on 2026-12-04; see evidence/local-checks.md and tests.csv. Planned T-01..03 also have fixture results, but their real-browser steps remain pending. The browser tool rejected local file URLs; no visual layout, actual browser language switch, second-browser or external-user test is claimed. All browser/manual/hosted plan cases remain open.
