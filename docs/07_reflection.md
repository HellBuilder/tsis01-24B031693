# Reflection

Based on recorded project events and supplied facts. Final student approval is not recorded.

My TSIS website introduces me as Zhengis Bakhtybay, a third-year Information Systems student at KBTU and former NIS Pavlodar student. Lost & Found taught me teamwork, while Volcano Escape teaches consistency across a semester. My almost-two-year DnD campaign gives me creativity and relaxation. I am exploring cybersecurity or big data careers and looking for opportunities. My GitHub profile provides a public professional link. These details appear in Kazakh, Russian and English.

The design uses one page with eight sections. This keeps navigation simple and gives each language the same structure. The dark colours and geometric die connect the appearance to my interest in DnD. The die now works as a small interactive feature: visitors can click it or use Enter or Space to roll a number from one to twenty. The result stays the same when the language changes, while its message changes language. Reduced-motion preferences are respected.

The implementation uses plain HTML, CSS and JavaScript. It has no framework, account system or database. English content is included directly in the HTML so the page remains readable when JavaScript is unavailable. Translation text is separate from presentation, and the language script updates visible text, metadata and the page language. The dice script handles its own result without storing visitor data. This structure makes the five files straightforward to upload to InfinityFree.

AI assistance helped prepare requirements, design sources, code and checks. AGENTS.md kept the task focused on truthful content and honest evidence. The repository preserves the exact initial delegated prompt, the first usable output, and two complete implementation and review exchanges. Four required AI stage records remain incomplete. I cannot present empty templates as exchanges that happened, and no suitable shareable Codex project URL is available.

Testing found that missing translation data could leave controls enabled even when switching was broken. The fix preserves the English fallback and keeps unavailable controls disabled. Source checks and local Edge tests now cover language switching, navigation, mobile widths and failure handling. Deterministic dice tests check boundary results and keyboard activation. Earlier content failures remain in the test history, followed by successful checks after I supplied the missing facts.

The site has been uploaded to InfinityFree and opens over HTTPS. A bounded hosted check verified language controls at desktop and mobile widths, dice interaction, contact navigation and an empty error log. This does not prove complete accessibility or that every external link works. No teacher checkpoints took place, and I chose to skip classmate testing before submission. Those are incomplete requirements, not successful tests.

My next improvement is to obtain independent feedback, review translations and accessibility more thoroughly, and close the missing evidence. The release demonstrates a working deployed site, while the report makes its remaining limitations visible.
