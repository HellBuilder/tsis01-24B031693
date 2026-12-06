# Testing, security and quality

Submission version, 6 December 2026. tests.csv records 49 executed cases: 45 PASS within stated scope and four historical content FAIL followed by successful rechecks. All nine AC IDs appear. Coverage alone does not establish full acceptance.

## Executed checks
- 15 source/DOM-fixture cases: metadata, translations, assets, privacy-related APIs, fallback, contrast and file-size budget. Current source: 50 keys per language and 30,479 bytes across five initial files.
- Local Edge: KK/RU/EN at 375/1280 px, content/dictionary parity, navigation, keyboard skip link, no overflow and JavaScript-off fallback. Evidence: browser-content-20261206/.
- D20: deterministic boundary/middle samples, click/Enter/Space, repeated-value announcements, preserved localized results, reduced motion, mobile layout and JS-off disabled state. Evidence: d20-feature.md and d20-20261206/.
- Hosted: HTTPS, KK/RU/EN metadata at desktop/mobile widths, d20 click/Enter, contact navigation and error log. Exact scope: hosted-smoke-20261206.md.

## Traceability
| AC | Evidence | Remaining limitation |
| --- | --- | --- |
| AC-01 | T-01..03, T-30..35, T-49..55, T-60 | Student linguistic approval not recorded |
| AC-02 | T-18, T-36..37, T-52/T-56, T-62 | All local anchors checked; hosted check only Contact |
| AC-03 | T-39, T-44 | Student final wording review |
| AC-04 | T-40 FAIL then T-45 PASS | School/selected courses supplied; translation approval absent |
| AC-05 | T-41 FAIL then T-46 PASS | Supplied course examples; no project links inferred |
| AC-06 | T-42 FAIL then T-47 PASS | Future aim, not employment claim |
| AC-07 | T-43 FAIL then T-48 PASS | Approved href present; destination reachability untested |
| AC-08 | T-21 | Source privacy controls checked; host has separate practices |
| AC-09 | T-58..59, T-61 | No screen-reader user test; normal-motion animation not separately asserted |

## Security and dependable behavior
No forms, input processing or authentication exists, so those feature-specific tests are not applicable. No browser storage or analytics is added. External contact uses an HTTPS link. English content survives unavailable JavaScript; translation failures preserve the fallback. Backups and source control preserve working versions. Sensitive-content review occurs before release.

## Explicitly incomplete testing
The student skipped the required classmate/other-person test. Comprehensive accessibility, external-link reachability and formal second-browser comparison are not recorded. Hosted smoke is bounded and has no saved hosted screenshot. All five teacher checkpoints remain pending. Tests report only actual observations; missing checks are not PASS results.
