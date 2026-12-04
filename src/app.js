"use strict";
(() => {
  const content = window.portfolioContent;
  const buttons = Array.from(document.querySelectorAll("[data-language]"));
  function setLanguage(language) {
    if (!Object.prototype.hasOwnProperty.call(content, language)) return;
    const copy = content[language];
    document.documentElement.lang = language;
    document.title = copy.title;
    document.querySelector('meta[name="description"]').content = copy.description;
    document.querySelectorAll("[data-copy]").forEach(node => {
      node.textContent = copy[node.dataset.copy];
    });
    document.querySelectorAll("[data-label]").forEach(node => {
      node.setAttribute("aria-label", copy[node.dataset.label]);
    });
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
