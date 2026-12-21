(function () {
  var S = window.SITE, doc = document, root = doc.documentElement;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- icons (stroke icons, 24x24) ---------- */
  var P = {
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    phone: '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    float: '<rect x="2" y="3" width="20" height="14" rx="2"/><rect x="11" y="10" width="8" height="5" rx="1"/><line x1="8" y1="21" x2="16" y2="21"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    youtube: '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
    telegram: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    whatsapp: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>'
  };
  var TIKTOK = "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z";
  function icon(n) {
    if (n === "tiktok") return '<svg class="i" viewBox="0 0 24 24" fill="currentColor"><path d="' + TIKTOK + '"/></svg>';
    return '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (P[n] || "") + '</svg>';
  }
  function t(en, bn) { return '<span class="en">' + en + '</span><span class="bn">' + bn + '</span>'; }
  window.SiteUI = { icon: icon, t: t };
  var toastEl;
  window.SiteUI.toast = function (msg) {
    if (!toastEl) { toastEl = doc.createElement("div"); toastEl.className = "toast"; doc.body.appendChild(toastEl); }
    toastEl.innerHTML = msg; toastEl.className = "toast show";
    setTimeout(function () { toastEl.className = "toast"; }, 1800);
  };
  window.SiteUI.copy = function (text, done) {
    function fallback() { var a = doc.createElement("textarea"); a.value = text; a.style.position = "fixed"; a.style.opacity = "0"; doc.body.appendChild(a); a.select(); try { doc.execCommand("copy"); } catch (e) {} doc.body.removeChild(a); done && done(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done && done(); }, fallback); else fallback();
  };

  /* ---------- social links ---------- */
  var SOC = {
    tiktok: { l: "TikTok", u: function (v) { return "https://www.tiktok.com/@" + v.replace(/^@/, ""); } },
    youtube: { l: "YouTube", u: function (v) { return "https://www.youtube.com/@" + v.replace(/^@/, ""); } },
    facebook: { l: "Facebook", u: function (v) { return "https://www.facebook.com/" + v; } },
    instagram: { l: "Instagram", u: function (v) { return "https://www.instagram.com/" + v.replace(/^@/, ""); } },
    telegram: { l: "Telegram", u: function (v) { return "https://t.me/" + v.replace(/^@/, ""); } },
    whatsapp: { l: "WhatsApp", u: function (v) { return "https://wa.me/" + v.replace(/[^0-9]/g, ""); } },
    email: { l: "Email", u: function (v) { return "mailto:" + v; } }
  };
  function socialLinks(cls) {
    var out = "";
    Object.keys(SOC).forEach(function (k) {
      var v = S.socials[k]; if (!v) return;
      var tt = k === "tiktok" ? " tt" : "";
      out += '<a class="btn' + tt + (cls || "") + '" href="' + SOC[k].u(v) + '" target="_blank" rel="noopener">' + icon(k) + SOC[k].l + '</a>';
    });
    return out;
  }
  window.SiteUI.socialLinks = socialLinks;
  window.SiteUI.hasSocial = function () { return Object.keys(SOC).some(function (k) { return S.socials[k]; }); };

  /* ---------- header / footer ---------- */
  var page = (location.pathname.split("/").pop() || "index.html");
  if (page === "") page = "index.html";
  var NAV = [
    ["index.html", "home", t("Home", "হোম")],
    ["index.html#features", "layers", t("Features", "ফিচার")],
    ["install.html", "download", t("Install", "ইনস্টল")],
    ["developer.html", "code", t("Developer", "ডেভেলপার")]
  ];
  var MORE = [
    ["whatsnew.html", "zap", t("What's new", "নতুন কী আছে")],
    ["help.html", "help", t("Help", "সাহায্য")],
    ["privacy.html", "shield", t("Privacy Policy", "প্রাইভেসি পলিসি")],
    ["terms.html", "file", t("Terms of Use", "ব্যবহারের শর্তাবলী")],
    ["contact.html", "mail", t("Contact", "যোগাযোগ")]
  ];
  var hdr = $("#hdr");
  if (hdr) {
    var nav = NAV.map(function (n) { return '<a href="' + n[0] + '" class="' + (n[0] === page ? "on" : "") + '">' + n[2] + '</a>'; }).join("");
    var mob = NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + icon(n[1]) + n[2] + '</a>'; }).join("");
    hdr.className = "hdr";
    hdr.innerHTML = '<div class="wrap"><div class="in"><a class="brand" href="index.html"><img src="favicon.png" alt=""><span>' + S.brand + '</span></a>' +
      '<nav class="nav">' + nav + '</nav><div class="tools">' +
      '<button class="ib" id="langBtn" aria-label="Language"></button>' +
      '<button class="ib" id="themeBtn" aria-label="Theme"></button>' +
      '<a class="btn primary hide-in-app" style="padding:9px 18px;font-size:14px" href="install.html">' + t("Install", "ইনস্টল") + '</a>' +
      '<button class="ib burger" id="burger" aria-label="Menu">' + icon("menu") + '</button></div></div>' +
      '<div class="mnav" id="mnav">' + mob + '</div></div>';
  }
  var ftr = $("#ftr");
  if (ftr) {
    ftr.className = "ftr";
    ftr.innerHTML = '<div class="wrap"><div class="fg"><div><a class="brand" href="index.html"><img src="favicon.png" alt=""><span>' + S.brand + '</span></a>' +
      '<p class="about">' + t("A free browser that keeps all your favourite websites in one place.", "একটি ফ্রি ব্রাউজার, যেখানে আপনার পছন্দের সব ওয়েবসাইট এক জায়গায় থাকে।") + '</p></div>' +
      '<div><h4>' + t("Explore", "এক্সপ্লোর") + '</h4><a href="index.html">' + t("Home", "হোম") + '</a><a href="index.html#features">' + t("Features", "ফিচার") + '</a><a class="hide-in-app" href="install.html">' + t("Install app", "অ্যাপ ইনস্টল") + '</a><a href="whatsnew.html">' + t("What's new", "নতুন কী আছে") + '</a><a href="help.html">' + t("Help", "সাহায্য") + '</a></div>' +
      '<div><h4>' + t("Legal", "আইনি") + '</h4><a href="privacy.html">' + t("Privacy Policy", "প্রাইভেসি পলিসি") + '</a><a href="terms.html">' + t("Terms of Use", "ব্যবহারের শর্তাবলী") + '</a><a href="contact.html">' + t("Contact", "যোগাযোগ") + '</a></div>' +
      '<div><h4>' + t("Developer", "ডেভেলপার") + '</h4><a href="developer.html">' + S.developer.name + '</a>' +
      (S.socials.tiktok ? '<a href="' + SOC.tiktok.u(S.socials.tiktok) + '" target="_blank" rel="noopener">TikTok</a>' : "") + '</div></div>' +
      '<div class="fb"><span>&copy; ' + new Date().getFullYear() + ' ' + S.brand + '. ' + t("All rights reserved.", "সর্বস্বত্ব সংরক্ষিত।") + '</span>' +
      '<span>' + t("Made by ", "তৈরি করেছেন ") + S.developer.name + '</span></div></div>';
  }

  /* ---------- theme / language ---------- */
  function setTheme(m) { root.setAttribute("data-theme", m); store("theme", m); var b = $("#themeBtn"); if (b) b.innerHTML = icon(m === "dark" ? "sun" : "moon"); var meta = $('meta[name="theme-color"]'); if (meta) meta.setAttribute("content", m === "dark" ? "#0a1014" : "#ffffff"); }
  function setLang(l) {
    root.setAttribute("data-lang", l); root.lang = l; store("lang", l);
    var b = $("#langBtn"); if (b) b.textContent = l === "bn" ? "EN" : "বাং";
    doc.dispatchEvent(new CustomEvent("langchange", { detail: l }));
  }
  var tb = $("#themeBtn"); if (tb) tb.onclick = function () { setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"); };
  var lb = $("#langBtn"); if (lb) lb.onclick = function () { setLang(root.getAttribute("data-lang") === "bn" ? "en" : "bn"); };
  setTheme(root.getAttribute("data-theme")); setLang(root.getAttribute("data-lang"));
  var bg = $("#burger"); if (bg) bg.onclick = function () { $("#mnav").classList.toggle("open"); };

  /* ---------- config placeholders ---------- */
  function lookup(path) { return path.split(".").reduce(function (o, k) { return o ? o[k] : ""; }, S); }
  $$("[data-cfg]").forEach(function (el) {
    var v = lookup(el.getAttribute("data-cfg"));
    if (v && typeof v === "object") el.innerHTML = t(v.en, v.bn); else el.textContent = v;
  });
  $$("[data-icon]").forEach(function (el) { el.insertAdjacentHTML("afterbegin", icon(el.getAttribute("data-icon"))); });
  $$("[data-show]").forEach(function (el) {
    var k = el.getAttribute("data-show"), has = !!S.apkUrl;
    el.style.display = (k === "apk" ? has : k === "noapk" ? !has : true) ? "" : "none";
  });
  $$("[data-apk]").forEach(function (a) { if (S.apkUrl) { a.href = S.apkUrl; a.setAttribute("download", ""); } });

  /* ---------- scroll effects ---------- */
  var h = $("#hdr");
  function onScroll() { if (h) h.classList[window.scrollY > 6 ? "add" : "remove"]("scrolled"); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .12 });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else $$(".reveal").forEach(function (el) { el.classList.add("in"); });

  /* ---------- smooth page transitions ---------- */
  doc.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a"); if (!a) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || a.target === "_blank" || a.hasAttribute("download") || /^(mailto|tel|https?:|javascript)/i.test(href) || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); doc.body.classList.add("leaving");
    setTimeout(function () { location.href = href; }, 140);
  });
  window.addEventListener("pageshow", function () { doc.body.classList.remove("leaving"); doc.body.classList.add("ready"); });
  requestAnimationFrame(function () { doc.body.classList.add("ready"); });
  setTimeout(function () { doc.body.classList.add("ready"); }, 900);
})();
