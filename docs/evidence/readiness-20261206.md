# Local readiness verification, 2026-12-06

Executed by Coding against the current local prototype. No account access, deployment, human tester or teacher approval occurred.

- `node tools/check-site.cjs`: all 15 source/DOM-fixture checks passed again; initial assets 24,615 bytes, calculated palette minimum contrast 8.53:1.
- `node tools/check-submission.cjs`: correctly exits 1 with six incomplete items: student_id, full_name, group, site_url, repo_url, vibe_project_url. All five required filenames exist; their contents remain drafts.
- Validator fixture checks passed: complete synthetic metadata accepted; malformed group, wrong repository name and HTTP site rejected. No synthetic data was written to submission.json.
- Real local browser: headless Microsoft Edge 158.0.4370.61, file URL, HTTP(S) requests blocked, no server. Initial sandbox launch failed before loading; approved retry succeeded. Browser closed at completion.
- All three languages at 1280x900 and 375x900: correct html lang/selected control, eight section markers and no horizontal overflow. All eight navigation links and keyboard skip link worked at both widths. No page runtime errors. With JavaScript disabled, English h1 remained visible and language controls disabled.
- Six full-page screenshots visually inspected together: no obvious overlap/clipping. This is a local smoke review, not comprehensive accessibility or linguistic approval. Evidence: browser-20261206/results.json and six width-language PNG files.
- Source content inspection: English intro matches supplied facts; school/subjects missing, project details unconfirmed, plans placeholder, no contact link. These missing criteria are recorded as FAIL, not hidden behind passing layout checks.

Reproduction: `tools/check-browser.cjs` uses an already available Playwright module (`PLAYWRIGHT_MODULE` may point to it) and installed Edge (`BROWSER_EXECUTABLE` can override). No package installation is required or authorized by this record. It writes screenshots/results and closes its browser. The run used the same logic from a workspace helper before copying this portable script.

Still needed: student content/translation approval; full keyboard accessibility and second-browser checks; another-person test; hosted HTTPS/mobile/desktop verification; six genuine AI stages, checkpoints and release metadata. Dated December 4 PDFs/slides remain historical drafts and must be rebuilt from final sources before submission.
