/*
 * js/viz.js — the two date-axis charts plus the shared floating tooltip.
 *
 * Dataviz rules applied (see DESIGN.md §6):
 *  - one date axis only; solid 1px recessive axis/grid
 *  - relation encoded by color AND shape (●before ■same time ◆after), legend always shown
 *  - markers >= 10px with a 2px surface ring; hover + focus tooltips; hit areas >= 24px
 *  - every value is also in a list/table next to the chart (tooltips enhance, never gate)
 *  - all labels via textContent
 */
(function () {
  "use strict";
  var MR = window.MR, h = MR.h, s = MR.s;

  /* ----------------------------------------------------------- tooltip */

  var tip, tipOwner = null;
  function tipEl() {
    if (!tip) tip = document.getElementById("tooltip");
    return tip;
  }
  /**
   * Show the shared tooltip next to an anchor element.
   * content: array of {strong?, text?, muted?} rows or a DOM node.
   */
  MR.showTip = function (anchor, content, opts) {
    var t = tipEl();
    if (!t) return;
    MR.clear(t);
    if (content instanceof Node) t.appendChild(content);
    else content.forEach(function (row) {
      t.appendChild(h("div", { class: "tip-row" + (row.cls ? " " + row.cls : "") },
        row.key ? h("span", { class: "tip-key rel-" + row.key, "aria-hidden": "true", text: MR.REL[row.key] ? MR.REL[row.key].glyph : "" }) : null,
        row.strong ? h("strong", { text: row.strong }) : null,
        row.text ? h("span", { text: (row.strong ? " " : "") + row.text }) : null));
    });
    t.hidden = false;
    tipOwner = anchor;
    var r = anchor.getBoundingClientRect();
    var tw = t.offsetWidth, th = t.offsetHeight;
    var x = r.left + r.width / 2 - tw / 2;
    var y = r.top - th - 10;
    if (opts && opts.below || y < 8) y = r.bottom + 10;
    x = Math.max(8, Math.min(x, window.innerWidth - tw - 8));
    y = Math.max(8, Math.min(y, window.innerHeight - th - 8));
    t.style.left = x + "px";
    t.style.top = y + "px";
  };
  MR.hideTip = function (anchor) {
    var t = tipEl();
    if (!t) return;
    if (anchor && tipOwner && anchor !== tipOwner) return;
    t.hidden = true;
    tipOwner = null;
  };
  MR.tipOwner = function () { return tipOwner; };
  window.addEventListener("scroll", function () { MR.hideTip(); }, { passive: true });

  /* ----------------------------------------------------------- scales */

  /** Draw at the real pixel width of the view so 12px labels stay 12px. */
  function chartWidth(fallback, min) {
    var v = document.getElementById("view");
    var w = v && v.clientWidth ? v.clientWidth - 12 : fallback;
    return Math.max(min, Math.round(w));
  }

  function linear(d0, d1, r0, r1) {
    var k = d1 === d0 ? 0 : (r1 - r0) / (d1 - d0);
    return function (v) { return r0 + (v - d0) * k; };
  }

  /** Clean date ticks: yearly (stepped) for long spans, monthly for short. */
  function dateTicks(t0, t1, maxTicks) {
    var ticks = [];
    var y0 = new Date(t0).getUTCFullYear(), y1 = new Date(t1).getUTCFullYear();
    var years = (t1 - t0) / (365.25 * 864e5);
    if (years >= 2) {
      var steps = [1, 2, 5, 10, 20, 25, 50];
      var step = steps.filter(function (st) { return (y1 - y0) / st <= maxTicks; })[0] || 50;
      for (var y = Math.ceil(y0 / step) * step; y <= y1 + 1; y += step) {
        var t = Date.UTC(y, 0, 1);
        if (t >= t0 && t <= t1) ticks.push({ t: t, label: String(y), major: true });
      }
    } else {
      var months = (t1 - t0) / (30.44 * 864e5);
      var mstep = [1, 2, 3, 6].filter(function (st) { return months / st <= maxTicks; })[0] || 6;
      var d = new Date(t0);
      var cy = d.getUTCFullYear(), cm = d.getUTCMonth() + 1;
      cm = Math.ceil(cm / mstep) * mstep;
      for (var i = 0; i < 60; i++) {
        if (cm > 11) { cy += Math.floor(cm / 12); cm = cm % 12; }
        var tt = Date.UTC(cy, cm, 1);
        if (tt > t1) break;
        if (tt >= t0) ticks.push({ t: tt, label: cm === 0 ? String(cy) : MR.monthName(cm) + (ticks.length === 0 ? " " + cy : ""), major: cm === 0 });
        cm += mstep;
      }
    }
    return ticks;
  }
  MR.dateTicks = dateTicks;

  /** Greedy lane packing: items sorted by x go into the first lane with room. */
  function packLanes(items, gap) {
    var lanes = [];
    items.slice().sort(function (a, b) { return a.x - b.x; }).forEach(function (it) {
      for (var i = 0; i < lanes.length; i++) {
        if (it.x - lanes[i] >= gap) { lanes[i] = it.x; it.lane = i; return; }
      }
      lanes.push(it.x);
      it.lane = lanes.length - 1;
    });
    return lanes.length;
  }

  /** SVG marker shape for a relation, centred at (x, y), size r (radius-ish). */
  function relShape(rel, x, y, r, approx) {
    var cls = "mk rel-" + rel + (approx ? " approx" : "");
    if (rel === "concurrent") return s("rect", { class: cls, x: x - r * 0.9, y: y - r * 0.9, width: r * 1.8, height: r * 1.8, rx: 2 });
    if (rel === "after") return s("path", { class: cls, d: "M" + x + " " + (y - r * 1.2) + " L" + (x + r * 1.2) + " " + y + " L" + x + " " + (y + r * 1.2) + " L" + (x - r * 1.2) + " " + y + " Z" });
    return s("circle", { class: cls, cx: x, cy: y, r: r });
  }
  MR.relShape = relShape;

  /** Small inline legend (HTML) — shape + label, text never colored. */
  MR.relLegend = function (only) {
    return h("ul", { class: "legend", "aria-label": "Legend" },
      MR.RELS.filter(function (k) { return !only || only.indexOf(k) >= 0; }).map(function (k) {
        return h("li", null, h("span", { class: "rel-glyph rel-" + k, "aria-hidden": "true", text: MR.REL[k].glyph }), " " + MR.REL[k].legend);
      }),
      h("li", null, h("span", { class: "air-key", "aria-hidden": "true" }), " episode air date"),
      h("li", { class: "legend-approx" }, h("span", { class: "rel-glyph approx-key", "aria-hidden": "true", text: "○" }), " ~ approximate date (year or month only)")
    );
  };

  /* ------------------------------------------------ mini chart (deep dive) */

  /**
   * One event: the episode air date vs each real-world event, on one date axis.
   * Markers carry numbers that match the list rendered under the chart.
   */
  MR.miniChart = function (E, onPick) {
    var ep = E.ep;
    var pts = E.realWorld.filter(function (r) { return r.pd; });
    var W = chartWidth(760, 320), ML = 24, MR_ = 24;
    var all = pts.map(function (r) { return r.pd.t; });
    if (ep.pd) all.push(ep.pd.t);
    if (!all.length) return null;
    var t0 = Math.min.apply(null, all), t1 = Math.max.apply(null, all);
    var span = t1 - t0;
    var pad = Math.max(span * 0.08, 60 * 864e5);
    t0 -= pad; t1 += pad;
    var x = linear(t0, t1, ML, W - MR_);

    var items = pts.map(function (r) { return { r: r, x: x(r.pd.t) }; });
    var nLanes = Math.max(1, packLanes(items, 26));
    var TOP = 34, LANE = 30;
    var axisY = TOP + nLanes * LANE + 10;
    var H = axisY + 30;

    var svg = s("svg", {
      class: "chart mini-chart", viewBox: "0 0 " + W + " " + H, role: "img",
      "aria-label": "Date axis comparing when " + ep.code + " aired with " + MR.plural(pts.length, "real-world event") + ". Details are listed below the chart.",
      preserveAspectRatio: "xMidYMid meet"
    });

    // Axis + ticks (solid hairlines, recessive)
    var ticks = dateTicks(t0, t1, Math.max(3, Math.floor(W / 90)));
    ticks.forEach(function (tk) {
      var tx = x(tk.t);
      svg.appendChild(s("line", { class: "grid", x1: tx, x2: tx, y1: TOP - 8, y2: axisY }));
      svg.appendChild(s("text", { class: "tick", x: tx, y: axisY + 18, "text-anchor": "middle", text: tk.label }));
    });
    svg.appendChild(s("line", { class: "axis", x1: ML, x2: W - MR_, y1: axisY, y2: axisY }));

    // Episode air date reference line
    if (ep.pd) {
      var ax = x(ep.pd.t);
      var anchor = ax > W * 0.72 ? "end" : ax < W * 0.28 ? "start" : "middle";
      svg.appendChild(s("line", { class: "airline", x1: ax, x2: ax, y1: 20, y2: axisY }));
      svg.appendChild(s("text", { class: "airlabel", x: anchor === "end" ? ax - 6 : anchor === "start" ? ax + 6 : ax, y: 14, "text-anchor": anchor, text: ep.code + " aired · " + MR.fmtDate(ep.pd) }));
    }

    // Markers: stem down to the axis, numbered shape, big transparent hit area.
    items.forEach(function (it) {
      var r = it.r, cy = TOP + it.lane * LANE + 10;
      var g = s("g", { class: "mk-g", tabindex: "0", role: "button", "aria-label": r.n + ". " + r.name + ", " + MR.fmtDate(r.pd) + ", " + MR.gapText(r.days, r.approx) + " the episode" });
      g.appendChild(s("line", { class: "stem rel-" + r.relation, x1: it.x, x2: it.x, y1: cy, y2: axisY }));
      g.appendChild(s("circle", { class: "hit", cx: it.x, cy: cy, r: 14 }));
      g.appendChild(relShape(r.relation, it.x, cy, 10, r.approx));
      g.appendChild(s("text", { class: "mk-num" + (r.approx ? " on-hollow" : ""), x: it.x, y: cy + 4, "text-anchor": "middle", text: String(r.n) }));
      var rows = function () {
        return [
          { strong: MR.fmtDate(r.pd) + (r.approx ? " (approx.)" : ""), text: "" },
          { text: r.name },
          { key: r.relation, text: MR.gapText(r.days, r.approx) + " the episode", cls: "tip-muted" }
        ];
      };
      g.addEventListener("pointerenter", function () { MR.showTip(g, rows()); });
      g.addEventListener("pointerleave", function () { MR.hideTip(g); });
      g.addEventListener("focus", function () { MR.showTip(g, rows()); });
      g.addEventListener("blur", function () { MR.hideTip(g); });
      var pick = function () { if (onPick) onPick(r); };
      g.addEventListener("click", pick);
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      svg.appendChild(g);
    });
    return svg;
  };

  /* --------------------------------------------- reality vs fiction chart */

  /**
   * Overview strip. lanes: FICTION (episode air-date ticks) and REALITY
   * (real-world events, beeswarm stacked). Uses a nearest-point hover layer
   * so dense clusters are still easy to inspect; the log below is the table view.
   *   opts: { episodes, real, seasons, t0, t1, onPick(item) }
   */
  MR.realityChart = function (opts) {
    var W = chartWidth(1000, 680), ML = 86, MR_ = 18;
    var x = linear(opts.t0, opts.t1, ML, W - MR_);
    var eps = opts.episodes.filter(function (e) { return e.pd && e.pd.t >= opts.t0 && e.pd.t <= opts.t1; });
    var real = opts.real.filter(function (r) { return r.pd && r.pd.t >= opts.t0 && r.pd.t <= opts.t1; });

    var items = real.map(function (r) { return { r: r, x: x(r.pd.t) }; });
    var nLanes = Math.max(1, packLanes(items, 13));
    var LANE = 13;
    var FY = 40;                  // fiction lane centre
    var RY0 = 92;                 // first reality lane
    var axisY = RY0 + nLanes * LANE + 12;
    var H = axisY + 30;

    var svg = s("svg", {
      class: "chart reality-chart", viewBox: "0 0 " + W + " " + H, role: "img",
      "aria-label": "Timeline of " + MR.plural(eps.length, "episode air date") + " and " + MR.plural(real.length, "real-world event") + ". The full list is in the log below."
    });

    // Season air windows as faint bands so the reader can orient.
    (opts.seasons || []).forEach(function (S) {
      if (!S.firstAir || !S.lastAir) return;
      var a = Math.max(x(S.firstAir.t), ML), b = Math.min(x(S.lastAir.t), W - MR_);
      if (b < ML || a > W - MR_) return;
      svg.appendChild(s("rect", { class: "season-band", x: a - 2, y: 18, width: Math.max(4, b - a + 4), height: axisY - 18 }));
      svg.appendChild(s("text", { class: "season-label", x: (a + b) / 2, y: 12, "text-anchor": "middle", text: "S" + S.season }));
    });

    // Gridlines + ticks
    dateTicks(opts.t0, opts.t1, Math.max(6, Math.floor(W / 80))).forEach(function (tk) {
      var tx = x(tk.t);
      svg.appendChild(s("line", { class: "grid", x1: tx, x2: tx, y1: 22, y2: axisY }));
      svg.appendChild(s("text", { class: "tick", x: tx, y: axisY + 18, "text-anchor": "middle", text: tk.label }));
    });
    svg.appendChild(s("line", { class: "axis", x1: ML, x2: W - MR_, y1: axisY, y2: axisY }));

    // Lane labels (text tokens, not data colours)
    svg.appendChild(s("text", { class: "lane-label", x: 8, y: FY + 4, text: "FICTION" }));
    svg.appendChild(s("text", { class: "lane-label", x: 8, y: RY0 + 4, text: "REALITY" }));
    svg.appendChild(s("line", { class: "lane-rule", x1: ML, x2: W - MR_, y1: (FY + RY0) / 2 + 6, y2: (FY + RY0) / 2 + 6 }));

    // Fiction: episode ticks
    var hover = [];
    eps.forEach(function (ep) {
      var ex = x(ep.pd.t);
      svg.appendChild(s("line", { class: "ep-tick" + (ep.events.length ? "" : " empty"), x1: ex, x2: ex, y1: FY - 11, y2: FY + 11 }));
      hover.push({ kind: "ep", x: ex, y: FY, ep: ep });
    });

    // Reality: relation-shaped markers
    items.forEach(function (it) {
      var cy = RY0 + it.lane * LANE;
      var rel = opts.linkOf(it.r).relation;
      svg.appendChild(relShape(rel, it.x, cy, 5, it.r.approx));
      hover.push({ kind: "real", x: it.x, y: cy, r: it.r });
    });

    // Highlight ring follows the nearest point
    var ring = s("circle", { class: "hover-ring", r: 9, cx: -50, cy: -50 });
    svg.appendChild(ring);
    var hitLayer = s("rect", { class: "hit-layer", x: 0, y: 0, width: W, height: H });
    svg.appendChild(hitLayer);

    var current = null;
    function nearest(evt) {
      var pt = svg.createSVGPoint();
      pt.x = evt.clientX; pt.y = evt.clientY;
      var ctm = svg.getScreenCTM();
      if (!ctm) return null;
      var p = pt.matrixTransform(ctm.inverse());
      var best = null, bd = Infinity;
      hover.forEach(function (it) {
        var dx = it.x - p.x, dy = (it.y - p.y) * 1.6; // favour same lane
        var d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = it; }
      });
      return bd < 40 * 40 ? best : null;
    }
    function rowsFor(it) {
      if (it.kind === "ep") {
        return [
          { strong: MR.fmtDate(it.ep.pd), text: "· " + it.ep.code + " aired" },
          { text: it.ep.title },
          { text: MR.plural(it.ep.events.length, "attack") + " logged", cls: "tip-muted" }
        ];
      }
      var l = opts.linkOf(it.r);
      return [
        { strong: MR.fmtDate(it.r.pd) + (it.r.approx ? " (approx.)" : ""), text: "" },
        { text: it.r.name },
        { key: l.relation, text: MR.gapText(l.days, it.r.approx) + " " + l.event.ep.code, cls: "tip-muted" }
      ];
    }
    hitLayer.addEventListener("pointermove", function (evt) {
      var it = nearest(evt);
      if (it === current) return;
      current = it;
      if (!it) { ring.setAttribute("cx", -50); MR.hideTip(ring); hitLayer.style.cursor = "default"; return; }
      ring.setAttribute("cx", it.x); ring.setAttribute("cy", it.y);
      hitLayer.style.cursor = "pointer";
      MR.showTip(ring, rowsFor(it));
    });
    // Touch has no hover, so the first tap previews a point and a second tap opens it.
    var touch = false, armed = null;
    hitLayer.addEventListener("pointerdown", function (evt) { touch = evt.pointerType !== "mouse"; });
    hitLayer.addEventListener("pointerleave", function () { current = null; ring.setAttribute("cx", -50); MR.hideTip(ring); });
    hitLayer.addEventListener("click", function (evt) {
      var it = nearest(evt);
      if (touch && it !== armed) {
        armed = it;
        if (!it) return;
        ring.setAttribute("cx", it.x); ring.setAttribute("cy", it.y);
        MR.showTip(ring, rowsFor(it).concat([{ text: "tap again to open", cls: "tip-muted" }]));
        return;
      }
      if (it && opts.onPick) opts.onPick(it);
    });
    return svg;
  };
})();
