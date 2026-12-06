# Rollable d20 verification, 2026-12-06

The original SVG die is now a native button. Click, Enter or Space rolls Math.floor(Math.random() * 20) + 1. The displayed face and polite live status update immediately; a roll count ensures repeated values still produce changed announcement text. KK/RU/EN result text follows language changes without rerolling. A short native animation is skipped for prefers-reduced-motion. No dependencies, server calls, storage or network APIs were added. Without JavaScript the control stays disabled.

Checks actually run:
- node tools/check-site.cjs: 15 PASS; 50 translation keys per language, 30,479 bytes across five initial assets. Language fixtures now select language buttons specifically rather than every button.
- node tools/check-d20.cjs with bundled Playwright and installed headless Edge 158.0.4370.61: PASS at 1280x900 and 375x900. Deterministic random samples produced 1, 2, 10, 20, 20 using click/Enter/Space. Repeated-result counter, localized live status, preserved roll, accessible button name, reduced-motion no-animation, no overflow/runtime errors and JavaScript-off disabled state passed.
- Initial test assertion incorrectly inspected innerText (which includes aria-hidden SVG text). It was corrected to inspect the accessible button name; no product failure was hidden.
- git diff --check and JavaScript syntax checks passed.
- Saved six screenshots and results.json in d20-20261206/. Inspected mobile English/Kazakh and desktop English: no clipping or overlap observed.

The browser used file URLs with HTTP(S) requests blocked and was closed at completion. This does not claim an external human/screen-reader test, second-browser test or hosted verification. The normal-motion animation was implemented but not separately asserted by this reduced-motion test.