# Design

Local prototype, 2026-12-04. Teacher design approval is pending.

## Sitemap and wireframes
See diagrams/sitemap.mmd and diagrams/wireframes.md. One page contains all eight sections. Navigation wraps on narrow screens; no hidden mobile menu is needed.

## UML diagrams
Editable sequence and component sources: diagrams/language-sequence.mmd and diagrams/components.mmd.

## Architecture and page structure
src/index.html contains semantic sections and a readable English fallback. styles.css owns layout and appearance. content.js holds KK/RU/EN copy. app.js changes text, accessible labels, title, description and html lang when a language button is clicked. No framework, network fetch, build, backend or storage is required.

## Navigation
Eight ordinary anchor links target the required section IDs. A skip link goes to main content. Controls remain keyboard accessible. Visible wrapping navigation avoids a separate mobile-menu interaction.

## Language switching
English is the provisional default. Buttons retain native language labels, update aria-pressed, and keep the current hash and focus. No preference is stored. If JavaScript is disabled, the English content and navigation remain readable and language buttons stay disabled.

## Storage
None. No forms, cookies, localStorage or analytics. The eventual host may log requests independently.

## Design decisions and trade-offs
- Plain static files keep hosting and local review simple; future content edits require editing the translation dictionary.
- One page and visible navigation reduce clicks; the eight links wrap into several rows on mobile.
- A dark slate palette, warm gold accents and an original geometric die reference the confirmed DnD interest without inventing project achievements. No personal photo or downloaded assets are needed.
- Missing subjects, projects, plans and contact details use honest short notices. These sections are functional layout previews, not completed content requirements.

## Reused components
No third-party code, images, fonts or packages. The decorative die is inline SVG created for this page. System fonts avoid external requests.

## Report evidence
AGENTS.md supplied project constraints, content boundaries and checking guidance. Include its real role in the final report; no teacher approval or completed report is claimed.
