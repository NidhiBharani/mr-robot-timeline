/*
 * js/util.js — small, dependency-free helpers shared by every module.
 *
 * Everything hangs off a single global namespace `MR` so the site works as plain
 * classic <script> tags from file:// (no ES modules, no bundler).
 */
(function () {
  "use strict";
  var MR = (window.MR = window.MR || {});

  /* ------------------------------------------------------------------ DOM */

  var SVG_NS = "http://www.w3.org/2000/svg";

  /**
   * Hyperscript-style element builder. Text is always inserted with
   * textContent / text nodes, never innerHTML, so data strings are XSS-safe.
   *   h("a", { class: "x", href: "#/", onclick: fn, text: "hi" }, child, "text", [more])
   */
  function build(ns, tag, attrs) {
    var el = ns ? document.createElementNS(ns, tag) : document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        var v = attrs[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === "text") el.textContent = String(v);
        else if (k === "class") el.setAttribute("class", v);
        else if (k === "dataset") for (var d in v) el.dataset[d] = v[d];
        else if (k === "style" && typeof v === "object") for (var s in v) el.style.setProperty(s, v[s]);
        else if (k.slice(0, 2) === "on" && typeof v === "function") el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, "");
        else el.setAttribute(k, String(v));
      }
    }
    for (var i = 3; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, kid) {
    if (kid === null || kid === undefined || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { append(el, k); }); return; }
    if (typeof kid === "string" || typeof kid === "number") el.appendChild(document.createTextNode(String(kid)));
    else el.appendChild(kid);
  }
  MR.h = function (tag, attrs) {
    var args = [null, tag, attrs].concat(Array.prototype.slice.call(arguments, 2));
    return build.apply(null, args);
  };
  MR.s = function (tag, attrs) {
    var args = [SVG_NS, tag, attrs].concat(Array.prototype.slice.call(arguments, 2));
    return build.apply(null, args);
  };
  MR.clear = function (el) { while (el.firstChild) el.removeChild(el.firstChild); return el; };

  /** Only http(s) links from data are ever rendered as hrefs. */
  MR.safeUrl = function (u) {
    if (typeof u !== "string") return null;
    u = u.trim();
    return /^https?:\/\//i.test(u) ? u : null;
  };

  MR.slug = function (s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  };

  MR.prefersReducedMotion = function () {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  /* ------------------------------------------------------- localStorage */

  MR.store = {
    get: function (k, fallback) {
      try {
        var v = window.localStorage.getItem("mrrobot:" + k);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set: function (k, v) {
      try { window.localStorage.setItem("mrrobot:" + k, JSON.stringify(v)); } catch (e) { /* private mode */ }
    }
  };

  /* ---------------------------------------------------------------- dates */

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DAY = 864e5;

  /**
   * Parse "YYYY", "YYYY-MM" or "YYYY-MM-DD" (also tolerates "YYYY-MM-DDT…").
   * Returns { raw, y, m, d, precision, t, approx } or null.
   *  - t is the PLOTTING position: exact day, the 15th for month precision,
   *    1 July for year precision (mid-period, so "~" dates sit fairly).
   */
  MR.parseDate = function (s) {
    if (s === null || s === undefined) return null;
    var m = /^\s*(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?/.exec(String(s));
    if (!m) return null;
    var y = +m[1], mo = m[2] ? +m[2] : null, d = m[3] ? +m[3] : null;
    if (mo !== null && (mo < 1 || mo > 12)) mo = null;
    if (d !== null && (d < 1 || d > 31 || mo === null)) d = null;
    var precision = d ? "day" : mo ? "month" : "year";
    var t = Date.UTC(y, (mo || 7) - 1, d || (mo ? 15 : 1));
    return { raw: String(s), y: y, m: mo, d: d, precision: precision, t: t, approx: precision !== "day" };
  };

  /** Human date: "24 Jun 2015", "Jun 2015", "2015". */
  MR.fmtDate = function (pd) {
    if (!pd) return "unknown date";
    if (pd.precision === "day") return pd.d + " " + MONTHS[pd.m - 1] + " " + pd.y;
    if (pd.precision === "month") return MONTHS[pd.m - 1] + " " + pd.y;
    return String(pd.y);
  };
  /** Compact ISO-ish label kept terminal style: 2015-06-24 / 2015-06 / 2015 */
  MR.isoDate = function (pd) {
    if (!pd) return "????-??-??";
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    if (pd.precision === "day") return pd.y + "-" + p(pd.m) + "-" + p(pd.d);
    if (pd.precision === "month") return pd.y + "-" + p(pd.m);
    return String(pd.y);
  };
  MR.monthName = function (i) { return MONTHS[i]; };

  /** Signed day difference b - a (in days). */
  MR.daysBetween = function (a, b) { return Math.round((b - a) / DAY); };

  /** "3 months", "2 weeks", "1.5 years" — magnitude only. */
  MR.spanText = function (days) {
    var a = Math.abs(days);
    var plural = function (n, w) { return n + " " + w + (n === 1 ? "" : "s"); };
    if (a === 0) return "0 days";
    if (a < 14) return plural(a, "day");
    if (a < 60) return plural(Math.round(a / 7), "week");
    if (a < 730) return plural(Math.max(2, Math.round(a / 30.44)), "month");
    var y = Math.round((a / 365.25) * 2) / 2;
    return (y % 1 === 0 ? y : y.toFixed(1)) + " years";
  };

  /**
   * Gap sentence relative to an anchor (episode air date):
   *   "3 months before", "about 2 years after", "same day".
   */
  MR.gapText = function (days, approx) {
    if (days === null || days === undefined || isNaN(days)) return "date unknown";
    if (days === 0 && !approx) return "same day";
    return (approx ? "~" : "") + MR.spanText(days) + (days < 0 ? " before" : " after");
  };

  /** relation per the data contract: concurrent = within ~30 days. */
  MR.relationFromDays = function (days) {
    if (days === null || days === undefined || isNaN(days)) return null;
    if (Math.abs(days) <= 30) return "concurrent";
    return days < 0 ? "before" : "after";
  };

  MR.REL = {
    before: { key: "before", short: "BEFORE", glyph: "●", label: "happened BEFORE the episode", legend: "before the episode" },
    concurrent: { key: "concurrent", short: "SAME TIME", glyph: "■", label: "around the same time (within ~30 days)", legend: "around the same time" },
    after: { key: "after", short: "AFTER", glyph: "◆", label: "AFTER the episode (the show got there first)", legend: "after the episode (show got there first)" }
  };

  /* ------------------------------------------------------------ strings */

  MR.plural = function (n, word, many) { return n + " " + (n === 1 ? word : (many || word + "s")); };
  MR.escapeRe = function (s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); };

  /** Debounce for search inputs. */
  MR.debounce = function (fn, ms) {
    var t;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, ms);
    };
  };
})();
