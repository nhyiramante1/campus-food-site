// Light/dark theme: applies the saved (or system) theme before first paint,
// then wires up the header toggle once the page has loaded.
(function () {
  "use strict";

  const STORAGE_KEY = "knights-deserve-better-theme";
  const root = document.documentElement;

  // Storage can throw in private windows or with site data blocked.
  function readSavedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // The choice still applies for this visit; it just won't be remembered.
    }
  }

  function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;

    const toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  applyTheme(readSavedTheme() ?? getSystemTheme());

  document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.querySelector(".theme-toggle");

    applyTheme(root.dataset.theme);

    toggle.addEventListener("click", function () {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      saveTheme(nextTheme);
    });
  });
})();
