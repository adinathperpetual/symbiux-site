/* Symbiux — site behaviour. Vanilla JS, no dependencies. */
(function () {
  "use strict";

  var CONTACT = { whatsapp: "919270286339", email: "symbiuxofficial@gmail.com" };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------- Services data ---------------- */
  var SERVICES = [
    { id: "data", kicker: "Connected & organised", title: "Spreadsheet & Data Cleanup",
      text: "Bring scattered files and records together. Reduce duplicate entries and make everyday information easier to find.",
      items: ["Merge scattered sheets into one clean source", "Remove duplicates and fix inconsistent entries", "Simple structure your team can keep tidy", "Lookups and validation to prevent bad data"],
      art: '<div class="art"><div class="sheet">' + repeat('<i></i>', 3) + '<i class="hl"></i><i></i><i class="dup"></i>' + repeat('<i></i>', 4) + '<i class="hl"></i>' + repeat('<i></i>', 3) + '<i class="dup"></i><i></i></div></div>' },
    { id: "mis", kicker: "Less manual reporting", title: "MIS & Routine Reporting",
      text: "Replace copy-and-paste reports with repeatable reporting workflows for sales, expenses, stock and attendance.",
      items: ["Daily, weekly and monthly MIS formats", "Automated consolidation from source files", "Consistent formatting every time", "Scheduled report delivery where practical"],
      art: '<div class="art art-report"><div class="doc"><i></i><i></i><i style="width:70%"></i><div class="mini-bars"><b style="height:40%"></b><b style="height:75%;animation-delay:.2s"></b><b style="height:55%;animation-delay:.4s"></b><b style="height:90%;animation-delay:.6s"></b></div></div><span class="sent">Sent ✓</span></div>' },
    { id: "dash", kicker: "A clearer daily view", title: "Business Dashboards",
      text: "See the numbers that matter to your team, with filters to look at a department, period or specific activity.",
      items: ["KPI views for owners and team leads", "Filters by department, period and activity", "Built on your existing data", "Clear charts, no clutter"],
      art: '<div class="art art-dash"><div class="screen"><span></span><span></span><span></span><svg viewBox="0 0 200 60" preserveAspectRatio="none"><path d="M0 50 C30 45 40 20 70 28 S120 50 140 22 S180 10 200 6" fill="none" stroke="#1f4fd1" stroke-width="2.5"/></svg></div></div>' },
    { id: "payroll", kicker: "People without paperwork", title: "Attendance & Payroll Workflows",
      text: "Connect employee records, attendance, leave and payroll inputs so your team spends less time reconciling them.",
      items: ["Employee master records", "Attendance and leave tracking", "Payroll input sheets that reconcile themselves", "Monthly summaries for HR and accounts"],
      art: '<div class="art art-people"><div class="col"><div class="row"><span class="av ok"></span><span class="av ok"></span><span class="av"></span><span class="av ok"></span></div><div class="pay"><i></i></div><span class="lbl">Payroll inputs reconciled</span></div></div>' },
    { id: "stock", kicker: "Fewer stock surprises", title: "Stock & Inventory Tracking",
      text: "Keep stock entries and movements organised. Spot low-stock items and mismatches before they interrupt daily work.",
      items: ["Stock in / out registers", "Low-stock alerts and reorder lists", "Record vs. physical count reconciliation", "Movement history by item and location"],
      art: '<div class="art art-stock"><div class="boxes"><i style="height:70px"></i><i style="height:46px;animation-delay:.3s"></i><i class="low" style="height:20px;animation-delay:.6s"></i><i style="height:58px;animation-delay:.9s"></i></div><span class="flag">Low stock</span></div>' },
    { id: "booking", kicker: "Less admin. More time.", title: "Bookings & Follow-ups",
      text: "Keep appointments, availability and customer follow-ups in one organised workflow.",
      items: ["Booking and availability tracker", "Follow-up reminders and status", "Customer history in one place", "Simple views for front-desk teams"],
      art: '<div class="art art-book"><div class="cal">' + repeat('<i></i>', 3) + '<i class="on"></i>' + repeat('<i></i>', 5) + '<i class="on"></i>' + repeat('<i></i>', 2) + '<i class="on"></i><i></i></div><span class="remind">Reminder sent</span></div>' },
    { id: "auto", kicker: "Start with one problem", title: "Small Process Automation",
      text: "Start with one recurring bottleneck: duplicate data entry, approvals, reminders or a report your team prepares by hand.",
      items: ["Automate one repetitive task end to end", "Approval and reminder flows", "Connect the tools you already use", "Expand step by step once it works"],
      art: '<div class="art art-auto"><div class="nodes"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M12 20 L50 50 M12 80 L50 50 M88 20 L50 50 M88 80 L50 50" stroke="#9fb1e3" stroke-width="1" fill="none" vector-effect="non-scaling-stroke"/></svg><span class="node" style="left:0;top:4%">✉</span><span class="node" style="left:0;bottom:4%">▦</span><span class="node" style="right:0;top:4%">✓</span><span class="node" style="right:0;bottom:4%">⏰</span><span class="node core">⚡</span></div></div>' }
  ];

  function repeat(s, n) { var o = ""; for (var i = 0; i < n; i++) o += s; return o; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function renderServices() {
    var grid = $("[data-services]");
    if (!grid) return;
    grid.innerHTML = SERVICES.map(function (s, i) {
      var n = ("0" + (i + 1)).slice(-2);
      return '<article class="svc reveal" style="--d:' + (i % 3) * 0.08 + 's">' +
        '<div class="svc-art" aria-hidden="true">' + s.art + '<span class="svc-num">' + n + '</span></div>' +
        '<div class="svc-body"><span class="svc-kicker">' + esc(s.kicker) + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p>' +
        '<div class="svc-more" id="svc-more-' + s.id + '"><div><h4>What you get</h4><ul>' +
        s.items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") +
        '</ul><a href="#contact" class="link-arrow" data-pick-service="' + esc(s.title) + '" tabindex="-1">Discuss this solution <svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div></div>' +
        '<button type="button" class="svc-toggle" aria-expanded="false" aria-controls="svc-more-' + s.id + '"><span data-label>Learn more</span><span class="plus" aria-hidden="true"></span><span class="sr-only"> about ' + esc(s.title) + '</span></button>' +
        "</div></article>";
    }).join("");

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

    // Form <select> options + footer list come from the same data
    var select = $("[data-service-select]");
    if (select) {
      SERVICES.forEach(function (s) { select.add(new Option(s.title, s.title)); });
      select.add(new Option("Not sure yet / multiple", "Not sure yet / multiple"));
    }
    var foot = $("[data-footer-services]");
    if (foot) foot.innerHTML = SERVICES.slice(0, 6).map(function (s) { return '<li><a href="#services">' + esc(s.title) + "</a></li>"; }).join("");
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

  function initReveal() {
    var els = $$(".reveal");
    // stagger siblings that share a parent
    els.forEach(function (el) {
      if (el.style.getPropertyValue("--d")) return;
      var sibs = $$(":scope > .reveal", el.parentElement);
      var idx = sibs.indexOf(el);
      if (idx > 0) el.style.setProperty("--d", Math.min(idx * 0.07, 0.42) + "s");
    });
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });

    $$("[data-count]").forEach(function (el) {
      onceVisible(el, function () { countUp(el, +el.getAttribute("data-count"), "", el.getAttribute("data-suffix") || "", 1200); });
    });
    var steps = $("[data-steps]");
    if (steps) onceVisible(steps, function () { steps.style.setProperty("--line-progress", "1"); });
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

  /* ---------------- Init ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderServices();
    initReveal();
    initHeader();
    initMenu();
    initDash();
    initForm();
    var y = $("[data-year]");
    if (y) y.textContent = new Date().getFullYear();
  });
})();
