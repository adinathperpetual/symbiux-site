/* Symbiux — site behaviour. Vanilla JS, no dependencies. */
(function () {
  "use strict";

  var CONTACT = { whatsapp: "919270286339", email: "symbiuxofficial@gmail.com" };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------- Services data ---------------- */
  // group: "digital" (Digital & Creative) or "ops" (Data & Operations). icon: inner SVG of a 24x24 stroke icon.
  var SERVICES = [
    { group: "digital", title: "Website Design & Development", text: "Fast, responsive business websites and web apps.",
      items: ["Business websites & landing pages", "Custom web applications", "Mobile-first, SEO-ready builds", "Backend, APIs & integrations"],
      icon: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>' },
    { group: "digital", title: "Mobile App Development", text: "App prototypes, interfaces and builds.",
      items: ["App concepts & prototypes", "Mobile app UI design", "Development scoped to your needs", "Backend & API integration"],
      icon: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>' },
    { group: "digital", title: "AI-Powered Ads & Videos", text: "AI-assisted ads, promos and short-form video.",
      items: ["Brand & product ad creatives", "Promotional and launch videos", "Multiple variations to test", "Formats for every platform"],
      icon: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>' },
    { group: "digital", title: "Content Creation & Video Editing", text: "Reels, Shorts and branded storytelling.",
      items: ["Professional video editing", "Instagram Reels & YouTube Shorts", "Branded content", "Captions, music & motion text"],
      icon: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>' },
    { group: "digital", title: "Social Media Management", text: "Planning, creatives and publishing that grow reach.",
      items: ["Content calendar & strategy", "Post and story creatives", "Scheduling & publishing", "Monthly analytics review"],
      icon: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>' },
    { group: "digital", title: "AI Automation & Workflows", text: "Automate repetitive tasks and connect your tools.",
      items: ["Repetitive-task automation", "Approval & reminder flows", "API and tool integrations", "AI assistants for daily work"],
      icon: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>' },
    { group: "ops", title: "Spreadsheet & Data Cleanup", text: "Scattered files merged into one clean source.",
      items: ["Merge scattered sheets", "Remove duplicates & errors", "Validation to keep data clean", "Simple structure your team keeps"],
      icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>' },
    { group: "ops", title: "MIS & Reporting", text: "Repeatable reports instead of copy-paste.",
      items: ["Daily, weekly & monthly MIS", "Auto-consolidated source files", "Consistent formatting", "Scheduled delivery"],
      icon: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 17v-3M12 17v-6M16 17v-2"/>' },
    { group: "ops", title: "Business Dashboards", text: "The numbers that matter, filterable in one view.",
      items: ["KPI views for owners & leads", "Filters by team and period", "Built on your existing data", "Clear charts, no clutter"],
      icon: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>' },
    { group: "ops", title: "HR, Attendance & Payroll", text: "Attendance, leave and payroll that reconcile.",
      items: ["Employee master records", "Attendance & leave tracking", "Payroll input sheets", "Monthly HR summaries"],
      icon: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M17 11l2 2 3-4"/>' },
    { group: "ops", title: "Inventory Tracking", text: "Stock movements organised, low stock flagged.",
      items: ["Stock in / out registers", "Low-stock alerts", "Physical count reconciliation", "Item & location history"],
      icon: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>' },
    { group: "ops", title: "Bookings & Follow-ups", text: "Appointments and reminders in one workflow.",
      items: ["Booking & availability tracker", "Follow-up reminders", "Customer history", "Front-desk friendly views"],
      icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M8 14l2 2 4-4"/>' }
  ];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function serviceCard(s, n) {
    var id = "svc-more-" + n;
    return '<div><article class="svc" data-tilt>' +
      '<div class="svc-top"><span class="svc-ic" aria-hidden="true"><svg class="i" viewBox="0 0 24 24">' + s.icon + '</svg></span><span class="svc-num">' + ("0" + n).slice(-2) + "</span></div>" +
      '<div class="svc-body"><h3>' + esc(s.title) + "</h3><p>" + esc(s.text) + "</p>" +
      '<div class="svc-more" id="' + id + '"><div><ul>' + s.items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") +
      '</ul><a href="#contact" class="link-arrow" data-pick-service="' + esc(s.title) + '" tabindex="-1">Discuss this service <svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div></div>' +
      '<button type="button" class="svc-toggle" aria-expanded="false" aria-controls="' + id + '"><span data-label>Learn more</span><span class="plus" aria-hidden="true"></span><span class="sr-only"> about ' + esc(s.title) + "</span></button>" +
      "</div></article></div>";
  }

  function renderServices() {
    var grid = $("[data-services]");
    if (!grid) return;
    var tabs = $$("[data-service-tabs] [data-group]");

    function show(group, animate) {
      grid.innerHTML = SERVICES.map(function (s, i) { return s.group === group ? serviceCard(s, i + 1) : ""; }).join("");
      $$(":scope > div", grid).forEach(function (el, i) {
        el.classList.add(animate ? "is-swap" : "reveal");
        el.style.setProperty("--d", (i % 3) * 0.08 + "s");
      });
      tabs.forEach(function (t) { var on = t.getAttribute("data-group") === group; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
      bindTilt(grid);
      if (!animate) observeReveals($$(".reveal", grid));
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { if (t.getAttribute("aria-selected") !== "true") show(t.getAttribute("data-group"), true); });
      t.addEventListener("keydown", function (e) {
        var dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!dir) return;
        var next = tabs[(i + dir + tabs.length) % tabs.length];
        next.focus(); next.click();
      });
    });
    show("digital", false);

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest(".svc-toggle");
      if (!btn) return;
      var card = btn.closest(".svc");
      var open = !card.classList.contains("is-open");
      card.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      $("[data-label]", btn).textContent = open ? "Show less" : "Learn more";
      $(".svc-more .link-arrow", card).tabIndex = open ? 0 : -1;
    });

    // The form <select> and the footer list come from the same data
    var select = $("[data-service-select]");
    if (select) {
      [["digital", "Digital & Creative"], ["ops", "Data & Operations"]].forEach(function (g) {
        var og = document.createElement("optgroup");
        og.label = g[1];
        SERVICES.forEach(function (s) { if (s.group === g[0]) og.appendChild(new Option(s.title, s.title)); });
        select.appendChild(og);
      });
      select.add(new Option("Not sure yet / multiple", "Not sure yet / multiple"));
    }
    var foot = $("[data-footer-services]");
    if (foot) foot.innerHTML = SERVICES.filter(function (s, i) { return i % 2 === 0; }).map(function (s) { return '<li><a href="#services">' + esc(s.title) + "</a></li>"; }).join("");
  }

  /* ---------------- Work filter ---------------- */
  function initWork() {
    var items = $$("[data-work] > [data-kind]");
    var btns = $$("[data-work-filter] [data-filter]");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-filter");
        btns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        var n = 0;
        items.forEach(function (el) {
          var show = f === "all" || el.getAttribute("data-kind") === f;
          el.classList.toggle("is-hidden", !show);
          el.classList.remove("is-swap");
          if (show) { void el.offsetWidth; el.classList.add("is-in", "is-swap"); el.style.setProperty("--d", (n++ % 3) * 0.08 + "s"); }
        });
      });
    });
  }

  /* ---------------- Dashboard preview ---------------- */
  var DASH = {
    overview: { title: "Business overview", chart: "Revenue performance", labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      cur: [62, 74, 58, 86, 92, 70, 80], prev: [50, 60, 55, 64, 70, 58, 66],
      kpis: [["Total revenue", 124580, "₹", "+8.1%"], ["Orders processed", 1248, "", "+4.2%"], ["Active workforce", 148, "", "+2"], ["Operational efficiency", 94.2, "", "+1.3%", "%"]],
      act: [["Sales report consolidated", "ORD-1048 · Sales", "₹42,000", 1], ["Attendance & payroll reconciliation", "PAY-2081 · People", "₹18,500", 1], ["Warehouse stock replenishment", "INV-0324 · Inventory", "₹12,800", 0], ["Consultation booking", "BKG-0562 · Bookings", "₹4,500", 1]] },
    sales: { title: "Sales performance", chart: "Weekly sales (₹ ’000)", labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
      cur: [48, 56, 61, 59, 72, 78, 84], prev: [40, 44, 52, 50, 58, 60, 66],
      kpis: [["Sales this month", 386400, "₹", "+11.4%"], ["Invoices raised", 312, "", "+18"], ["Avg. order value", 1238, "₹", "+3.2%"], ["Collections due", 8, "", "-3", "", 1]],
      act: [["Monthly sales reconciliation", "ORD-1041 · Sales", "₹36,000", 1], ["Distributor invoice batch", "ORD-1046 · Sales", "₹21,300", 1], ["Pending payment follow-up", "ORD-1039 · Sales", "₹9,800", 0], ["Daily MIS auto-sent", "RPT-0211 · Reports", "—", 1]] },
    inventory: { title: "Inventory status", chart: "Stock in vs. out (units)", labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      cur: [40, 66, 52, 78, 60, 44, 70], prev: [55, 48, 62, 50, 72, 40, 52],
      kpis: [["Items in stock", 842, "", "+36"], ["Low-stock items", 18, "", "-4"], ["Stock accuracy", 98.6, "", "+2.1%", "%"], ["Pending transfers", 3, "", "+1", "", 1]],
      act: [["Regional warehouse transfer", "INV-0310 · Inventory", "₹9,200", 0], ["Warehouse stock replenishment", "INV-0324 · Inventory", "₹12,800", 0], ["Physical count reconciled", "INV-0318 · Inventory", "—", 1], ["Reorder list generated", "INV-0321 · Inventory", "—", 1]] },
    people: { title: "Workforce overview", chart: "Attendance by day (%)", labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      cur: [96, 94, 97, 95, 92, 88, 40], prev: [93, 92, 94, 91, 90, 85, 38],
      kpis: [["Present today", 142, "", "of 148"], ["On leave", 6, "", "-2"], ["Payroll inputs ready", 100, "", "on time", "%"], ["Pending approvals", 4, "", "-5"]],
      act: [["Attendance & payroll reconciliation", "PAY-2081 · People", "₹18,500", 1], ["Leave requests approved", "HR-0117 · People", "—", 1], ["New joiner records added", "HR-0119 · People", "—", 1], ["Overtime sheet review", "PAY-2084 · People", "—", 0]] },
    bookings: { title: "Bookings & follow-ups", chart: "Bookings this week", labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      cur: [12, 18, 15, 22, 26, 30, 10], prev: [10, 14, 13, 18, 20, 24, 9],
      kpis: [["Bookings this week", 133, "", "+19%"], ["Follow-ups due", 9, "", "today"], ["Show-up rate", 91, "", "+4%", "%"], ["Avg. response time", 2, "", "hrs", "h"]],
      act: [["Consultation booking", "BKG-0562 · Bookings", "₹4,500", 1], ["Reminder sent to 14 customers", "BKG-0565 · Bookings", "—", 1], ["Reschedule request", "BKG-0559 · Bookings", "—", 0], ["Follow-up call logged", "BKG-0561 · Bookings", "—", 1]] }
  };

  function formatNum(v, prefix, suffix) {
    var s = v % 1 ? v.toFixed(1) : Math.round(v).toLocaleString("en-IN");
    return (prefix || "") + s + (suffix || "");
  }

  function countUp(el, to, prefix, suffix, ms) {
    if (reduceMotion) { el.textContent = formatNum(to, prefix, suffix); return; }
    var start = performance.now();
    (function tick(now) {
      var p = Math.min(1, (now - start) / (ms || 1000));
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatNum(to % 1 ? +(to * eased).toFixed(1) : Math.round(to * eased), prefix, suffix);
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }

  function renderDash(key) {
    var d = DASH[key];
    if (!d) return;
    $("[data-dash-title]").textContent = d.title;
    $("[data-dash-crumb]").textContent = key.charAt(0).toUpperCase() + key.slice(1);
    $("[data-chart-title]").textContent = d.chart;

    var kpis = $("[data-kpis]");
    kpis.innerHTML = d.kpis.map(function (k, i) {
      return '<div class="kpi" style="animation-delay:' + i * 0.06 + 's"><small>' + esc(k[0]) + "</small><b data-v>0</b><span class=\"delta" + (k[5] ? " down" : "") + '">' + esc(k[3]) + "</span></div>";
    }).join("");
    $$("[data-v]", kpis).forEach(function (el, i) { var k = d.kpis[i]; countUp(el, k[1], k[2], k[4], 900); });

    var max = Math.max.apply(null, d.cur.concat(d.prev));
    $("[data-bars]").innerHTML = d.labels.map(function (l, i) {
      return '<div class="bar-g"><div class="bar-pair"><i style="--h:' + (d.prev[i] / max) * 100 + "%;--d:" + i * 0.05 + 's"></i><i style="--h:' + (d.cur[i] / max) * 100 + "%;--d:" + (i * 0.05 + 0.03) + 's"></i></div><small>' + l + "</small></div>";
    }).join("");

    var pending = d.act.filter(function (a) { return !a[3]; }).length;
    $("[data-act-count]").textContent = d.act.length + " items · " + pending + " pending";
    $("[data-activity]").innerHTML = d.act.map(function (a, i) {
      return '<li style="animation-delay:' + i * 0.06 + 's"><div class="t"><b>' + esc(a[0]) + "</b><small>" + esc(a[1]) + " · " + esc(a[2]) + '</small></div><span class="badge ' + (a[3] ? "ok" : "wait") + '">' + (a[3] ? "Completed" : "Pending") + "</span></li>";
    }).join("");
  }

  function initDash() {
    var root = $("[data-dash]");
    if (!root) return;
    var tabs = $$("[data-tab]", root);
    function select(tab, focus) {
      tabs.forEach(function (t) { var on = t === tab; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
      if (focus) tab.focus();
      renderDash(tab.getAttribute("data-tab"));
    }
    tabs.forEach(function (t, i) {
      t.tabIndex = i === 0 ? 0 : -1;
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!dir) return;
        e.preventDefault();
        select(tabs[(i + dir + tabs.length) % tabs.length], true);
      });
    });
    // Render once the dashboard scrolls into view so the count-up is seen
    onceVisible(root, function () { renderDash("overview"); });
  }

  /* ---------------- Scroll reveal & counters ---------------- */
  function onceVisible(el, fn, margin) {
    if (!("IntersectionObserver" in window)) { fn(); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { io.disconnect(); fn(); } });
    }, { rootMargin: margin || "0px 0px -10% 0px" });
    io.observe(el);
  }

  var revealIO = null;
  function observeReveals(els) {
    els.forEach(function (el) {
      if (el.style.getPropertyValue("--d")) return;
      var idx = $$(":scope > .reveal", el.parentElement).indexOf(el);
      if (idx > 0) el.style.setProperty("--d", Math.min(idx * 0.07, 0.42) + "s");
    });
    if (!revealIO) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    els.forEach(function (el) { revealIO.observe(el); });
  }

  function initReveal() {
    if ("IntersectionObserver" in window && !reduceMotion) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); revealIO.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    observeReveals($$(".reveal"));

    $$("[data-count]").forEach(function (el) {
      onceVisible(el, function () { countUp(el, +el.getAttribute("data-count"), "", el.getAttribute("data-suffix") || "", 1200); });
    });
    var steps = $("[data-steps]");
    if (steps) onceVisible(steps, function () { steps.style.setProperty("--line-progress", "1"); });
  }

  /* ---------------- 3D tilt cards ---------------- */
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  function bindTilt(root) {
    if (!finePointer || reduceMotion) return;
    $$("[data-tilt]", root).forEach(function (el) {
      if (el._tilt) return;
      el._tilt = true;
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.classList.add("is-tilting");
        el.style.transform = "perspective(900px) rotateX(" + ((0.5 - y) * 10).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 12).toFixed(2) + "deg) translateZ(6px)";
        el.style.setProperty("--gx", x * 100 + "%");
        el.style.setProperty("--gy", y * 100 + "%");
      });
      el.addEventListener("mouseleave", function () { el.classList.remove("is-tilting"); el.style.transform = ""; });
    });
  }

  /* ---------------- Custom circle cursor + button fill origin ---------------- */
  function initCursor() {
    // Buttons: the circular fill grows from where the pointer entered
    $$(".btn").forEach(function (b) {
      b.addEventListener("mouseenter", function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty("--mx", e.clientX - r.left + "px");
        b.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
    if (!finePointer || reduceMotion) return;
    var dot = $(".cursor-dot"), ring = $(".cursor-ring"), label = $(".cursor-label");
    var mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      document.documentElement.classList.add("has-cursor");
    }, { passive: true });
    document.addEventListener("mouseleave", function () { document.documentElement.classList.remove("has-cursor"); });
    document.addEventListener("mousedown", function () { ring.classList.add("is-down"); });
    document.addEventListener("mouseup", function () { ring.classList.remove("is-down"); });
    document.addEventListener("mouseover", function (e) {
      var lbl = e.target.closest("[data-cursor]");
      var hot = e.target.closest("a, button, summary, label, select, [data-tilt]");
      ring.classList.toggle("is-label", !!lbl);
      ring.classList.toggle("is-hover", !lbl && !!hot);
      label.textContent = lbl ? lbl.getAttribute("data-cursor") : "";
      dot.classList.toggle("is-hidden-cursor", !!lbl);
    });
    (function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)";
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- Hero 3D scene follows the mouse ---------------- */
  function initScene() {
    var hero = $("[data-hero]"), stage = $("[data-scene] .stage");
    if (!hero || !stage || !finePointer || reduceMotion) return;
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      stage.style.setProperty("--ry", (x * 24).toFixed(2) + "deg");
      stage.style.setProperty("--rx", (-y * 18).toFixed(2) + "deg");
    });
    hero.addEventListener("mouseleave", function () { stage.style.setProperty("--ry", "0deg"); stage.style.setProperty("--rx", "0deg"); });
  }

  /* ---------------- Header, progress, scroll spy ---------------- */
  function initHeader() {
    var header = $("[data-header]");
    var progress = $(".scroll-progress");
    var toTop = $("[data-to-top]");
    var lastY = window.scrollY;
    var ticking = false;

    function update() {
      var y = window.scrollY;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle("is-scrolled", y > 10);
      var menuOpen = $("[data-menu-toggle]").getAttribute("aria-expanded") === "true";
      header.classList.toggle("is-hidden", !menuOpen && y > 500 && y > lastY + 4);
      if (y < lastY - 4 || y < 500) header.classList.remove("is-hidden");
      progress.style.setProperty("--progress", max > 0 ? (y / max).toFixed(4) : 0);
      toTop.classList.toggle("is-visible", y > 900);
      lastY = y;
      ticking = false;
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
    toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

    // Scroll spy: highlight the nav link for the section in view
    var links = $$(".nav-link");
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    if ("IntersectionObserver" in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
          var a = map[en.target.id];
          if (a) { a.classList.add("is-active"); a.setAttribute("aria-current", "true"); }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
    }
  }

  /* ---------------- Mobile menu ---------------- */
  function initMenu() {
    var btn = $("[data-menu-toggle]");
    var menu = $("[data-mobile-menu]");
    function set(open) {
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (open) { menu.hidden = false; requestAnimationFrame(function () { menu.classList.add("is-open"); }); $("[data-header]").classList.add("is-scrolled"); }
      else { menu.classList.remove("is-open"); menu.hidden = true; }
    }
    btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { set(false); btn.focus(); } });
    window.matchMedia("(min-width: 1081px)").addEventListener("change", function (m) { if (m.matches) set(false); });
  }

  /* ---------------- Contact form ---------------- */
  function initForm() {
    var form = $("[data-contact-form]");
    if (!form) return;
    var status = $("[data-form-status]");
    var msg = form.elements.message;
    var counter = $("[data-char-count]");
    msg.addEventListener("input", function () { counter.textContent = msg.value.length + "/" + msg.maxLength; });

    // "Discuss this solution" links preselect the service
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-pick-service]");
      if (a) form.elements.service.value = a.getAttribute("data-pick-service");
    });

    var rules = {
      name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your name."; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Please enter a valid email address."; },
      service: function (v) { return v ? "" : "Please choose a solution."; },
      phone: function (v) { return !v.trim() || /^[+\d][\d\s-]{6,}$/.test(v.trim()) ? "" : "Please enter a valid phone number."; },
      message: function (v) { return v.trim().length >= 10 ? "" : "Please add a few words (at least 10 characters)."; }
    };
    function check(name) {
      var field = form.elements[name];
      var error = rules[name](field.value);
      var wrap = field.closest(".field");
      wrap.classList.toggle("has-error", !!error);
      $(".err", wrap).textContent = error;
      field.setAttribute("aria-invalid", error ? "true" : "false");
      return !error;
    }
    Object.keys(rules).forEach(function (n) {
      form.elements[n].addEventListener("blur", function () { if (form.elements[n].value) check(n); });
      form.elements[n].addEventListener("input", function () { if (form.elements[n].closest(".has-error")) check(n); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.classList.remove("is-error");
      if (form.elements.company_website.value) return; // honeypot: silently drop bots
      var bad = Object.keys(rules).filter(function (n) { return !check(n); });
      if (bad.length) {
        status.textContent = "Please fix the highlighted fields.";
        status.classList.add("is-error");
        form.elements[bad[0]].focus();
        return;
      }
      var f = form.elements;
      var body = "Hi Symbiux,\n\nName: " + f.name.value.trim() + "\nEmail: " + f.email.value.trim() +
        (f.phone.value.trim() ? "\nPhone: " + f.phone.value.trim() : "") + "\nSolution: " + f.service.value + "\n\n" + f.message.value.trim();
      var via = form.querySelector('input[name="via"]:checked').value;
      var url = via === "email"
        ? "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent("Enquiry — " + f.service.value) + "&body=" + encodeURIComponent(body)
        : "https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(body);
      if (via === "email") window.location.href = url;
      else window.open(url, "_blank", "noopener");
      status.textContent = via === "email"
        ? "Your email app should open with the message ready to send."
        : "WhatsApp opened in a new tab with your message ready to send.";
    });
  }

  /* ---------------- Light / dark theme ---------------- */
  function initTheme() {
    var root = document.documentElement, btn = $("[data-theme-toggle]");
    var media = window.matchMedia("(prefers-color-scheme: dark)");
    function apply(t, save) {
      root.setAttribute("data-theme", t);
      if (btn) btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
      if (save) { try { localStorage.setItem("theme", t); } catch (e) {} }
    }
    apply(root.getAttribute("data-theme") || (media.matches ? "dark" : "light"), false);
    if (btn) btn.addEventListener("click", function () { apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true); });
    // follow the system setting until the visitor picks a theme themselves
    media.addEventListener("change", function (e) {
      var saved; try { saved = localStorage.getItem("theme"); } catch (err) {}
      if (!saved) apply(e.matches ? "dark" : "light", false);
    });
  }

  /* ---------------- Init ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initReveal();
    renderServices();
    initWork();
    bindTilt(document);
    initCursor();
    initScene();
    initHeader();
    initMenu();
    initDash();
    initForm();
    var y = $("[data-year]");
    if (y) y.textContent = new Date().getFullYear();
  });
})();
