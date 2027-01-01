/*
 * js/views.js — renders each route into #view.
 *   timeline  (#/, #/all, #/s1, #/s1/e3)
 *   event     (#/event/<id>)
 *   reality   (#/reality)
 *   glossary  (#/glossary, #/glossary/<term>)
 *   help      (#/help)
 * Views read MR.model / MR.state and call MR.go(), MR.runCommand(), MR.rerender().
 */
(function () {
  "use strict";
  var MR = window.MR, h = MR.h;

  var REALISM = ["", "pure Hollywood", "a big stretch", "plausible-ish", "realistic", "spot on"];
  var DIFF_LABEL = { beginner: "beginner", intermediate: "intermediate", advanced: "advanced" };

  /* ------------------------------------------------------ small pieces */

  function pageHead(cmd, title, intro) {
    return h("header", { class: "page-head" },
      h("p", { class: "cmdline", "aria-hidden": "true" }, h("span", { class: "ps1", text: MR.ps1() }), " " + cmd),
      h("h1", { tabindex: "-1", class: "page-title", text: title }),
      intro ? h("p", { class: "intro prose", text: intro }) : null);
  }

  function diffBadge(d) {
    if (!d) return h("span", { class: "badge diff diff-none", text: "unrated" });
    var bars = d === "beginner" ? "▮▯▯" : d === "intermediate" ? "▮▮▯" : "▮▮▮";
    return h("span", { class: "badge diff diff-" + d, title: "Concept difficulty: " + d },
      h("span", { "aria-hidden": "true", class: "diff-bars", text: bars }), " " + DIFF_LABEL[d]);
  }

  function catTag(c, asButton) {
    if (!asButton) return h("span", { class: "tag", text: c });
    return h("button", {
      type: "button", class: "tag tag-btn", title: "Show only " + c + " events",
      onclick: function (e) { e.preventDefault(); e.stopPropagation(); MR.state.filters.cats = [c]; MR.go("#/" + (MR.state.season || "all")); }
    }, c);
  }

  function realismMeter(score, compact) {
    var cells = [];
    for (var i = 1; i <= 5; i++) cells.push(h("span", { class: "cell" + (score && i <= score ? " on lvl-" + score : "") }));
    var label = score ? score + "/5 " + REALISM[score] : "not rated";
    return h("span", { class: "meter" + (compact ? " compact" : ""), role: "img", "aria-label": "Realism " + label },
      h("span", { class: "cells", "aria-hidden": "true" }, cells),
      h("span", { class: "meter-label", "aria-hidden": "true", text: compact ? (score ? score + "/5" : "–") : label }));
  }

  function relCounts(list) {
    var c = { before: 0, concurrent: 0, after: 0 };
    list.forEach(function (r) { c[r.relation] = (c[r.relation] || 0) + 1; });
    return c;
  }
  function relSummary(E) {
    if (!E.realWorld.length) return null;
    var c = relCounts(E.realWorld);
    return h("span", { class: "rel-summary", title: "Real-world parallels" },
      h("span", { class: "rs-label", text: "IRL:" }),
      MR.RELS.filter(function (k) { return c[k]; }).map(function (k) {
        return h("span", { class: "rs-item" },
          h("span", { class: "rel-glyph rel-" + k, "aria-hidden": "true", text: MR.REL[k].glyph }),
          " " + c[k] + " " + (k === "concurrent" ? "same time" : k));
      }));
  }

  /** A source list (only http(s) URLs become links). */
  function sourceList(sources) {
    if (!sources.length) return h("p", { class: "muted", text: "No sources listed yet." });
    return h("ul", { class: "sources" }, sources.map(function (s) {
      return h("li", null, s.url
        ? h("a", { href: s.url, target: "_blank", rel: "noopener noreferrer" }, s.title, h("span", { class: "ext", "aria-hidden": "true", text: " ↗" }), h("span", { class: "sr-only", text: " (opens in new tab)" }))
        : h("span", { text: s.title }));
    }));
  }

  /** Glossary term button with hover/focus/tap tooltip. */
  function termButton(text, definition) {
    var b = h("button", { type: "button", class: "term", "aria-expanded": "false" }, text);
    var rows = function () { return [{ strong: text }, { text: definition || "No definition yet.", cls: "tip-def" }]; };
    var pinned = false;
    b.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") MR.showTip(b, rows()); });
    b.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse" && !pinned) MR.hideTip(b); });
    b.addEventListener("focus", function () { MR.showTip(b, rows()); });
    b.addEventListener("blur", function () { pinned = false; b.setAttribute("aria-expanded", "false"); MR.hideTip(b); });
    b.addEventListener("click", function () {
      pinned = !(pinned && MR.tipOwner() === b);
      b.setAttribute("aria-expanded", String(pinned));
      if (pinned) MR.showTip(b, rows()); else MR.hideTip(b);
    });
    return b;
  }

  /**
   * Turn plain text into nodes where glossary terms become term buttons
   * (first occurrence of each term only, so prose stays readable).
   */
  function linkTerms(text, terms) {
    if (!text) return [];
    var list = terms.filter(function (g) { return g.term.length > 1; })
      .sort(function (a, b) { return b.term.length - a.term.length; });
    if (!list.length) return [text];
    var re;
    try {
      re = new RegExp("(?<![A-Za-z0-9])(" + list.map(function (g) { return MR.escapeRe(g.term); }).join("|") + ")(?![A-Za-z0-9])", "gi");
    } catch (e) { return [text]; } // very old engines without lookbehind
    var out = [], last = 0, used = {}, m;
    while ((m = re.exec(text))) {
      var k = m[1].toLowerCase();
      if (used[k]) continue;
      used[k] = true;
      var g = list.filter(function (x) { return x.term.toLowerCase() === k; })[0];
      out.push(text.slice(last, m.index));
      out.push(termButton(m[1], g.definition || (g.definitions && g.definitions[0])));
      last = m.index + m[1].length;
    }
    out.push(text.slice(last));
    return out;
  }

  /** Spoiler gate for the "what happens" text. */
  function spoilerGate(E, content) {
    var open = MR.state.spoilers || MR.state.revealed.indexOf(E.season) >= 0;
    if (open) return h("div", { class: "spoiler-open" }, content);
    return h("div", { class: "spoiler-gate" },
      h("p", null, h("span", { class: "warn", "aria-hidden": "true", text: "⚠ " }), h("strong", { text: "Spoiler: " }),
        "this describes what happens in " + E.ep.code + ". The plot details are hidden."),
      h("div", { class: "btn-row" },
        h("button", { type: "button", class: "btn", onclick: function () { MR.state.revealed.push(E.season); MR.rerender({ keepScroll: true }); } },
          "[ reveal season " + E.season + " story ]"),
        h("button", { type: "button", class: "btn btn-ghost", onclick: function () { MR.setSpoilers(true); } }, "[ spoiler mode: on for everything ]")));
  }

  function section(id, title, body, extraCls) {
    return h("section", { class: "dd-section " + (extraCls || ""), "aria-labelledby": "h-" + id },
      h("h2", { id: "h-" + id, class: "sec-title" }, h("span", { class: "hash", "aria-hidden": "true", text: "## " }), title),
      body);
  }

  /* =================================================== TIMELINE VIEW */

  function matches(E, f) {
    if (f.diff !== "all" && E.difficulty !== f.diff) return false;
    if (f.cats.length && !E.categories.some(function (c) { return f.cats.indexOf(c) >= 0; })) return false;
    if (f.q) {
      var words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
      for (var i = 0; i < words.length; i++) if (E._hay.indexOf(words[i]) < 0) return false;
    }
    return true;
  }
  MR.matchesFilters = matches;

  function eventCard(E) {
    return h("li", { class: "ev" },
      h("a", { class: "card", href: "#/event/" + E.id, id: "card-" + E.id },
        h("div", { class: "card-top" },
          h("span", { class: "ev-order", text: "#" + (E.order < 10 ? "0" : "") + E.order }),
          h("span", { class: "tags" }, E.categories.slice(0, 3).map(function (c) { return catTag(c); }),
            E.categories.length > 3 ? h("span", { class: "tag more", text: "+" + (E.categories.length - 3) }) : null),
          diffBadge(E.difficulty)),
        h("h4", { class: "card-title", text: E.title }),
        E.summary ? h("p", { class: "card-sum prose", text: E.summary }) : null,
        h("div", { class: "card-foot" },
          h("span", { class: "rf" }, h("span", { class: "rf-label", text: "realism " }), realismMeter(E.realism.score, true)),
          relSummary(E),
          E.storyPd ? h("span", { class: "story-date", text: "in-story " + MR.isoDate(E.storyPd) }) : null,
          h("span", { class: "open-hint", "aria-hidden": "true", text: "open →" }))));
  }

  function episodeNode(ep, f) {
    var shown = ep.events.filter(function (E) { return matches(E, f); });
    var filtered = shown.length !== ep.events.length;
    var li = h("li", { class: "ep" + (ep.events.length ? "" : " ep-empty") + (filtered && !shown.length ? " ep-nomatch" : ""), id: "ep-" + ep.key, tabindex: "-1" },
      h("div", { class: "ep-marker" },
        h("span", { class: "node", "aria-hidden": "true" }),
        h("h3", { class: "ep-head" },
          h("a", { href: "#/s" + ep.season + "/e" + ep.number, class: "ep-code", text: ep.code }),
          h("span", { class: "ep-title", text: ep.title })),
        h("p", { class: "ep-meta" },
          h("span", { text: ep.pd ? "aired " + MR.fmtDate(ep.pd) : "air date unknown" }),
          h("span", { class: "sep", "aria-hidden": "true", text: " · " }),
          h("span", { text: ep.events.length ? (filtered ? shown.length + " of " : "") + MR.plural(ep.events.length, "attack") : "no attacks logged" }))));
    if (shown.length) li.appendChild(h("ol", { class: "events", "aria-label": ep.code + " events" }, shown.map(eventCard)));
    return li;
  }

  MR.views = {};

  MR.views.timeline = function (root, params) {
    var model = MR.model, st = MR.state, f = st.filters;
    var seasonKey = params.season; // "all" | number
    st.season = seasonKey === "all" ? "all" : "s" + seasonKey;
    var seasons = seasonKey === "all" ? model.seasons : model.seasons.filter(function (S) { return S.season === seasonKey; });
    if (!seasons.length) return MR.views.notFound(root, { what: "season " + seasonKey });

    var title = seasonKey === "all" ? "The full story, hack by hack" : "The story, hack by hack";
    root.appendChild(pageHead("ls --story-order ~/" + (seasonKey === "all" ? "" : "s" + seasonKey),
      title,
      "Every hack in Mr. Robot, in story order. Episodes are the big markers, attacks hang underneath. Open any card for a beginner-friendly breakdown and its real-world twins."));

    // Season switcher
    root.appendChild(h("nav", { class: "season-tabs", "aria-label": "Seasons" },
      model.seasons.map(function (S) {
        var cur = seasonKey === S.season;
        return h("a", { href: "#/s" + S.season, class: "stab" + (cur ? " active" : ""), "aria-current": cur ? "page" : null },
          h("span", { class: "stab-n", text: "S" + S.season }), h("span", { class: "stab-y", text: S.year || "" }));
      }),
      h("a", { href: "#/all", class: "stab" + (seasonKey === "all" ? " active" : ""), "aria-current": seasonKey === "all" ? "page" : null },
        h("span", { class: "stab-n", text: "ALL" }), h("span", { class: "stab-y", text: MR.plural(model.seasons.length, "season") }))));

    // Filter row (scopes everything below it)
    var count = h("p", { class: "result-count", "aria-live": "polite" });
    var list = h("div", { class: "timeline-list" });
    var search = h("input", {
      type: "search", id: "tl-search", class: "input", placeholder: "grep: tor, ddos, raspberry pi…",
      value: f.q, "aria-label": "Search events", autocomplete: "off", spellcheck: "false"
    });
    search.addEventListener("input", MR.debounce(function () { f.q = search.value.trim(); renderList(); }, 120));

    var diffRow = h("div", { class: "seg", role: "group", "aria-label": "Difficulty" },
      ["all"].concat(MR.DIFFS).map(function (d) {
        var b = h("button", { type: "button", class: "seg-btn", "aria-pressed": String(f.diff === d), text: d });
        b.addEventListener("click", function () { f.diff = d; syncControls(); renderList(); });
        return b;
      }));

    var chips = h("div", { class: "chips", role: "group", "aria-label": "Categories" },
      model.categories.map(function (c) {
        var b = h("button", { type: "button", class: "chip", "aria-pressed": String(f.cats.indexOf(c.name) >= 0), dataset: { cat: c.name } },
          c.name, h("span", { class: "chip-n", text: " " + c.count }));
        b.addEventListener("click", function () {
          var i = f.cats.indexOf(c.name);
          if (i >= 0) f.cats.splice(i, 1); else f.cats.push(c.name);
          syncControls(); renderList();
        });
        return b;
      }));
    var clearBtn = h("button", { type: "button", class: "btn btn-ghost btn-sm", onclick: function () {
      f.cats = []; f.diff = "all"; f.q = ""; search.value = ""; syncControls(); renderList();
    } }, "[ clear filters ]");

    function syncControls() {
      Array.prototype.forEach.call(diffRow.children, function (b) { b.setAttribute("aria-pressed", String(b.textContent === f.diff)); });
      Array.prototype.forEach.call(chips.children, function (b) { b.setAttribute("aria-pressed", String(f.cats.indexOf(b.dataset.cat) >= 0)); });
      clearBtn.hidden = !(f.cats.length || f.diff !== "all" || f.q);
    }

    var showChips = st.showAllChips || model.categories.length <= 10;
    var moreChips = h("button", { type: "button", class: "btn btn-ghost btn-sm chips-more", "aria-expanded": String(showChips), onclick: function () {
      st.showAllChips = !st.showAllChips;
      chips.classList.toggle("collapsed", !st.showAllChips);
      moreChips.setAttribute("aria-expanded", String(st.showAllChips));
      moreChips.textContent = st.showAllChips ? "[ fewer ]" : "[ all " + model.categories.length + " categories ]";
    } }, showChips ? "[ fewer ]" : "[ all " + model.categories.length + " categories ]");
    if (model.categories.length <= 10) moreChips.hidden = true;
    chips.classList.toggle("collapsed", !showChips);

    root.appendChild(h("div", { class: "filters", role: "search" },
      h("div", { class: "filter-line" },
        h("label", { class: "prompt-label", for: "tl-search" }, h("span", { "aria-hidden": "true", text: "$ grep " }), h("span", { class: "sr-only", text: "Search" })),
        search, diffRow),
      h("div", { class: "filter-line" }, chips, moreChips),
      h("div", { class: "filter-line filter-status" }, count, clearBtn)));
    syncControls();

    root.appendChild(list);

    function renderList() {
      MR.clear(list);
      var total = 0, shown = 0;
      seasons.forEach(function (S) {
        var block = h("section", { class: "season-block", "aria-label": S.title });
        var sReal = S.events.reduce(function (n, E) { return n + E.realWorld.length; }, 0);
        if (seasons.length > 1 || true) {
          block.appendChild(h("div", { class: "season-head" },
            h("h2", null, h("span", { class: "hash", "aria-hidden": "true", text: "▌" }), S.title + (S.year ? " · " + S.year : "")),
            h("p", { class: "season-stats" },
              MR.plural(S.episodes.length, "episode") + " · " + MR.plural(S.events.length, "attack") + " logged · " + MR.plural(sReal, "real-world link"))));
        }
        block.appendChild(h("ol", { class: "rail" }, S.episodes.map(function (ep) { return episodeNode(ep, f); })));
        total += S.events.length;
        shown += S.events.filter(function (E) { return matches(E, f); }).length;
        list.appendChild(block);
      });
      if (!total) list.appendChild(h("p", { class: "empty-state", text: "No events in the data yet. The research team is still on it." }));
      else if (!shown) list.appendChild(h("div", { class: "empty-state" },
        h("p", { text: "> 0 results. Nothing matches those filters." }),
        h("button", { type: "button", class: "btn", onclick: function () { clearBtn.click(); } }, "[ clear filters ]")));
      count.textContent = "showing " + shown + " of " + MR.plural(total, "attack");
    }
    renderList();

    // Deep link to an episode: scroll + flash.
    if (params.episode) {
      var target = document.getElementById("ep-s" + seasonKey + "e" + params.episode);
      if (target) {
        requestAnimationFrame(function () {
          target.scrollIntoView({ block: "start", behavior: MR.prefersReducedMotion() ? "auto" : "smooth" });
          target.classList.add("flash");
          target.focus({ preventScroll: true });
        });
      }
    }
  };

  /* ====================================================== EVENT VIEW */

  MR.views.event = function (root, params) {
    var E = MR.model.byId[params.id];
    if (!E) return MR.views.notFound(root, { what: "event " + params.id });
    var ep = E.ep;
    MR.state.season = "s" + E.season;
    var all = MR.model.events, prev = all[E.idx - 1], next = all[E.idx + 1];

    root.appendChild(h("nav", { class: "crumbs", "aria-label": "Breadcrumb" },
      h("a", { href: "#/", text: "~" }), h("span", { "aria-hidden": "true", text: "/" }),
      h("a", { href: "#/s" + E.season, text: "s" + E.season }), h("span", { "aria-hidden": "true", text: "/" }),
      h("a", { href: "#/s" + E.season + "/e" + ep.number, text: ep.code.toLowerCase() }), h("span", { "aria-hidden": "true", text: "/" }),
      h("span", { "aria-current": "page", text: E.id })));

    root.appendChild(h("header", { class: "dd-head" },
      h("p", { class: "dd-ep" },
        h("a", { href: "#/s" + E.season + "/e" + ep.number, class: "ep-code", text: ep.code }),
        h("span", { class: "ep-title", text: " " + ep.title }),
        h("span", { class: "muted", text: ep.pd ? "  · aired " + MR.fmtDate(ep.pd) : "" })),
      h("h1", { class: "page-title", tabindex: "-1", text: E.title }),
      h("div", { class: "dd-tags" },
        E.categories.map(function (c) { return catTag(c, true); }),
        diffBadge(E.difficulty),
        E.storyPd ? h("span", { class: "badge", text: "in-story date: " + MR.fmtDate(E.storyPd) }) : h("span", { class: "badge badge-dim", text: "in-story date: unknown" })),
      E.summary ? h("p", { class: "lead prose", text: E.summary }) : null));

    var terms = E.glossary.concat(MR.model.glossary.filter(function (G) {
      return !E.glossary.some(function (g) { return g.term.toLowerCase() === G.term.toLowerCase(); });
    }));

    // Main column
    var main = h("div", { class: "dd-main" },
      section("story", "What happens", spoilerGate(E, E.story ? h("p", { class: "prose", text: E.story }) : h("p", { class: "muted", text: "No story notes yet." }))),
      section("how", "How it works (for beginners)",
        E.howItWorks ? h("p", { class: "prose" }, linkTerms(E.howItWorks, terms)) : h("p", { class: "muted", text: "Explanation coming soon." })),
      section("screen", "On screen",
        E.onScreen.length
          ? h("div", { class: "term-window" },
              h("div", { class: "tw-bar", "aria-hidden": "true" }, h("span", { class: "dots" }, "● ● ●"), h("span", { text: " " + ep.code.toLowerCase() + " — screen capture" })),
              h("ul", { class: "tw-lines", "aria-label": "Tools and commands visible in the episode" },
                E.onScreen.map(function (line) { return h("li", null, h("span", { class: "tw-ps", "aria-hidden": "true", text: "$ " }), h("code", { text: line })); }),
                h("li", { class: "tw-cursor", "aria-hidden": "true" }, h("span", { class: "tw-ps", text: "$ " }), h("span", { class: "cursor" }))))
          : h("p", { class: "muted", text: "No specific tools were logged for this scene." })),
      section("defense", "How to protect yourself", E.defense ? h("p", { class: "prose defense", text: E.defense }) : h("p", { class: "muted", text: "No tips yet." }))
    );

    // Side column
    var side = h("aside", { class: "dd-side", "aria-label": "Quick facts" },
      section("realism", "Realism meter",
        h("div", null, realismMeter(E.realism.score),
          E.realism.note ? h("p", { class: "prose small", text: E.realism.note }) : null), "card-ish"),
      section("glossary", "Glossary",
        E.glossary.length ? h("dl", { class: "mini-gloss" }, E.glossary.map(function (g) {
          return [h("dt", null, h("a", { href: "#/glossary/" + MR.slug(g.term), text: g.term })), h("dd", { class: "prose small", text: g.definition })];
        })) : h("p", { class: "muted", text: "No new terms here." }), "card-ish"));

    root.appendChild(h("div", { class: "dd-grid" }, main, side));

    // Real-world correlation (full width): legend → chart → numbered list (table view)
    var rw = E.realWorld;
    var listEl = h("ol", { class: "rw-list" }, rw.map(function (r) {
      var rel = MR.REL[r.relation];
      return h("li", { class: "rw-item", id: "rw-" + E.id + "-" + r.n },
        h("div", { class: "rw-top" },
          h("span", { class: "rw-num", "aria-hidden": "true", text: r.n }),
          h("span", { class: "rel-badge" },
            h("span", { class: "rel-glyph rel-" + r.relation, "aria-hidden": "true", text: rel.glyph }), " " + rel.short),
          h("span", { class: "rw-gap", text: r.days !== null ? MR.gapText(r.days, r.approx) + " the episode" : "" })),
        h("h3", { class: "rw-name" }, r.name,
          h("span", { class: "rw-date", text: " · " + (r.pd ? MR.fmtDate(r.pd) + (r.approx ? " (approx.)" : "") : "date unknown") })),
        h("p", { class: "rel-sentence small", text: rel.label + "." }),
        r.description ? h("p", { class: "prose", text: r.description }) : null,
        r.sources.length ? sourceList(r.sources) : null);
    }));
    var chart = rw.length ? MR.miniChart(E, function (r) {
      var el = document.getElementById("rw-" + E.id + "-" + r.n);
      if (el) { el.scrollIntoView({ block: "nearest", behavior: MR.prefersReducedMotion() ? "auto" : "smooth" }); el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
    }) : null;
    var present = MR.RELS.filter(function (k) { return rw.some(function (r) { return r.relation === k; }); });
    root.appendChild(section("real", "Real-world parallels",
      rw.length
        ? h("div", null,
            h("p", { class: "prose small muted-2", text: "Where real events sit on the calendar compared with when this episode aired. The numbers on the chart match the list below." }),
            MR.relLegend(present),
            h("div", { class: "chart-wrap" }, chart),
            listEl)
        : h("p", { class: "muted", text: "No real-world parallels logged for this one yet." }), "full"));

    root.appendChild(section("sources", "Sources", sourceList(E.sources), "full"));

    // Prev / next in story order
    root.appendChild(h("nav", { class: "pager", "aria-label": "Previous and next event" },
      prev ? h("a", { href: "#/event/" + prev.id, class: "pg prev", rel: "prev" }, h("span", { class: "pg-dir", text: "← prev · " + prev.ep.code }), h("span", { class: "pg-t", text: prev.title })) : h("span"),
      h("a", { href: "#/s" + E.season + "/e" + ep.number, class: "pg up" }, h("span", { class: "pg-dir", text: "↑ back to" }), h("span", { class: "pg-t", text: "timeline" })),
      next ? h("a", { href: "#/event/" + next.id, class: "pg next", rel: "next" }, h("span", { class: "pg-dir", text: "next · " + next.ep.code + " →" }), h("span", { class: "pg-t", text: next.title })) : h("span")));
  };

  /* ==================================================== REALITY VIEW */

  MR.views.reality = function (root) {
    var model = MR.model, rs = MR.state.reality;
    root.appendChild(pageHead("diff --fiction --reality",
      "Reality vs Fiction",
      "Every episode air date and every real-world hack on one calendar. Blue dots happened before the show used the idea. Pink diamonds came after, which means the show got there first."));

    var allEps = [];
    model.seasons.forEach(function (S) { allEps = allEps.concat(S.episodes); });
    var dated = model.realWorld.filter(function (r) { return r.pd; });
    var allT = dated.map(function (r) { return r.pd.t; }).concat(allEps.filter(function (e) { return e.pd; }).map(function (e) { return e.pd.t; }));
    if (!allT.length) { root.appendChild(h("p", { class: "empty-state", text: "No dated events to plot yet." })); return; }
    var minT = Math.min.apply(null, allT), maxT = Math.max.apply(null, allT);
    var RANGES = {
      all: { label: "all time", t0: Date.UTC(new Date(minT).getUTCFullYear(), 0, 1), t1: Date.UTC(new Date(maxT).getUTCFullYear() + 1, 0, 1) },
      decade: { label: "2010–2020", t0: Date.UTC(2010, 0, 1), t1: Date.UTC(2021, 0, 1) },
      show: { label: "show era 2014–2020", t0: Date.UTC(2014, 0, 1), t1: Date.UTC(2020, 6, 1) }
    };
    if (!RANGES[rs.range]) rs.range = "decade";

    var chartBox = h("div", { class: "chart-wrap scroll-x", tabindex: "0", role: "region", "aria-label": "Chart of episodes and real events, scrolls sideways on small screens" });
    var logBox = h("div", { class: "log" });
    var status = h("p", { class: "result-count", "aria-live": "polite" });

    var rangeSeg = h("div", { class: "seg", role: "group", "aria-label": "Date range" },
      Object.keys(RANGES).map(function (k) {
        var b = h("button", { type: "button", class: "seg-btn", "aria-pressed": String(rs.range === k), text: RANGES[k].label, dataset: { k: k } });
        b.addEventListener("click", function () { rs.range = k; sync(); draw(); });
        return b;
      }));
    var typeSeg = h("div", { class: "seg", role: "group", "aria-label": "Show" },
      [["both", "both"], ["ep", "episodes"], ["irl", "real events"]].map(function (p) {
        var b = h("button", { type: "button", class: "seg-btn", "aria-pressed": String(rs.type === p[0]), text: p[1], dataset: { k: p[0] } });
        b.addEventListener("click", function () { rs.type = p[0]; sync(); draw(); });
        return b;
      }));
    var counts = { before: 0, concurrent: 0, after: 0 };
    // An incident can be "after" one episode and "before" a later one: count it under each.
    model.realWorld.forEach(function (r) {
      MR.RELS.forEach(function (k) { if (r.links.some(function (l) { return l.relation === k; })) counts[k]++; });
    });
    var relChips = h("div", { class: "chips", role: "group", "aria-label": "Relation to the episode" },
      MR.RELS.map(function (k) {
        var b = h("button", { type: "button", class: "chip", "aria-pressed": String(rs.rels.indexOf(k) >= 0), dataset: { k: k } },
          h("span", { class: "rel-glyph rel-" + k, "aria-hidden": "true", text: MR.REL[k].glyph }), " " + MR.REL[k].legend, h("span", { class: "chip-n", text: " " + counts[k] }));
        b.addEventListener("click", function () {
          var i = rs.rels.indexOf(k);
          if (i >= 0) rs.rels.splice(i, 1); else rs.rels.push(k);
          sync(); draw();
        });
        return b;
      }));
    var search = h("input", { type: "search", class: "input", placeholder: "grep: sony, wannacry…", value: rs.q, "aria-label": "Search real-world events", autocomplete: "off", spellcheck: "false" });
    search.addEventListener("input", MR.debounce(function () { rs.q = search.value.trim().toLowerCase(); draw(); }, 120));

    function sync() {
      Array.prototype.forEach.call(rangeSeg.children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.k === rs.range)); });
      Array.prototype.forEach.call(typeSeg.children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.k === rs.type)); });
      Array.prototype.forEach.call(relChips.children, function (b) { b.setAttribute("aria-pressed", String(rs.rels.indexOf(b.dataset.k) >= 0)); });
    }

    root.appendChild(h("div", { class: "filters", role: "search" },
      h("div", { class: "filter-line" }, h("span", { class: "flabel", text: "range" }), rangeSeg, h("span", { class: "flabel", text: "show" }), typeSeg),
      h("div", { class: "filter-line" }, relChips),
      h("div", { class: "filter-line" }, h("span", { class: "prompt-label", "aria-hidden": "true", text: "$ grep " }), search, status)));
    root.appendChild(MR.relLegend());
    root.appendChild(h("p", { class: "swipe-hint small muted-2", "aria-hidden": "true", text: "← swipe the chart · tap a point →" }));
    root.appendChild(chartBox);
    root.appendChild(h("h2", { class: "sec-title log-title" }, h("span", { class: "hash", "aria-hidden": "true", text: "## " }), "Chronological log"));
    root.appendChild(h("p", { class: "small muted-2 prose", text: "The chart above as a list. Expand any real-world event for the full story and sources." }));
    root.appendChild(logBox);

    /** First linked episode that passes the relation filter; it drives the marker, gap and text. */
    function mainLink(r) {
      return r.links.filter(function (l) { return rs.rels.indexOf(l.relation) >= 0; })[0];
    }

    function draw() {
      var R = RANGES[rs.range];
      var q = rs.q;
      var real = rs.type === "ep" ? [] : model.realWorld.filter(function (r) {
        if (!mainLink(r)) return false;
        if (q && (r.name + " " + r.links.map(function (l) { return l.event.title + " " + l.description; }).join(" ")).toLowerCase().indexOf(q) < 0) return false;
        return !r.pd || (r.pd.t >= R.t0 && r.pd.t <= R.t1);
      });
      var eps = rs.type === "irl" ? [] : allEps.filter(function (e) {
        if (q && (e.code + " " + e.title).toLowerCase().indexOf(q) < 0) return false;
        return e.pd && e.pd.t >= R.t0 && e.pd.t <= R.t1;
      });

      MR.clear(chartBox);
      chartBox.appendChild(MR.realityChart({
        episodes: eps, real: real, linkOf: mainLink, seasons: model.seasons, t0: R.t0, t1: R.t1,
        onPick: function (it) {
          if (it.kind === "ep") MR.go("#/s" + it.ep.season + "/e" + it.ep.number);
          else MR.go("#/event/" + mainLink(it.r).event.id);
        }
      }));
      // On phones the chart is wider than the screen: bring the first search hit into view.
      var hit = q && chartBox.querySelector(".mk");
      if (hit) chartBox.scrollLeft += hit.getBoundingClientRect().left - chartBox.getBoundingClientRect().left - chartBox.clientWidth / 2;
      status.textContent = MR.plural(eps.length, "episode") + " · " + MR.plural(real.length, "real-world event");

      // Log: interleave by date, group by year
      var rows = eps.map(function (e) { return { t: e.pd.t, kind: "ep", ep: e }; })
        .concat(real.map(function (r) { return { t: r.pd ? r.pd.t : Infinity, kind: "irl", r: r }; }))
        .sort(function (a, b) { return a.t - b.t || (a.kind === "irl" ? -1 : 1); });
      MR.clear(logBox);
      if (!rows.length) { logBox.appendChild(h("p", { class: "empty-state", text: "> nothing in this range / filter." })); return; }
      var year = null, ol = null;
      rows.forEach(function (row) {
        var y = row.t === Infinity ? "undated" : new Date(row.t).getUTCFullYear();
        if (y !== year) {
          year = y;
          logBox.appendChild(h("h3", { class: "log-year", text: String(y) }));
          ol = h("ol", { class: "log-list" });
          logBox.appendChild(ol);
        }
        ol.appendChild(row.kind === "ep" ? logEp(row.ep) : logReal(row.r));
      });
    }

    function logEp(ep) {
      return h("li", { class: "log-row log-ep" },
        h("span", { class: "log-date", text: MR.isoDate(ep.pd) }),
        h("span", { class: "log-kind kind-ep", text: "[EP]" }),
        h("a", { href: "#/s" + ep.season + "/e" + ep.number, class: "log-main" },
          h("strong", { text: ep.code + " aired" }), " · " + ep.title,
          h("span", { class: "muted", text: " · " + MR.plural(ep.events.length, "attack") })));
    }
    function logReal(r) {
      var l0 = mainLink(r), more = r.links.length - 1;
      return h("li", { class: "log-row log-irl" },
        h("span", { class: "log-date", text: r.pd ? MR.isoDate(r.pd) : "????" }),
        h("span", { class: "log-kind kind-irl", text: "[IRL]" }),
        h("details", { class: "log-main" },
          h("summary", null,
            h("span", { class: "rel-glyph rel-" + l0.relation, "aria-hidden": "true", text: MR.REL[l0.relation].glyph }), " ",
            h("strong", { text: r.name }),
            h("span", { class: "muted", text: " · " + MR.gapText(l0.days, r.approx) + " " + l0.event.ep.code + (more ? " · +" + more + " more" : "") })),
          h("div", { class: "log-detail" },
            l0.description ? h("p", { class: "prose small", text: l0.description }) : null,
            h("p", { class: "small" }, "Linked to: ", r.links.map(function (l, i) {
              return [i ? ", " : "", h("a", { href: "#/event/" + l.event.id, text: l.event.ep.code + " " + l.event.title }),
                h("span", { class: "muted", text: " (" + MR.REL[l.relation].short.toLowerCase() + ")" })];
            })),
            sourceList(r.sources))));
    }

    draw();
  };

  /* =================================================== GLOSSARY VIEW */

  MR.views.glossary = function (root, params) {
    var model = MR.model;
    root.appendChild(pageHead("man glossary", "Glossary",
      "Every technical term used in the breakdowns, in plain English. Each one links to the events where it shows up."));
    var search = h("input", { type: "search", class: "input", placeholder: "grep: phishing, vpn…", "aria-label": "Search glossary", autocomplete: "off", spellcheck: "false" });
    var count = h("p", { class: "result-count", "aria-live": "polite" });
    var letters = {};
    model.glossary.forEach(function (G) { var L = G.term[0].toUpperCase(); if (!/[A-Z]/.test(L)) L = "#"; (letters[L] = letters[L] || []).push(G); });
    var jump = h("nav", { class: "az", "aria-label": "Jump to letter" }, Object.keys(letters).sort().map(function (L) {
      return h("a", { href: "#/glossary/" + model.glossary.filter(function (G) { return (G.term[0].toUpperCase() === L) || (L === "#" && !/[A-Z]/i.test(G.term[0])); })[0].key, text: L });
    }));
    root.appendChild(h("div", { class: "filters", role: "search" },
      h("div", { class: "filter-line" }, h("span", { class: "prompt-label", "aria-hidden": "true", text: "$ grep " }), search, count),
      h("div", { class: "filter-line" }, jump)));
    var dl = h("dl", { class: "glossary" });
    root.appendChild(dl);
    function draw() {
      var q = search.value.trim().toLowerCase();
      MR.clear(dl);
      var n = 0;
      model.glossary.forEach(function (G) {
        if (q && (G.term + " " + G.definitions.join(" ")).toLowerCase().indexOf(q) < 0) return;
        n++;
        dl.appendChild(h("div", { class: "g-item", id: "term-" + G.key, tabindex: "-1" },
          h("dt", null, h("span", { class: "g-prompt", "aria-hidden": "true", text: "> " }), G.term),
          G.definitions.map(function (d) { return h("dd", { class: "prose", text: d }); }),
          seenIn(G)));
      });
      if (!model.glossary.length) dl.appendChild(h("p", { class: "empty-state", text: "No terms yet." }));
      count.textContent = n + " of " + MR.plural(model.glossary.length, "term");
    }
    /** Compact "seen in" list: episode-code chips (full title on hover), first 6 then "+N more". */
    function seenIn(G) {
      var dd = h("dd", { class: "g-seen small" }, h("span", { text: "seen in: " }));
      var list = h("span", { class: "seen-list" });
      dd.appendChild(list);
      function fill(limit) {
        MR.clear(list);
        G.events.slice(0, limit).forEach(function (E) {
          list.appendChild(h("a", { class: "seen-chip", href: "#/event/" + E.id, title: E.title, "aria-label": E.ep.code + ": " + E.title, text: E.ep.code }));
        });
        if (G.events.length > limit) list.appendChild(h("button", { type: "button", class: "btn btn-ghost btn-sm", onclick: function () { fill(Infinity); }, text: "+" + (G.events.length - limit) + " more" }));
      }
      fill(6);
      return dd;
    }
    search.addEventListener("input", MR.debounce(draw, 100));
    draw();
    if (params.term) {
      var el = document.getElementById("term-" + params.term);
      if (el) requestAnimationFrame(function () { el.scrollIntoView({ block: "center" }); el.classList.add("flash"); el.focus({ preventScroll: true }); });
    }
  };

  /* ======================================================= HELP VIEW */

  MR.views.help = function (root) {
    root.appendChild(pageHead("cat README.txt", "How to use this terminal",
      "You don't need to know any commands. Everything works with a mouse or a tap. The prompt at the bottom is a shortcut for people who like typing."));
    var cmds = MR.commandHelp();
    root.appendChild(h("div", { class: "help-grid" },
      h("section", { class: "card-ish" },
        h("h2", { class: "sec-title" }, h("span", { class: "hash", "aria-hidden": "true", text: "## " }), "Start here"),
        h("ol", { class: "steps prose" },
          h("li", null, "Open the ", h("a", { href: "#/s1", text: "timeline" }), ". Each big marker is an episode (like ", h("code", { text: "S01E01" }), ") with its in-show file name and air date."),
          h("li", null, "Under each episode are the attacks, in the order they happen in the story. Click a card to open the breakdown."),
          h("li", null, "In a breakdown, ", h("strong", { text: "underlined terms" }), " explain themselves when you hover or tap them."),
          h("li", null, "The ", h("strong", { text: "Real-world parallels" }), " chart shows whether real hacks happened before or after the episode aired."),
          h("li", null, "Visit ", h("a", { href: "#/reality", text: "Reality vs Fiction" }), " to explore all of it on one calendar."))),
      h("section", { class: "card-ish" },
        h("h2", { class: "sec-title" }, h("span", { class: "hash", "aria-hidden": "true", text: "## " }), "Reading the charts"),
        MR.relLegend(),
        h("p", { class: "prose small", text: "Colors always come with a shape, so you never need to tell colors apart. Dates like \"2014\" or \"2014-11\" are approximate (~) and drawn hollow, placed in the middle of that year or month." })),
      h("section", { class: "card-ish" },
        h("h2", { class: "sec-title" }, h("span", { class: "hash", "aria-hidden": "true", text: "## " }), "Settings (top right)"),
        h("ul", { class: "prose small plain" },
          h("li", null, h("strong", { text: "spoilers" }), ": the 'What happens' plot text is hidden until you reveal it per season, or turn spoiler mode on."),
          h("li", null, h("strong", { text: "crt" }), ": scanlines and glow. Turn it off if it bothers your eyes."),
          h("li", null, h("strong", { text: "Aa" }), ": switches long text to a regular, easier-to-read font."),
          h("li", null, h("strong", { text: "keys" }), ": ", h("kbd", { text: "/" }), " jumps to the prompt, ", h("kbd", { text: "←" }), " ", h("kbd", { text: "→" }), " move between events, ", h("kbd", { text: "Esc" }), " closes things."))),
      h("section", { class: "card-ish span-2" },
        h("h2", { class: "sec-title" }, h("span", { class: "hash", "aria-hidden": "true", text: "## " }), "Commands (optional)"),
        h("p", { class: "prose small", text: "Click any command to run it." }),
        h("table", { class: "cmd-table" },
          h("thead", null, h("tr", null, h("th", { scope: "col", text: "command" }), h("th", { scope: "col", text: "what it does" }))),
          h("tbody", null, cmds.map(function (c) {
            return h("tr", null,
              h("td", null, h("button", { type: "button", class: "cmd-link", onclick: function () { MR.runCommand(c.example || c.cmd, { echo: true, openDock: true }); }, text: c.cmd })),
              h("td", { class: "prose small", text: c.desc }));
          })))),
      h("section", { class: "card-ish span-2 disclaimer" },
        h("p", { class: "small prose", text: "A fan-made educational project. Not affiliated with USA Network, NBCUniversal or Universal Cable Productions. Episode titles are the show's; explanations are simplified for beginners. Never attack systems you don't own or have permission to test." }))));
  };

  /* ================================================== NOT FOUND VIEW */

  MR.views.notFound = function (root, params) {
    root.appendChild(pageHead("cd " + (params && params.what || "?"), "404: no such file or directory",
      "That page doesn't exist, or the data for it hasn't been loaded."));
    root.appendChild(h("pre", { class: "ascii-404", "aria-hidden": "true", text: "  _  _    ___   _  _\n | || |  / _ \\ | || |\n | || |_| | | || || |_\n |__   _| |_| ||__   _|\n    |_|  \\___/    |_|" }));
    root.appendChild(h("p", null, h("a", { href: "#/", class: "btn", text: "[ cd ~ ]" })));
  };
})();
