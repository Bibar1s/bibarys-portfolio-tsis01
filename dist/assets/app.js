/* Local text is trusted; insert it as textContent, never as HTML. */
(() => {
  'use strict';
  const locales = window.PORTFOLIO_LOCALES;
  const storageKey = 'portfolio-language';
  const buttons = [...document.querySelectorAll('[data-lang]')];
  if (!locales || !locales.en) return; // Keep the static English document usable.
  document.querySelector('.language-picker').hidden = false;
  const valid = language => Object.prototype.hasOwnProperty.call(locales, language);
  function setLanguage(language, announce = false) {
    if (!valid(language)) language = 'en';
    const copy = locales[language];
    document.documentElement.lang = language;
    document.title = copy.title;
    document.querySelector('meta[name="description"]').content = copy.description;
    document.querySelectorAll('[data-i18n]').forEach(element => {
      element.textContent = copy[element.dataset.i18n] ?? locales.en[element.dataset.i18n];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(element => {
      element.setAttribute('aria-label', copy[element.dataset.i18nAria]);
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === language)));
    try { localStorage.setItem(storageKey, language); } catch { /* Storage is optional. */ }
    if (announce) document.getElementById('language-status').textContent = copy.changed;
  }
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch { /* Use English. */ }
  setLanguage(valid(saved) ? saved : 'en');
  buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang, true)));
})();
