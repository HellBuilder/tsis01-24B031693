"use strict";
(() => {
  const content = window.portfolioContent;
  const buttons = Array.from(document.querySelectorAll("[data-language]"));
  const textNodes = Array.from(document.querySelectorAll("[data-copy]"));
  const labelNodes = Array.from(document.querySelectorAll("[data-label]"));
  const requiredKeys = ["title", "description", ...textNodes.map(node => node.dataset.copy), ...labelNodes.map(node => node.dataset.label)];

  function isCompleteLanguage(language) {
    if (!content || !Object.prototype.hasOwnProperty.call(content, language)) return false;
    const copy = content[language];
    return copy && requiredKeys.every(key => typeof copy[key] === "string" && copy[key].trim());
  }

  // Preserve the readable English HTML if a translation file is missing or incomplete.
  if (!buttons.every(button => isCompleteLanguage(button.dataset.language))) return;

  function setLanguage(language) {
    if (!isCompleteLanguage(language)) return;
    const copy = content[language];
    document.documentElement.lang = language;
    document.title = copy.title;
    document.querySelector('meta[name="description"]').content = copy.description;
    textNodes.forEach(node => { node.textContent = copy[node.dataset.copy]; });
    labelNodes.forEach(node => { node.setAttribute("aria-label", copy[node.dataset.label]); });
    buttons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
  }
  buttons.forEach(button => {
    button.disabled = false;
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });
  setLanguage("en");
})();
