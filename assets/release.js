/* Reads release information from GitHub (public API, cached for one hour). */
(function () {
  var S = window.SITE, KEY = "releases_v1";
  function load(cb) {
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    if (cached && Date.now() - cached.t < 3600000) { cb(cached.d); return; }
    fetch("https://api.github.com/repos/" + S.repo + "/releases?per_page=20", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} cb(d); })
      .catch(function () { cb(cached ? cached.d : null); });
  }
  function size(b) { return b >= 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.round(b / 1024) + " KB"; }
  function date(iso, l) { try { return new Date(iso).toLocaleDateString(l === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return ""; } }
  function latest(list) { return (list || []).filter(function (r) { return !r.draft && !r.prerelease; })[0]; }
  function apk(rel) { return ((rel && rel.assets) || []).filter(function (a) { return /\.apk$/i.test(a.name); })[0]; }
  window.SiteRelease = { load: load, size: size, date: date, latest: latest, apk: apk };
})();
