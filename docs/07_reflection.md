# Reflection draft

PROVISIONAL: 465 words below. Written as a first-person draft from recorded project facts. The student must review, edit and approve it; it does not claim unreported learning, manual testing or a launch.

My project is a small personal website for TSIS #01. Its current version introduces me as Zhengis Bakhtybay, a third-year Information Systems student at KBTU. It also includes the personal detail I supplied about playing and hosting DnD campaigns for the last two to three years. I have not supplied the rest of the personal content yet, so the site uses short notices instead of inventing subjects, projects, future plans or contact details.

The design uses one page with eight sections. This keeps navigation simple and lets the same content structure work in Kazakh, Russian and English. The dark colours and geometric die connect the appearance to my stated interest in DnD. They do not imply any professional qualification or project achievement. No photograph, downloaded artwork or external font was needed for the current version.

The implementation uses plain HTML, CSS and JavaScript. There is no framework, installation step, account system or database. The English text is included directly in the HTML so the page can still be read when JavaScript is unavailable. Translation text is stored separately, while a small script changes the visible copy, page title, description and language attribute. This separation should make later content updates easier to review across the three languages.

AI assistance has been used to prepare the requirements, design sources, code and local checks. The repository records actual delegated implementation and review exchanges. The remaining exchange templates are not completed evidence. AGENTS.md states the project boundaries, including truthful personal content and honest test records. I still need to review the wording and be able to explain the code and decisions before submitting the assignment.

The latest automated work includes fifteen source and minimal DOM-fixture checks. These cover language-switching logic, section targets, translation keys, local assets, privacy-related APIs and the initial file-size budget. The review found that missing translation data could leave language buttons enabled even though switching was broken. The updated script preserves the English fallback in that situation. Two regression checks fail against the earlier committed code and pass against the corrected version.

These results have limits. They do not show how the page actually renders on a phone, whether keyboard interaction feels clear, or whether another person can complete the planned tasks. Browser review was blocked in the available tool, and the site has not been published. No teacher checkpoint or external tester result has been recorded. I therefore cannot describe the project as launched or fully accepted.

My next steps are to confirm the missing content and translations, review the site in a real browser, arrange the required manual test and complete the teacher checkpoints. After that, deployment and the final submission package can be checked against the same requirements. For now, this is a working local prototype with documented limitations, not a finished submission.
