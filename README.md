# TSIS #01 personal website

Submission version, 6 December 2026. Live HTTPS site: https://24b031693.freedev.app/. Public repository: https://github.com/HellBuilder/tsis01-24B031693. Release: v1.0.

## Student and scope
Bakhtybay Zhengis / Бахтыбай Жеңіс, ID24B031693, group exactly Tue, 16 - 19. Public English display: Zhengis Bakhtybay. KBTU Information Systems, third year; NIS Pavlodar; Lost & Found and Volcano Escape course projects; DnD activity; cybersecurity/Big Data career aims. Approved contact: https://github.com/HellBuilder. ID/group are submission metadata, not website content.

Five static files implement eight sections, KK/RU/EN switching, English fallback and an accessible rollable d20. No dependencies, server build, login, forms, storage or analytics. Open src/index.html locally or the public URL. Deploy only src/ contents to InfinityFree htdocs.

## Checks and conventions
- node tools/check-site.cjs: 15 source/fixture checks.
- node tools/check-d20.cjs: finite local Edge feature tests; requires already available Playwright, with PLAYWRIGHT_MODULE if needed. No install is required by this project.
- node tools/check-browser.cjs: local desktop/mobile smoke. Browser scripts block HTTP(S), save evidence and close afterward.
- node tools/check-submission.cjs: schema/file readiness; it reports the genuinely missing vibe_project_url.
- git diff --check and git status --short before committing.

Use UTF-8, exact course filenames/CSV headers and stable IDs. Keep translations separate. Preserve supplied facts, backups and existing changes. No credentials or private personal documents belong in the repository. AGENTS.md records actual project guidance; .gitignore remains locally excluded as previously requested.

## Evidence and limitations
docs/tests.csv has49 executed cases:45PASS and4 historical content FAIL followed by successful rechecks. Latest source checks pass; five assets total30,479bytes. Local Edge and hosted smoke are documented in docs/evidence/; neither is comprehensive acceptance.

All five teacher checkpoints did not occur and remain pending. The student skipped the required classmate/other-person test. Only2 of6 AI stage exchanges are complete; no shareable Codex project URL is available. Translation/reflection approval and comprehensive accessibility/second-browser comparison are not recorded. Hosted smoke has no saved hosted screenshot. These are disclosed unmet requirements.

## Submission
All five required files are in submission/. Root submission.json is committed before v1.0, not attached to the form. The student submits identity, exact group, site/repository URLs, the full40-character tag commit SHA, platform Codex and no login credentials. Deadline:6 December2026,23:59UTC+5. See docs/completion-checklist.md for student actions and known gaps. Keep the repository public through the end of the course.
