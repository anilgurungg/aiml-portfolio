(function () {
  "use strict";

  var storageKey = "portfolio-theme";
  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle");
  var label = toggle ? toggle.querySelector(".theme-toggle-text") : null;
  var mediaQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function currentTheme() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }

  function updateToggle(theme) {
    if (!toggle) return;
    var isDark = theme === "dark";
    var nextTheme = isDark ? "light" : "dark";
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", "Switch to " + nextTheme + " mode");
    toggle.setAttribute("title", "Switch to " + nextTheme + " mode");
    if (label) label.textContent = isDark ? "Light" : "Dark";
  }

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    updateToggle(theme);
    if (persist) {
      try {
        localStorage.setItem(storageKey, theme);
      } catch (error) {
        // The selected theme still works for the current page when storage is unavailable.
      }
    }
  }

  updateToggle(currentTheme());

  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }


  var artifactMenus = Array.prototype.slice.call(document.querySelectorAll("details.artifact-menu"));

  if (artifactMenus.length) {
    document.addEventListener("click", function (event) {
      artifactMenus.forEach(function (menu) {
        if (menu.open && !menu.contains(event.target)) {
          menu.open = false;
        }
      });
    });
  }

  if (mediaQuery) {
    var followSystemTheme = function (event) {
      try {
        if (!localStorage.getItem(storageKey)) {
          applyTheme(event.matches ? "dark" : "light", false);
        }
      } catch (error) {
        applyTheme(event.matches ? "dark" : "light", false);
      }
    };

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", followSystemTheme);
    } else if (typeof mediaQuery.addListener === "function") {
      mediaQuery.addListener(followSystemTheme);
    }
  }
}());
