/* =========================================================
   i18n Loader (de/tr/en)
   - Lädt JSON aus /assets/i18n/
   - Ersetzt alle Elemente mit [data-i18n="key"]
   ========================================================= */

const I18N = (() => {
  let dict = {};
  let currentLang = "de";

  async function load(lang) {
    currentLang = lang;
    const res = await fetch(`./assets/i18n/${lang}.json`);
    dict = await res.json();
    apply();
  }

  function t(key) {
    return dict[key] ?? key;
  }

  function apply(root = document) {
    root.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.documentElement.lang = currentLang;
  }

  return { load, t, apply };
})();