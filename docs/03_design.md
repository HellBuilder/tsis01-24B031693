# Design

Submission version, 6 December 2026. Teacher design approval did not occur.

## Structure and architecture
One page contains eight sections with visible wrapping navigation. Editable sitemap, desktop/mobile wireframes, language sequence and component diagrams are in diagrams/. index.html provides semantic sections and an English fallback; styles.css controls appearance; content.js centralizes KK/RU/EN strings; app.js updates page content and metadata; dice.js handles the d20. InfinityFree serves these five static files over HTTPS.

## Language and interaction
Language buttons update html lang, title, description, visible text and aria-pressed without losing the section. No preference is stored. The SVG die is a native button: click, Enter or Space rolls 1-20. Its polite live result includes a roll count so repeated values still produce changed text. Changing language preserves the number and translates the result. Motion is skipped for prefers-reduced-motion. Without JavaScript, English and navigation remain readable while interactive controls stay disabled.

## Decisions and trade-offs
- Plain static files avoid build/dependency/backend setup, but content and translations require manual edits.
- One page and visible navigation reduce interaction complexity, but eight links wrap on mobile.
- The original SVG die reflects the supplied DnD interest and now provides a small interactive feature. Math.random is suitable for this informal demonstrator; it is not a cryptographic random service.
- No storage/forms/accounts/analytics minimizes data handling. The hosting provider and linked GitHub service may process requests independently.

## Assets and verification
No third-party runtime code, external fonts or downloaded artwork is used. Sources and owners are recorded in LICENSES.md. Source checks, local Edge screenshots, d20 checks and bounded hosted smoke are retained in evidence/. These records do not constitute teacher or independent human approval.
