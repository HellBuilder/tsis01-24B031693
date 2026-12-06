"use strict";
(() => {
  const button = document.querySelector('[data-testid="roll-d20"]');
  const face = document.querySelector('[data-dice-face]');
  const status = document.querySelector('[data-dice-result]');
  const die = document.querySelector('.die');
  if (!button || !face || !status) return;
  let value = null;
  let count = 0;
  let animation;
  function updateResult() {
    const dictionary = window.portfolioContent || {};
    const copy = dictionary[document.documentElement.lang] || dictionary.en || {};
    const ready = copy.diceReady || "Ready to roll.";
    const format = copy.diceResult || "Roll {count}: {value} out of 20.";
    status.textContent = value === null ? ready : format.replace("{count}", String(count)).replace("{value}", String(value));
  }
  button.addEventListener('click', () => {
    value = Math.floor(Math.random() * 20) + 1;
    count++;
    face.textContent = String(value);
    updateResult();
    // Native button activation supplies click, Enter and Space without duplicate handlers.
    if (animation) animation.cancel();
    if (die && typeof die.animate === "function" && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animation = die.animate([{transform:'rotate(0deg) scale(1)'},{transform:'rotate(-8deg) scale(.94)'},{transform:'rotate(8deg) scale(1.03)'},{transform:'rotate(0deg) scale(1)'}], {duration:380,easing:'ease-out'});
    }
  });
  // app.js registers its language handlers first, so html lang is current here.
  document.querySelectorAll('[data-language]').forEach(control => control.addEventListener('click', updateResult));
  button.disabled = false;
  updateResult();
})();
