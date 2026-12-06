"use strict";
// Local metadata readiness only; never substitutes for browser or human acceptance.
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const groups = ["Tue, 13 - 16", "Tue, 16 - 19", "Thu, 14 - 17"];
function validate(data) {
  const errors = [];
  const keys = ["student_id", "full_name", "group", "site_url", "repo_url", "release_tag", "vibe_platform", "vibe_project_url", "languages", "has_auth", "known_limitations"];
  if (!data || typeof data !== "object" || Array.isArray(data)) return ["submission.json must contain an object"];
  if (Object.keys(data).sort().join() !== [...keys].sort().join()) errors.push("Keep exactly the course JSON keys");
  for (const key of ["student_id", "full_name", "vibe_platform"]) if (typeof data[key] !== "string" || !data[key].trim()) errors.push(`${key} is required`);
  if (!groups.includes(data.group)) errors.push(`group must be exactly one of: ${groups.join(" / ")}`);
  for (const key of ["site_url", "repo_url", "vibe_project_url"]) {
    try {
      const url = new URL(data[key]);
      if (url.protocol !== "https:" || !url.hostname || url.username || url.password) throw new Error();
      if (key === "repo_url") {
        const parts = url.pathname.split("/").filter(Boolean);
        if (url.hostname !== "github.com" || parts.length !== 2 || parts[1] !== `tsis01-${data.student_id}` || url.search || url.hash) throw new Error();
      }
    } catch { errors.push(`${key} must be a complete HTTPS URL${key === "repo_url" ? " to github.com/<owner>/tsis01-<StudentID>" : ""}`); }
  }
  if (data.release_tag !== "v1.0") errors.push("release_tag must be v1.0");
  if (!Array.isArray(data.languages) || [...data.languages].sort().join() !== "en,kk,ru") errors.push("languages must contain kk, ru and en exactly once");
  if (typeof data.has_auth !== "boolean") errors.push("has_auth must be boolean");
  if (!Array.isArray(data.known_limitations) || !data.known_limitations.every(x => typeof x === "string")) errors.push("known_limitations must be an array of strings");
  return errors;
}
if (require.main === module) {
  let errors;
  try { errors = validate(JSON.parse(fs.readFileSync(path.join(root, "submission.json"), "utf8"))); }
  catch (e) { errors = [`Cannot read submission.json: ${e.message}`]; }
  for (const name of ["01_Report.pdf", "02_Source.txt", "03_AI_Evidence.pdf", "04_Demo.txt", "05_presentation.pptx"]) {
    if (!fs.existsSync(path.join(root, "submission", name))) errors.push(`Missing submission/${name}`);
  }
  for (const error of errors) console.log(`FAIL: ${error}`);
  console.log(errors.length ? `${errors.length} metadata/file readiness issue(s); no files changed.` : "PASS: metadata/file checks only; browser, public URLs, artifact contents and human acceptance still require verification.");
  process.exitCode = errors.length ? 1 : 0;
}
module.exports = { validate };
