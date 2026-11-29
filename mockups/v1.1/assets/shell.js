/*
  Samran One mockups · shell.js (v1.1: adds page halftone fields and empty-state bursts for halftone.js)
  Loaded in <head> (not deferred) so the theme is set before first paint.
  - Theme: ?theme=dark|light, else a stored choice, else light.
  - Icons: <i data-icon="name"></i> becomes an inline lucide icon (ISC licence), 1.5px stroke.
  - Shell: <body data-shell="app|admin" data-nav="id" data-title="Page"> wraps <main id="main"> in the
    sidebar, top bar and phone bar.
  - Variants: [data-state-only], [data-step-only], [data-section-only], [data-modal] react to
    ?state=, ?step=, ?section=, ?modal= so every state is linkable and screenshot-able.
  - Mockup controls (theme, state, step, accents) are hidden with ?chrome=0.
*/
(function () {
  "use strict";
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);

  /* ── Theme (sync) ── */
  var stored = null;
  try { stored = localStorage.getItem("so-theme"); } catch (e) {}
  var theme = params.get("theme") || stored || "light"; /* light is the default; the app's System option is a proposal */
  root.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
  if (params.get("chrome") === "0") root.classList.add("no-chrome");
  if (params.get("accents") === "0") root.classList.add("no-accents");

  /* ── Icons (lucide, ISC) ── */
  var I = {
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 7v10"/><path d="M12 7v10"/><path d="M17 7v10"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    "user-plus": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6"/><path d="M22 11h-6"/>',
    package: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>',
    warehouse: '<path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12"/><path d="M6 14h12"/><rect width="12" height="12" x="6" y="10"/>',
    arrows: '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    settings: '<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    minus: '<path d="M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    filter: '<path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    "circle-check": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    printer: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    languages: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    card: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
    cash: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    phone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    store: '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
    pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    blocks: '<rect width="7" height="7" x="14" y="3" rx="1"/><path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3"/>',
    branch: '<path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    key: '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    hourglass: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    keyboard: '<path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M7 16h10"/><path d="M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    "arrow-down": '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    play: '<path d="M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5z"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    sliders: '<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>'
  };
  function svg(name, cls) {
    var body = I[name] || I.info;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"' + (cls ? ' class="' + cls + '"' : "") + ">" + body + "</svg>";
  }

  /* ── Dot-matrix pictograms (accent 4) ── */
  var P = {
    receipt: "01111110 01000010 01011010 01000010 01011010 01000010 01011010 01010101",
    box: "11111111 10000001 11111111 10000001 10011001 10000001 10000001 11111111",
    users: "00100100 01110110 00100100 00000000 01111110 11111111 11111111 00000000",
    chart: "00000010 00000010 00010010 00010010 01010010 01010110 01011110 11111111",
    search: "00111000 01000100 10000010 10000010 01000100 00111100 00000110 00000011",
    lock: "00111100 01000010 01000010 11111111 11100111 11100111 11111111 11111111",
    setup: "11111111 01000010 00100100 00011000 00011000 00100100 01011010 11111111",
    warning: "00011000 00111100 00111100 01100110 01100110 11111111 11100111 11111111",
    check: "00000000 00000001 00000011 10000110 11001100 01111000 00110000 00000000",
    unknown: "00111100 01100110 00000110 00001100 00011000 00011000 00000000 00011000",
    arrows: "00100000 01100000 11111111 01100000 00100100 00000110 11111111 00000110"
  };

  /* ── Navigation ── */
  var NAV_APP = [
    { items: [{ id: "home", label: "Home", href: "home.html", icon: "home" }] },
    { label: "Sell", items: [
      { id: "pos", label: "Counter", href: "pos.html", icon: "scan" },
      { id: "bills", label: "Bills", href: "bills.html", icon: "receipt" } ] },
    { label: "Records", items: [
      { id: "customers", label: "Customers", href: "customers.html", icon: "users" },
      { id: "products", label: "Products", href: "products.html", icon: "package" } ] },
    { label: "Stock", items: [
      { id: "stock", label: "Stock levels", href: "stock.html", icon: "warehouse" },
      { id: "movements", label: "Stock movements", href: "stock-movements.html", icon: "arrows" } ] },
    { items: [{ id: "reports", label: "Reports", href: "reports.html", icon: "chart" }] }
  ];
  var NAV_ADMIN = [
    { items: [
      { id: "admin-overview", label: "Overview", href: "admin.html", icon: "grid" },
      { id: "admin-businesses", label: "Businesses", href: "admin.html?section=businesses", icon: "store" },
      { id: "admin-privacy", label: "Privacy requests", href: "admin.html?section=privacy", icon: "shield" },
      { id: "admin-registers", label: "Incidents and vendors", href: "admin.html?section=registers", icon: "file" },
      { id: "admin-catalogue", label: "Module catalogue", href: "admin.html?section=catalogue", icon: "blocks" },
      { id: "admin-templates", label: "Templates", href: "admin.html?section=templates", icon: "copy" },
      { id: "admin-admins", label: "Administrators", href: "admin.html?section=admins", icon: "key" } ] }
  ];

  function qsa(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function navHtml(groups, current) {
    return groups.map(function (g) {
      var head = g.label ? '<div class="nav-group-label">' + esc(g.label) + "</div>" : "";
      var items = g.items.map(function (it) {
        var cur = it.id === current ? ' aria-current="page"' : "";
        return '<a class="nav-item" href="' + it.href + '"' + cur + ' title="' + esc(it.label) + '">' + svg(it.icon) + '<span class="label">' + esc(it.label) + "</span></a>";
      }).join("");
      return '<div class="nav-group"' + (g.label ? ' role="group" aria-label="' + esc(g.label) + '"' : "") + ">" + head + items + "</div>";
    }).join("");
  }

  function buildShell() {
    var body = document.body;
    var kind = body.getAttribute("data-shell");
    if (!kind) return;
    var main = document.getElementById("main");
    if (!main) return;
    var current = body.getAttribute("data-nav") || "";
    if (kind === "admin") current = "admin-" + (params.get("section") || "overview");
    var title = body.getAttribute("data-title") || "";
    var isAdmin = kind === "admin";

    var app = document.createElement("div");
    app.className = "app";

    var sidebar =
      '<aside class="sidebar" id="sidebar" aria-label="' + (isAdmin ? "Platform admin" : "Workspace") + '">' +
        '<a class="brand" href="' + (isAdmin ? "admin.html" : "home.html") + '"><img src="../../../public/samran-one-mark.svg" alt="" width="26" height="26"><span>samran one</span></a>' +
        (isAdmin
          ? '<div class="workspace-id"><div class="logo" aria-hidden="true">PA</div><div class="meta"><div class="name">Platform admin</div><div class="role"><span class="env-tag">Staging</span></div></div></div>'
          : '<div class="workspace-id"><div class="logo" aria-hidden="true">AS</div><div class="meta"><div class="name">Anbu Stores</div><div class="role">Owner</div></div></div>') +
        '<nav class="nav" aria-label="Main">' + navHtml(isAdmin ? NAV_ADMIN : NAV_APP, current) + "</nav>" +
        '<div class="sidebar-footer">' +
          (isAdmin ? "" :
            '<a class="nav-item" href="settings.html"' + (current === "settings" ? ' aria-current="page"' : "") + ' title="Settings">' + svg("settings") + '<span class="label">Settings</span></a>' +
            '<button class="nav-item" type="button" style="border:0;background:none;width:100%" title="Language: English">' + svg("languages") + '<span class="label">English</span></button>') +
          '<div class="user-row"><span class="avatar" aria-hidden="true">MR</span><div class="meta"><div class="who">Meena R.</div><div class="what">' + (isAdmin ? "Support" : "meena@anbustores.example") + "</div></div></div>" +
        "</div>" +
      "</aside>" +
      '<div class="scrim" data-close-nav></div>';

    var branch = isAdmin
      ? '<span class="env-tag">Staging</span>'
      : '<div class="select-wrap branch-switch">' + svg("pin", "lead-icon") +
          '<label class="sr-only" for="branch">Branch</label><select class="select" id="branch"><option>T. Nagar (main)</option><option>Adyar</option></select></div>';

    var topbar =
      '<header class="topbar">' +
        '<button class="btn btn-ghost btn-icon menu-btn" type="button" aria-label="Open menu" aria-controls="sidebar" aria-expanded="false" data-open-nav>' + svg("menu") + "</button>" +
        '<div class="topbar-title">' + esc(title) + "</div>" +
        branch +
        '<div class="spacer"></div>' +
        '<button class="avatar-btn" type="button" aria-label="Account: Meena R."><span class="avatar" aria-hidden="true">MR</span></button>' +
      "</header>";

    var bottom = isAdmin ? "" :
      '<nav class="bottom-bar" aria-label="Quick">' +
        '<a href="home.html"' + (current === "home" ? ' aria-current="page"' : "") + ">" + svg("home") + "<span>Home</span></a>" +
        '<a href="pos.html"' + (current === "pos" ? ' aria-current="page"' : "") + ">" + svg("scan") + "<span>Counter</span></a>" +
        '<a href="bills.html"' + (current === "bills" ? ' aria-current="page"' : "") + ">" + svg("receipt") + "<span>Bills</span></a>" +
        '<button type="button" data-open-nav aria-controls="sidebar" aria-expanded="false">' + svg("grid") + "<span>More</span></button>" +
      "</nav>";

    /* v1.1: a quiet halftone field behind the top of every workspace page, and one at the foot.
       The counter (pos) stays plain: cashiers need a calm screen. */
    var pageHt = current === "pos" ? "" :
      '<div class="page-ht" data-ht="corner" data-ht-origin="tr" data-ht-color="mix" data-ht-gap="10" data-ht-max="0.38" data-ht-reach="0.72" data-ht-gamma="2" data-ht-alpha="0.28" aria-hidden="true"></div>' +
      '<div class="page-ht-foot" data-ht="corner" data-ht-origin="bl" data-ht-color="primary" data-ht-gap="10" data-ht-max="0.32" data-ht-reach="0.8" data-ht-gamma="2.2" data-ht-alpha="0.14" aria-hidden="true"></div>';
    app.innerHTML = sidebar + '<div class="main-col">' + pageHt + topbar + "</div>" + bottom;
    var skip = document.createElement("a");
    skip.className = "skip-link";
    skip.href = "#main";
    skip.textContent = "Skip to content";
    body.insertBefore(skip, body.firstChild);
    main.parentNode.insertBefore(app, main);
    app.querySelector(".main-col").appendChild(main);
    main.setAttribute("tabindex", "-1");
  }

  /* ── Drawer: opens from the menu or "More"; closes on scrim, Escape and navigation; traps focus ── */
  function drawer() {
    var sidebar = document.getElementById("sidebar");
    if (!sidebar) return;
    var opener = null;
    function open(btn) {
      opener = btn;
      root.classList.add("nav-open");
      qsa("[data-open-nav]").forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
      var first = sidebar.querySelector("a,button");
      if (first) first.focus();
    }
    function close() {
      root.classList.remove("nav-open");
      qsa("[data-open-nav]").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
      if (opener) opener.focus();
    }
    qsa("[data-open-nav]").forEach(function (b) { b.addEventListener("click", function () { open(b); }); });
    qsa("[data-close-nav]").forEach(function (b) { b.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) {
      if (!root.classList.contains("nav-open")) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key === "Tab") {
        var f = qsa("a[href],button:not([disabled]),select,input", sidebar);
        if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    qsa("a", sidebar).forEach(function (a) { a.addEventListener("click", function () { root.classList.remove("nav-open"); }); });
    if (params.get("nav") === "open") { root.classList.add("nav-open"); qsa("[data-open-nav]").forEach(function (b) { b.setAttribute("aria-expanded", "true"); }); }
  }

  /* ── Variants: state, step, section, modal ── */
  function applyVariants() {
    var p = new URLSearchParams(location.search);
    var body = document.body;
    var state = p.get("state") || "default";
    var step = p.get("step") || "default";
    var section = p.get("section") || body.getAttribute("data-default-section") || "default";
    var modal = p.get("modal") || "";
    root.setAttribute("data-state", state);
    root.setAttribute("data-step", step);
    function match(attr, val) { qsa("[" + attr + "]").forEach(function (el) { el.hidden = el.getAttribute(attr).split(/\s+/).indexOf(val) === -1; }); }
    match("data-state-only", state);
    match("data-step-only", step);
    match("data-section-only", section);
    qsa("[data-modal]").forEach(function (el) { el.hidden = el.getAttribute("data-modal") !== modal; });
    qsa("[data-section-link]").forEach(function (a) {
      if (a.getAttribute("data-section-link") === section) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    var open = document.querySelector("[data-modal]:not([hidden])");
    if (open) { var f = open.querySelector("[autofocus],button,input,select,a"); if (f) setTimeout(function () { f.focus(); }, 30); }
  }
  function setParam(key, val) {
    var p = new URLSearchParams(location.search);
    if (val === null || val === "" || val === "default") p.delete(key); else p.set(key, val);
    var q = p.toString();
    history.replaceState(null, "", location.pathname + (q ? "?" + q : "") + location.hash);
    applyVariants();
    syncControls();
  }

  /* ── Small interactions so the mockups feel real ── */
  function interactions() {
    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-open-modal],[data-close-modal],[data-set-step],[data-set-state],.segmented button,[role=switch],[role=radio],[role=tab],.pay-method");
      if (!t) return;
      if (t.hasAttribute("data-open-modal")) { e.preventDefault(); setParam("modal", t.getAttribute("data-open-modal")); return; }
      if (t.hasAttribute("data-close-modal")) { e.preventDefault(); setParam("modal", ""); return; }
      if (t.hasAttribute("data-set-step")) { e.preventDefault(); setParam("step", t.getAttribute("data-set-step")); setParam("modal", ""); return; }
      if (t.hasAttribute("data-set-state")) { e.preventDefault(); setParam("state", t.getAttribute("data-set-state")); return; }
      if (t.matches(".segmented button")) {
        qsa("button", t.parentNode).forEach(function (b) { b.setAttribute("aria-pressed", b === t ? "true" : "false"); });
        return;
      }
      if (t.getAttribute("role") === "switch") { t.setAttribute("aria-checked", t.getAttribute("aria-checked") === "true" ? "false" : "true"); return; }
      if (t.getAttribute("role") === "radio") {
        var group = t.closest("[role=radiogroup]");
        if (group) qsa("[role=radio]", group).forEach(function (r) { r.setAttribute("aria-checked", r === t ? "true" : "false"); r.tabIndex = r === t ? 0 : -1; });
        return;
      }
      if (t.getAttribute("role") === "tab") {
        var list = t.closest("[role=tablist]");
        qsa("[role=tab]", list).forEach(function (b) {
          var on = b === t;
          b.setAttribute("aria-selected", on ? "true" : "false");
          b.tabIndex = on ? 0 : -1;
          var panel = document.getElementById(b.getAttribute("aria-controls"));
          if (panel) panel.hidden = !on;
        });
        return;
      }
      if (t.matches(".pay-method")) { t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") === "true" ? "false" : "true"); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.querySelector("[data-modal]:not([hidden])")) setParam("modal", "");
    });
  }

  /* ── Mockup controls ── */
  var controls = null;
  function buildControls() {
    var body = document.body;
    var states = (body.getAttribute("data-states") || "").split(",").filter(Boolean);
    var steps = (body.getAttribute("data-steps") || "").split(",").filter(Boolean);
    var el = document.createElement("div");
    el.className = "mock-controls";
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", "Mockup controls");
    var html = '<span class="tag">mockup</span><a href="index.html" style="color:inherit">All screens</a>' +
      '<button type="button" data-mc="theme"></button>' +
      '<button type="button" data-mc="accents"></button>';
    if (states.length) html += '<label>State <select data-mc="state">' + states.map(function (s) { return "<option>" + s + "</option>"; }).join("") + "</select></label>";
    if (steps.length) html += '<label>Step <select data-mc="step">' + steps.map(function (s) { return "<option>" + s + "</option>"; }).join("") + "</select></label>";
    el.innerHTML = html;
    body.appendChild(el);
    controls = el;
    el.querySelector('[data-mc="theme"]').addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("so-theme", next); } catch (e) {}
      syncControls();
    });
    el.querySelector('[data-mc="accents"]').addEventListener("click", function () {
      root.classList.toggle("no-accents");
      syncControls();
    });
    var s = el.querySelector('[data-mc="state"]');
    if (s) s.addEventListener("change", function () { setParam("state", s.value); });
    var st = el.querySelector('[data-mc="step"]');
    if (st) st.addEventListener("change", function () { setParam("step", st.value); });
    syncControls();
  }
  function syncControls() {
    if (!controls) return;
    var p = new URLSearchParams(location.search);
    controls.querySelector('[data-mc="theme"]').textContent = root.getAttribute("data-theme") === "dark" ? "Light theme" : "Dark theme";
    controls.querySelector('[data-mc="accents"]').textContent = root.classList.contains("no-accents") ? "Accents on" : "Accents off";
    var s = controls.querySelector('[data-mc="state"]');
    if (s) s.value = p.get("state") || "default";
    var st = controls.querySelector('[data-mc="step"]');
    if (st) st.value = p.get("step") || "default";
  }

  function init() {
    qsa("i[data-icon]").forEach(function (i) {
      var tmp = document.createElement("span");
      tmp.innerHTML = svg(i.getAttribute("data-icon"), i.getAttribute("class"));
      i.parentNode.replaceChild(tmp.firstChild, i);
    });
    qsa("[data-pictogram]").forEach(function (el) {
      var bits = (P[el.getAttribute("data-pictogram")] || P.unknown).replace(/\s/g, "");
      el.classList.add("pictogram");
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = bits.split("").map(function (b) { return b === "1" ? '<i class="on"></i>' : "<i></i>"; }).join("");
      /* v1.1: wrap empty-state and notice pictograms in a halftone halo whose dots shrink outward */
      if (el.closest(".empty, .notice") && !el.parentNode.classList.contains("picto-burst")) {
        var burst = document.createElement("div");
        burst.className = "picto-burst";
        burst.setAttribute("data-ht", "radial");
        burst.setAttribute("data-ht-color", "mix");
        burst.setAttribute("data-ht-gap", "9");
        burst.setAttribute("data-ht-max", "0.5");
        burst.setAttribute("data-ht-inner", "0.3");
        burst.setAttribute("data-ht-reach", "1");
        burst.setAttribute("data-ht-gamma", "1.2");
        burst.setAttribute("data-ht-alpha", "0.6");
        if (el.hidden || el.hasAttribute("data-state-only")) {
          /* keep state switching working: the wrapper takes over the variant attribute */
          ["data-state-only", "data-step-only", "data-section-only"].forEach(function (a) {
            if (el.hasAttribute(a)) { burst.setAttribute(a, el.getAttribute(a)); el.removeAttribute(a); }
          });
        }
        el.parentNode.insertBefore(burst, el);
        burst.appendChild(el);
      }
    });
    buildShell();
    /* v1.1: pages without the app shell (onboarding, invite, privacy) opt in with <body data-page-ht> */
    if (!document.body.getAttribute("data-shell") && document.body.hasAttribute("data-page-ht")) {
      var ht = document.createElement("div");
      ht.className = "page-ht page-ht--doc";
      ht.setAttribute("aria-hidden", "true");
      ht.setAttribute("data-ht", "corner");
      ht.setAttribute("data-ht-origin", "tr");
      ht.setAttribute("data-ht-color", "mix");
      ht.setAttribute("data-ht-gap", "10");
      ht.setAttribute("data-ht-max", "0.4");
      ht.setAttribute("data-ht-reach", "0.75");
      ht.setAttribute("data-ht-gamma", "1.9");
      ht.setAttribute("data-ht-alpha", "0.32");
      document.body.insertBefore(ht, document.body.firstChild);
    }
    drawer();
    applyVariants();
    interactions();
    buildControls();
  }

  window.SO = { icon: svg, setParam: setParam };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
