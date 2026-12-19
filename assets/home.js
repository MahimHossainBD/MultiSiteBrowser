(function () {
  var S = window.SITE, I = window.SiteUI;
  var $ = function (s) { return document.querySelector(s); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var T = {
    en: { ph: "Search or type a website address", search: "Search", open: "Open website", edit: "Edit shortcuts", done: "Done editing",
      add: "Add shortcut", edit_sc: "Edit shortcut", recent: "Recent searches", clear: "Clear", e_url: "Enter a valid website link",
      g_morning: "Good morning", g_afternoon: "Good afternoon", g_evening: "Good evening", g_night: "Good night", name: "Name", url: "Website link", cancel: "Cancel", save: "Save", offline: "You are offline" },
    bn: { ph: "সার্চ করুন বা ওয়েবসাইটের ঠিকানা লিখুন", search: "সার্চ", open: "ওয়েবসাইট খুলুন", edit: "শর্টকাট এডিট", done: "এডিট শেষ",
      add: "শর্টকাট যোগ", edit_sc: "শর্টকাট এডিট", recent: "সাম্প্রতিক সার্চ", clear: "মুছুন", e_url: "সঠিক ওয়েবসাইট লিংক দিন",
      g_morning: "সুপ্রভাত", g_afternoon: "শুভ অপরাহ্ন", g_evening: "শুভ সন্ধ্যা", g_night: "শুভ রাত্রি", name: "নাম", url: "ওয়েবসাইট লিংক", cancel: "বাতিল", save: "সেভ", offline: "আপনি অফলাইনে আছেন" }
  };
  function lang() { return document.documentElement.getAttribute("data-lang") === "bn" ? "bn" : "en"; }
  function t(k) { return T[lang()][k]; }

  var ENGINES = [
    { id: "google", n: "Google", u: "https://www.google.com/search?q=" },
    { id: "bing", n: "Bing", u: "https://www.bing.com/search?q=" },
    { id: "duckduckgo", n: "DuckDuckGo", u: "https://duckduckgo.com/?q=" },
    { id: "yahoo", n: "Yahoo", u: "https://search.yahoo.com/search?p=" }
  ];
  var COLORS = ["#0b5cff", "#f6b400", "#e8332a", "#12a150", "#0891b2", "#ea580c", "#0284c7", "#ca8a04"];
  var engine = store.get("engine", "google");
  var shortcuts = store.get("shortcuts", S.shortcuts);
  var editing = false, editIdx = -1;

  function tick() {
    var d = new Date(), h = d.getHours(), l = lang();
    var g = h < 5 ? "g_night" : h < 12 ? "g_morning" : h < 17 ? "g_afternoon" : h < 21 ? "g_evening" : "g_night";
    var loc = l === "bn" ? "bn-BD" : "en-US";
    $("#greet").textContent = t(g);
    $("#time").textContent = d.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" });
    $("#date").textContent = d.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long" });
  }
  setInterval(tick, 15000);

  function texts() {
    $("#q").placeholder = t("ph");
    $("#goBtn").textContent = t("search"); $("#openBtn").textContent = t("open");
    $("#editBtn").textContent = editing ? t("done") : t("edit");
    $("#mNameL").textContent = t("name"); $("#mUrlL").textContent = t("url");
    $("#mCancel").textContent = t("cancel"); $("#mSave").textContent = t("save"); $("#offline").textContent = t("offline");
    tick(); renderTiles(); renderRecent();
  }

  function isUrl(s) { return !/\s/.test(s) && /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(:\d+)?(\/.*)?$/i.test(s); }
  function toUrl(s) { return /^https?:\/\//i.test(s) ? s : "https://" + s; }
  function pushRecent(q) { var r = store.get("recent", []).filter(function (x) { return x !== q; }); r.unshift(q); store.set("recent", r.slice(0, 8)); }
  function go() {
    var q = $("#q").value.trim(); if (!q) return;
    if (isUrl(q)) { location.href = toUrl(q); return; }
    pushRecent(q);
    var e = ENGINES.filter(function (x) { return x.id === engine; })[0] || ENGINES[0];
    location.href = e.u + encodeURIComponent(q);
  }
  $("#goBtn").onclick = go;
  $("#openBtn").onclick = function () { var q = $("#q").value.trim(); if (q && isUrl(q)) location.href = toUrl(q); else go(); };
  $("#q").addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
  $("#q").addEventListener("input", function () { $("#clearQ").style.display = this.value ? "block" : "none"; renderRecent(); });
  $("#q").addEventListener("focus", renderRecent);
  $("#clearQ").onclick = function () { $("#q").value = ""; this.style.display = "none"; $("#q").focus(); renderRecent(); };
  document.addEventListener("click", function (e) { if (!e.target.closest(".search")) $("#recent").style.display = "none"; });

  function renderRecent() {
    var box = $("#recent"), r = store.get("recent", []);
    if (!r.length || $("#q").value || document.activeElement !== $("#q")) { box.style.display = "none"; return; }
    box.innerHTML = "";
    var h = document.createElement("div"); h.className = "rh";
    var s = document.createElement("span"); s.textContent = t("recent");
    var b = document.createElement("button"); b.textContent = t("clear");
    b.onclick = function () { store.set("recent", []); box.style.display = "none"; };
    h.appendChild(s); h.appendChild(b); box.appendChild(h);
    r.forEach(function (q) { var a = document.createElement("a"); a.textContent = q; a.onclick = function () { $("#q").value = q; go(); }; box.appendChild(a); });
    box.style.display = "block";
  }
  function renderEngines() {
    var box = $("#engines"); box.innerHTML = "";
    ENGINES.forEach(function (e) {
      var b = document.createElement("button"); b.textContent = e.n; if (e.id === engine) b.className = "on";
      b.onclick = function () { engine = e.id; store.set("engine", e.id); renderEngines(); };
      box.appendChild(b);
    });
  }

  function hostOf(u) { try { return new URL(u).hostname; } catch (e) { return ""; } }
  function normUrl(s) { s = (s || "").trim(); if (!s || /\s/.test(s)) return null; if (!/^https?:\/\//i.test(s)) s = "https://" + s; var h = hostOf(s); return h && h.indexOf(".") > 0 ? s : null; }
  function renderTiles() {
    var box = $("#tiles"); box.innerHTML = ""; document.getElementById("tilesWrap").className = "tiles-wrap" + (editing ? " editing" : "");
    shortcuts.forEach(function (s, i) {
      var tile = document.createElement("div"); tile.className = "tile";
      var a = document.createElement("a"); a.href = s.u; a.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:7px";
      var av = document.createElement("div"); av.className = "av"; av.style.background = COLORS[i % COLORS.length]; av.textContent = (s.n || "?").charAt(0).toUpperCase();
      var nm = document.createElement("span"); nm.className = "nm"; nm.textContent = s.n;
      a.appendChild(av); a.appendChild(nm); a.onclick = function (e) { if (editing) e.preventDefault(); };
      var ctl = document.createElement("div"); ctl.className = "ctl";
      var eb = document.createElement("button"); eb.textContent = "✎"; eb.onclick = function () { openModal(i); };
      var db = document.createElement("button"); db.textContent = "×"; db.onclick = function () { shortcuts.splice(i, 1); store.set("shortcuts", shortcuts); renderTiles(); };
      ctl.appendChild(eb); ctl.appendChild(db); tile.appendChild(a); tile.appendChild(ctl); box.appendChild(tile);
    });
    var add = document.createElement("div"); add.className = "tile add"; add.style.cursor = "pointer";
    add.innerHTML = '<div class="av">+</div><span class="nm"></span>'; add.querySelector(".nm").textContent = t("add");
    add.onclick = function () { openModal(-1); }; box.appendChild(add);
  }
  $("#editBtn").onclick = function () { editing = !editing; $("#editBtn").textContent = editing ? t("done") : t("edit"); renderTiles(); };
  function openModal(i) {
    editIdx = i; $("#mErr").textContent = ""; $("#mTitle").textContent = i < 0 ? t("add") : t("edit_sc");
    $("#mName").value = i < 0 ? "" : shortcuts[i].n; $("#mUrl").value = i < 0 ? "" : shortcuts[i].u; $("#modal").className = "modal show";
  }
  function closeModal() { $("#modal").className = "modal"; }
  $("#mCancel").onclick = closeModal;
  $("#mSave").onclick = function () {
    var n = $("#mName").value.trim(), u = normUrl($("#mUrl").value);
    if (!u) { $("#mErr").textContent = t("e_url"); return; }
    if (!n) n = hostOf(u).replace(/^www\./, "");
    if (editIdx < 0) shortcuts.push({ n: n, u: u }); else shortcuts[editIdx] = { n: n, u: u };
    store.set("shortcuts", shortcuts); closeModal(); renderTiles();
  };
  function net() { $("#offline").style.display = navigator.onLine ? "none" : "block"; }
  window.addEventListener("online", net); window.addEventListener("offline", net); net();

  document.addEventListener("langchange", texts);
  renderEngines(); texts();
})();
