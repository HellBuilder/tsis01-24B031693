# Local review checks

2026-12-04. Base commit: 3e07f569905c76be0386d8b7b1b694e851bb3e4d. Command: `node tools/check-site.cjs`. Exit code: 0. All 15 current source/DOM-fixture checks passed. See tests.csv for exact case results.

- T-01..03: KK/RU/EN text, labels, title, description, html lang and selected state in a minimal fixture. Focus and hash remain unchanged in that fixture.
- T-18..21: eight section targets, dictionary parity (46 keys), local assets/metadata and privacy API inspection.
- T-22: four initial files total 24,615 bytes, under the proposed 1 MB budget.
- T-23: English fallback exists in source; buttons start disabled.
- T-24: actual CSS text palette minimum contrast is 8.53:1.
- T-25: LF files plus responsive, focus and reduced-motion rules are present.
- T-26..27: missing/incomplete translation data leaves the English fallback and disabled controls intact.
- T-28: an unsupported language cannot partly change the page.
- T-29: button attributes are derived from real HTML; static English copy matches the dictionary.

## Regression proof
The new T-26 and T-27 cases were also run against app.js read from the base commit without changing working files. Both failed as expected: missing content threw `Cannot convert undefined or null to object`; incomplete content left language controls enabled. Both pass against the updated runtime. This confirms the tests detect the fixed defect.

## Limits
These are not browser-rendered tests. The prior browser tool rejected local file URLs, and no alternate browser workaround was used. Mobile/desktop rendering, actual keyboard interaction, second-browser compatibility, a human tester, translation approval and hosted HTTPS remain pending. Fifteen narrow checks do not by themselves satisfy the course's full testing requirement.

The first usable output zip is tracked in Git. It intentionally preserves the original version, including the pre-review runtime. Current source contains the later fix. No commits or publication were performed during this review.
