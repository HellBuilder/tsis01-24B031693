# TSIS #01 personal website

## Status
Local prototype and design sources prepared on 2026-12-04. Required personal content and teacher checkpoints remain pending. No deployment or final submission is claimed.

## Student
- Submission full name: pending confirmation of the required official spelling.
- Student ID and group: pending confirmation for submission; do not automatically display them on the website.
- Public display name: Zhengis Bakhtybay.
- Education: KBTU, Information Systems, third-year bachelor's student.
- Supplied self-description: "Just a chill guy who plays and hosts DnD campaigns for the last 2–3 years."
- Use DnD as an interest/activity; do not infer professional skills, achievements or projects.

## Links
- Website: not deployed.
- Public repository URL: pending confirmation; the submission guide requires a GitHub repository named `tsis01-<StudentID>`.
- AI platform/project URL: pending confirmation. This work uses Codex; the course's shareable project URL requirement must be resolved before submission.
- The local folder remains `SoftEngEndterm2026` as requested.

## Scope
An original single-page portfolio using HTML, CSS and JavaScript with KK/RU/EN language switching. Required sections: introduction, education, subjects, activities, projects, plans, contact and privacy. No login, database, form processing, tracking or paid services are planned. Personal content is provisional until approved.

## How to run
Open `src/index.html` directly in a browser. Language switching works locally without a server. No dependency install or build is planned. Deployment copies only the contents of `src/` into InfinityFree `htdocs` and requires HTTPS.

## Commands and conventions
- Review local changes with `git status --short` and `git diff --check`.
- Keep template filenames, CSV column names and stable requirement IDs unchanged.
- Save text as UTF-8 and keep KK/RU/EN content complete and consistent.
- Use meaningful commits after each verified milestone, rather than one final upload.
- Preserve exact real AI prompts/responses as work happens. Empty evidence templates are not evidence.

## Acceptance criteria
See `docs/requirements.csv` and `docs/01_requirements.md`. The site must provide all eight required sections and browser-check markers, complete translations, keyboard access, mobile layout without horizontal scrolling at 375 px, and working HTTPS assets/links. Every acceptance criterion must map to a real test. The final submission needs at least 12 executed tests and another person's manual testing.

## Repository map
- `src/`: deployable website files; local prototype with HTML, CSS and JS.
- `docs/01_requirements.md`: scope, risks, two-iteration backlog and definition of done.
- `docs/requirements.csv`: stable FR, NFR, US and AC records.
- `docs/02_content_privacy.md`: content questions, publication boundaries and consent.
- `docs/03_design.md` through `08_checkpoints.md`: working design/evidence sources; pending stages stay pending.
- `docs/tests.csv`: executed checks only; planned cases are in `docs/04_testing.md`.
- `docs/diagrams/`, `docs/evidence/`: editable designs and genuine evidence.
- `ai/`: two documented delegated exchanges (implementation and review); four stage templates remain incomplete.
- `submission/`: final report, source link, AI evidence, demo link and presentation.
- `LICENSES.md`: record every reused asset/component before publication.
- `submission.json`: course schema; personal details and URLs remain unfilled.

## Submission cautions
The deadline is 2026-12-06 at 23:59 UTC+5. Submit all five required files, the completed JSON and the full 40-character commit SHA of tag `v1.0` through the course form. The public repository must remain available through the end of the course.

At the owner's request, only `.gitignore` stays local through `.git/info/exclude`. `AGENTS.md` is included in the repository and its actual role will be described in the final report. Local ignore rules do not protect other clones; review every commit for sensitive material.

This repository is intended to be public. Never commit passwords, tokens, test logins or private data. Every hosting platform and public project URL must work over HTTPS.

## Local checks and line endings
Run `node tools/check-site.cjs` if Node is available. `.gitattributes` keeps text files LF and treats media/PDF/PPTX as binary. This prevents routine Windows LF-to-CRLF warnings without changing global Git settings. No automatic commit or index normalization was performed.

## Remaining content
Subjects, project details, future plans and a public contact URL are pending. Their short notices are honest prototype content, not completed requirements. Translation wording needs review. No additional personal details are requested now.

## Review status (2026-12-04)
15 source/DOM-fixture checks pass. Missing/incomplete translation data now preserves the English fallback; two regression tests were verified against the earlier commit. Browser, human and hosted checks are still pending. See docs/05_ai_review.md for decisions and docs/report-source.md for a provisional report source. docs/07_reflection.md is a first-person draft requiring student approval. Do not publish or submit the current placeholders.
## Draft artifacts (2026-12-04)
The submission folder now contains an 8-page report, a 4-page AI evidence document and a 6-slide presentation. They are visibly marked drafts and preserve the incomplete evidence and content status. All pages/slides were rendered and inspected. Two recorded AI exchanges are preserved; four stages, browser/manual/hosted checks, teacher approvals and final release/submission remain pending. The first-person reflection requires student review. See submission/README.md.
