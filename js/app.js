/*
 * js/app.js — bootstraps everything: data loading (with sample fallback),
 * persisted settings, the hash router, the boot sequence and global keys.
 * Load order (index.html): data/season*.js → util → data → viz → views → terminal → app.
 */
(function () {
  "use strict";
  var MR = window.MR, h = MR.h;

  /* ------------------------------------------------------------ state */

  MR.state = {
    season: null,                               // "s1" | "all" (last timeline viewed)
    filters: { cats: [], diff: "all", q: "" },  // timeline filters
    spoilers: MR.store.get("spoilers", false),  // global spoiler mode
    revealed: [],                               // seasons revealed this session
    crt: MR.store.get("crt", true),
    prose: MR.store.get("prose", false),        // readable sans-serif prose
    showAllChips: false,
    reality: { range: "decade", type: "both", rels: ["before", "concurrent", "after"], q: "" }
  };

  function setPressed(id, v) {
    var b = document.getElementById(id);
    if (b) b.setAttribute("aria-pressed", String(!!v));
  }
  MR.setSpoilers = function (v) {
    MR.state.spoilers = !!v;
    MR.store.set("spoilers", MR.state.spoilers);
    setPressed("t-spoilers", v);
    document.body.classList.toggle("spoilers-on", !!v);
    if (MR.route) MR.rerender({ keepScroll: true });
  };
  MR.setCrt = function (v) {
    MR.state.crt = !!v;
    MR.store.set("crt", MR.state.crt);
    setPressed("t-crt", v);
    document.body.classList.toggle("crt", !!v);
  };
  MR.setProse = function (v) {
    MR.state.prose = !!v;
    MR.store.set("prose", MR.state.prose);
    setPressed("t-prose", v);
    document.body.classList.toggle("prose-sans", !!v);
  };

  /* ----------------------------------------------------------- router */

  function parseHash(hash) {
    var p = (hash || "").replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    var first = MR.model.seasons[0];
    if (!p.length) {
      var s = MR.state.season;
      if (s === "all") return { name: "timeline", season: "all" };
      var n = s ? +s.slice(1) : (first ? first.season : 1);
      return { name: "timeline", season: n, home: true };
    }
    var m;
    if (p[0] === "all" || p[0] === "timeline") return { name: "timeline", season: "all" };
    if ((m = /^s(\d+)$/i.exec(p[0]))) {
      var e = p[1] && /^e(\d+)$/i.exec(p[1]);
      return { name: "timeline", season: +m[1], episode: e ? +e[1] : null };
    }
    if ((m = /^s(\d+)e(\d+)$/i.exec(p[0]))) return { name: "timeline", season: +m[1], episode: +m[2] };
    if (p[0] === "event" && p[1]) return { name: "event", id: p[1].toLowerCase() };
    if (p[0] === "reality") return { name: "reality" };
    if (p[0] === "glossary") return { name: "glossary", term: p[1] || null };
    if (p[0] === "help") return { name: "help" };
    return { name: "notFound", what: p.join("/") };
  }

  function cwdFor(r) {
    if (r.name === "timeline") {
      if (r.season === "all") return "~/all";
      return "~/s" + r.season + (r.episode ? "/e" + r.episode : "");
    }
    if (r.name === "event") { var E = MR.model.byId[r.id]; return E ? "~/s" + E.season + "/e" + E.ep.number : "~"; }
    if (r.name === "reality" || r.name === "glossary" || r.name === "help") return "~/" + r.name;
    return "~";
  }

  var TITLES = { timeline: "Timeline", event: "", reality: "Reality vs Fiction", glossary: "Glossary", help: "Help", notFound: "404" };

  /** Render the current hash. opts.keepScroll keeps the scroll position (re-render in place). */
  function render(opts) {
    opts = opts || {};
    var view = document.getElementById("view");
    var route = parseHash(location.hash);
    var prev = MR.route;
    MR.route = route;
    MR.setCwd(cwdFor(route));
    if (!opts.keepScroll && MR.dockOnNavigate) MR.dockOnNavigate();
    MR.hideTip();
    var y = window.scrollY;
    MR.clear(view);
    view.className = "view view-" + route.name + (opts.keepScroll || MR.prefersReducedMotion() ? "" : " enter");
    try {
      (MR.views[route.name] || MR.views.notFound)(view, route);
    } catch (e) {
      console.error(e);
      MR.clear(view);
      view.appendChild(h("div", { class: "empty-state" }, h("p", { class: "o-err", text: "kernel panic while rendering this page: " + e.message }), h("a", { href: "#/", class: "btn", text: "[ cd ~ ]" })));
    }

    // Nav state
    var navKey = route.name === "event" || route.name === "timeline" ? "timeline" : route.name;
    Array.prototype.forEach.call(document.querySelectorAll(".mainnav a"), function (a) {
      if (a.dataset.nav === navKey) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    var tl = document.querySelector('.mainnav a[data-nav="timeline"]');
    if (tl) tl.setAttribute("href", "#/" + (MR.state.season || "s1"));

    MR.setCwd(cwdFor(route));
    var path = document.getElementById("path");
    if (path) path.textContent = MR.cwd;
    var E = route.name === "event" && MR.model.byId[route.id];
    document.title = (E ? E.title : TITLES[route.name] + (route.name === "timeline" && route.season !== "all" ? " · Season " + route.season : "")) + " · fsociety://timeline";

    if (opts.keepScroll) window.scrollTo(0, y);
    else if (!(route.name === "timeline" && route.episode) && !(route.name === "glossary" && route.term)) {
      window.scrollTo(0, 0);
      // Move focus to the page title for keyboard & screen-reader users (not on first load).
      if (prev) {
        var t = view.querySelector(".page-title");
        if (t) t.focus({ preventScroll: true });
      }
    }
  }
  MR.rerender = function (opts) { render(opts || { keepScroll: true }); };
  MR.go = function (hash) {
    if (location.hash === hash) render({ keepScroll: false });
    else location.hash = hash;
  };

  /* ------------------------------------------------------------- boot */

  /** Fake fsociety boot log. Skippable; shown once unless forced (reboot). */
  MR.boot = function (force) {
    var el = document.getElementById("boot");
    if (!el) return;
    if (!force && MR.store.get("bootSeen", false)) { el.hidden = true; document.body.classList.remove("booting"); return; }
    var c = MR.model.counts;
    var lines = [
      ["dim", "[    0.000000] fsociety kernel 5.9.15-f50c13ty #1 SMP"],
      ["ok", "[  OK  ] Mounted /home/elliot (encrypted, obviously)"],
      ["ok", "[  OK  ] Started Tor relay… just kidding, this is a static site"],
      ["ok", "[  OK  ] Loaded " + MR.plural(c.seasons, "season") + " · " + MR.plural(c.episodes, "episode") + " · " + MR.plural(c.events, "attack")],
      ["ok", "[  OK  ] Indexed " + MR.plural(c.realWorld, "real-world incident") + " · " + MR.plural(c.terms, "glossary term")],
      [MR.state.spoilers ? "warn" : "ok", MR.state.spoilers ? "[ WARN ] Spoiler mode is ON" : "[  OK  ] Spoilers hidden by default"],
      ["warn", "[ WARN ] E Corp firewall detected. Ignoring."],
      ["dim", ""],
      ["hi", "> hello, friend."]
    ];
    var log = el.querySelector(".boot-log");
    MR.clear(log);
    el.hidden = false;
    el.classList.remove("out");
    document.body.classList.add("booting");
    var timers = [], done = false;
    function finish(e) {
      if (e && e.type === "keydown") { e.stopPropagation(); if (e.key !== "Tab") e.preventDefault(); }
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      MR.store.set("bootSeen", true);
      document.removeEventListener("keydown", finish, true);
      el.removeEventListener("pointerdown", finish);
      el.classList.add("out");
      document.body.classList.remove("booting");
      setTimeout(function () { el.hidden = true; }, MR.prefersReducedMotion() ? 0 : 260);
      var main = document.getElementById("main");
      if (main && document.activeElement === document.body) main.focus({ preventScroll: true });
    }
    document.addEventListener("keydown", finish, true);
    el.addEventListener("pointerdown", finish);
    var skip = el.querySelector(".boot-skip");
    if (skip) skip.onclick = finish;

    var add = function (l) { log.appendChild(h("div", { class: "bl bl-" + l[0], text: l[1] || " " })); };
    if (MR.prefersReducedMotion()) {
      lines.forEach(add);
      timers.push(setTimeout(finish, 1400));
    } else {
      var t = 120;
      lines.forEach(function (l, i) {
        timers.push(setTimeout(function () { add(l); }, t));
        t += i === lines.length - 2 ? 380 : 200 + (i % 3) * 60;
      });
      timers.push(setTimeout(finish, t + 900));
    }
  };

  /* ------------------------------------------------------- global keys */

  function isTyping(el) {
    return el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
  }
  function onKey(e) {
    if (document.body.classList.contains("booting")) return;
    var a = document.activeElement;
    if (e.key === "/" && !isTyping(a) && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      document.getElementById("prompt").focus();
    } else if (e.key === "Escape") {
      MR.hideTip();
    } else if (!isTyping(a) && !e.altKey && !e.ctrlKey && !e.metaKey && MR.route && MR.route.name === "event" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      var E = MR.model.byId[MR.route.id];
      var n = E && MR.model.events[E.idx + (e.key === "ArrowLeft" ? -1 : 1)];
      if (n) { e.preventDefault(); MR.go("#/event/" + n.id); }
    }
  }

  /* ------------------------------------------------------------- init */

  function init(usingSample) {
    MR.model = MR.buildModel(window.MR_ROBOT_DATA || []);

    MR.setCrt(MR.state.crt);
    MR.setProse(MR.state.prose);
    setPressed("t-spoilers", MR.state.spoilers);
    document.body.classList.toggle("spoilers-on", MR.state.spoilers);
    document.getElementById("t-spoilers").addEventListener("click", function () { MR.setSpoilers(!MR.state.spoilers); });
    document.getElementById("t-crt").addEventListener("click", function () { MR.setCrt(!MR.state.crt); });
    document.getElementById("t-prose").addEventListener("click", function () { MR.setProse(!MR.state.prose); });

    if (usingSample || !MR.model.events.length) {
      var banner = document.getElementById("banner");
      banner.hidden = false;
      banner.appendChild(h("span", { text: usingSample
        ? "⚠ Showing SAMPLE data. No season files (data/season1.js … season4.js) were found."
        : "⚠ No data loaded. Add data/season1.js … season4.js." }));
      banner.appendChild(h("button", { type: "button", class: "btn btn-ghost btn-sm", onclick: function () { banner.hidden = true; }, text: "[ dismiss ]" }));
    }

    MR.initTerminal();
    window.addEventListener("hashchange", function () { render(); });
    document.addEventListener("keydown", onKey);
    // Hide pinned tooltips when tapping elsewhere.
    document.addEventListener("pointerdown", function (e) {
      var o = MR.tipOwner();
      if (o && !o.contains(e.target) && !(e.target.closest && e.target.closest("#tooltip"))) MR.hideTip();
    });
    var footer = document.getElementById("data-stats");
    if (footer) footer.textContent = MR.plural(MR.model.counts.events, "attack") + " · " + MR.plural(MR.model.counts.realWorld, "real-world incident") + " · " + MR.plural(MR.model.counts.terms, "term");
    render();
    MR.boot(false);
  }

  /** Season files are loaded by <script> tags before this file. If none registered, fall back to the sample. */
  function start() {
    var data = window.MR_ROBOT_DATA;
    if (data && data.length) return init(false);
    var sc = document.createElement("script");
    sc.src = "data/sample.js";
    sc.onload = function () { init(true); };
    sc.onerror = function () { init(false); };
    document.body.appendChild(sc);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
