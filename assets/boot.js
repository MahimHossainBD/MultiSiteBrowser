/* runs first: theme, language, in-app detection (prevents a flash) */
(function () {
  var d = document.documentElement;
  function get(k, f) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch (e) { return f; } }
  var dark = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  d.setAttribute("data-theme", get("theme", dark ? "dark" : "light"));
  var lang = get("lang", (navigator.language || "en").toLowerCase().indexOf("bn") === 0 ? "bn" : "en");
  d.setAttribute("data-lang", lang); d.lang = lang;
  if (/\bwv\b/.test(navigator.userAgent)) d.className += " in-app";
})();
