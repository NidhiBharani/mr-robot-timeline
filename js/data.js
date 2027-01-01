/*
 * js/data.js — turns the raw window.MR_ROBOT_DATA array (pushed by data/season*.js)
 * into a defensive, pre-indexed model the views can trust.
 *
 * Handles data quirks: duplicate seasons, events pointing at unknown episodes,
 * duplicate ids, missing arrays, realism out of range, YYYY / YYYY-MM dates,
 * storyDate null, relation missing or invalid.
 */
(function () {
  "use strict";
  var MR = window.MR;

  var DIFFS = ["beginner", "intermediate", "advanced"];
  var RELS = ["before", "concurrent", "after"];

  var arr = function (v) { return Array.isArray(v) ? v : []; };
  var str = function (v) { return typeof v === "string" ? v.trim() : v === null || v === undefined ? "" : String(v); };

  function normSources(list) {
    return arr(list).map(function (s) {
      if (typeof s === "string") return { title: s, url: MR.safeUrl(s) };
      s = s || {};
      return { title: str(s.title) || str(s.url) || "source", url: MR.safeUrl(s.url) };
    }).filter(function (s) { return s.title; });
  }

  function sameUrl(a, b) { return a.replace(/\/$/, "") === b.replace(/\/$/, ""); }

  /** Parse an episode code like "S01E03" → {season:1, number:3}. */
  function parseCode(code) {
    var m = /^S(\d+)E(\d+)$/i.exec(str(code));
    return m ? { season: +m[1], number: +m[2] } : null;
  }
  function makeCode(season, number) {
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    return "S" + p(season) + "E" + p(number);
  }

  MR.buildModel = function (raw) {
    var model = {
      seasons: [], events: [], byId: {}, episodes: {}, categories: [],
      glossary: [], realWorld: [], counts: {}
    };
    var seasonMap = {};

    arr(raw).forEach(function (sd) {
      if (!sd || typeof sd !== "object") return;
      var n = parseInt(sd.season, 10);
      if (!n) return;
      var S = seasonMap[n];
      if (!S) {
        S = seasonMap[n] = { season: n, key: "s" + n, title: str(sd.title) || "Season " + n, year: sd.year || null, episodes: [], events: [], _ep: {} };
      }
      if (sd.year && !S.year) S.year = sd.year;

      arr(sd.episodes).forEach(function (e) {
        if (!e) return;
        var pc = parseCode(e.code);
        var num = parseInt(e.number, 10) || (pc && pc.number);
        if (!num) return;
        var code = makeCode(n, num);
        if (S._ep[code]) return; // duplicate episode → first wins
        var ep = {
          code: code, season: n, number: num, key: "s" + n + "e" + num,
          title: str(e.title) || code, airDate: str(e.airDate) || null,
          pd: MR.parseDate(e.airDate), events: []
        };
        S._ep[code] = ep;
        S.episodes.push(ep);
      });

      arr(sd.events).forEach(function (ev, i) {
        if (!ev || typeof ev !== "object") return;
        S.events.push({ raw: ev, i: S.events.length + i / 1000 });
      });
    });

    var seen = {};
    Object.keys(seasonMap).map(Number).sort(function (a, b) { return a - b; }).forEach(function (n) {
      var S = seasonMap[n];
      var rawEvents = S.events;
      S.events = [];

      rawEvents.forEach(function (wrap, idx) {
        var ev = wrap.raw;
        // Resolve the episode; synthesize a placeholder for unknown codes.
        var pc = parseCode(ev.episode);
        var code = pc ? makeCode(n, pc.number) : null;
        var ep = code && S._ep[code];
        if (!ep) {
          var num = pc ? pc.number : 0;
          code = makeCode(n, num);
          ep = S._ep[code];
          if (!ep) {
            ep = { code: code, season: n, number: num, key: "s" + n + "e" + num, title: num ? "(episode details missing)" : "(unassigned)", airDate: null, pd: null, events: [] };
            S._ep[code] = ep;
            S.episodes.push(ep);
          }
        }

        var id = MR.slug(ev.id) || "s" + n + "-event-" + (idx + 1);
        while (seen[id]) id += "-x";
        seen[id] = true;

        var score = parseInt(ev.realism && ev.realism.score, 10);
        var diff = str(ev.difficulty).toLowerCase();

        var E = {
          id: id, season: n, ep: ep, episode: ep.code,
          order: typeof ev.order === "number" ? ev.order : parseFloat(ev.order) || 999,
          _idx: idx,
          storyDate: str(ev.storyDate) || null,
          storyPd: MR.parseDate(ev.storyDate),
          title: str(ev.title) || "Untitled event",
          categories: arr(ev.categories).map(str).filter(Boolean),
          difficulty: DIFFS.indexOf(diff) >= 0 ? diff : null,
          summary: str(ev.summary),
          story: str(ev.story),
          howItWorks: str(ev.howItWorks),
          onScreen: arr(ev.onScreen).map(str).filter(Boolean),
          realism: {
            score: score >= 1 && score <= 5 ? score : (score > 5 ? 5 : null),
            note: str(ev.realism && ev.realism.note)
          },
          glossary: arr(ev.glossary).filter(function (g) { return g && str(g.term); }).map(function (g) {
            return { term: str(g.term), definition: str(g.definition) };
          }),
          defense: str(ev.defense),
          sources: normSources(ev.sources),
          realWorld: []
        };

        // Real-world correlations, measured against the episode AIR date.
        E.realWorld = arr(ev.realWorld).filter(Boolean).map(function (r, ri) {
          var pd = MR.parseDate(r.date);
          var days = pd && ep.pd ? MR.daysBetween(ep.pd.t, pd.t) : null;
          var rel = RELS.indexOf(str(r.relation).toLowerCase()) >= 0 ? str(r.relation).toLowerCase() : MR.relationFromDays(days);
          return {
            n: ri + 1, name: str(r.name) || "Unnamed event", date: str(r.date) || null, pd: pd,
            relation: rel || "before", days: days, approx: !!(pd && pd.approx),
            description: str(r.description), sources: normSources(r.sources), event: E
          };
        });

        // Lower-cased haystack for search.
        E._hay = [E.id, E.title, E.summary, E.story, E.howItWorks, E.defense, E.categories.join(" "),
          E.onScreen.join(" "), ep.title, ep.code,
          E.glossary.map(function (g) { return g.term + " " + g.definition; }).join(" "),
          E.realWorld.map(function (r) { return r.name + " " + r.description; }).join(" ")
        ].join(" \u0001 ").toLowerCase();

        S.events.push(E);
        ep.events.push(E);
      });

      S.episodes.sort(function (a, b) { return a.number - b.number; });
      S.episodes.forEach(function (ep) {
        ep.events.sort(function (a, b) { return a.order - b.order || a._idx - b._idx; });
      });
      // Story order: episode, then order within the season.
      S.events = [];
      S.episodes.forEach(function (ep) { S.events = S.events.concat(ep.events); });
      S.firstAir = null; S.lastAir = null;
      S.episodes.forEach(function (ep) {
        if (!ep.pd) return;
        if (!S.firstAir || ep.pd.t < S.firstAir.t) S.firstAir = ep.pd;
        if (!S.lastAir || ep.pd.t > S.lastAir.t) S.lastAir = ep.pd;
      });
      delete S._ep;
      model.seasons.push(S);
    });

    // Global indexes.
    var cats = {};
    model.seasons.forEach(function (S) {
      S.episodes.forEach(function (ep) { model.episodes[ep.key] = ep; });
      S.events.forEach(function (E) {
        E.idx = model.events.length;
        model.events.push(E);
        model.byId[E.id] = E;
        E.categories.forEach(function (c) { cats[c] = (cats[c] || 0) + 1; });
      });
    });
    model.categories = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a] || a.localeCompare(b); })
      .map(function (c) { return { name: c, count: cats[c] }; });

    // Glossary: merge by case-insensitive term.
    var gl = {};
    model.events.forEach(function (E) {
      E.glossary.forEach(function (g) {
        var k = g.term.toLowerCase();
        var G = gl[k] || (gl[k] = { term: g.term, key: MR.slug(g.term), definitions: [], events: [] });
        if (g.definition && G.definitions.indexOf(g.definition) < 0) G.definitions.push(g.definition);
        if (G.events.indexOf(E) < 0) G.events.push(E);
      });
    });
    model.glossary = Object.keys(gl).map(function (k) { return gl[k]; })
      .sort(function (a, b) { return a.term.toLowerCase().localeCompare(b.term.toLowerCase()); });
    model.glossaryByKey = {};
    model.glossary.forEach(function (G) { model.glossaryByKey[G.key] = G; });

    // Real-world events: merge duplicates (same name + date) shared by several show events.
    var rw = {};
    model.events.forEach(function (E) {
      E.realWorld.forEach(function (r) {
        var k = r.name.toLowerCase().replace(/[^a-z0-9]/g, "") + "|" + (r.date || "");
        var R = rw[k];
        if (!R) {
          R = rw[k] = { key: k, name: r.name, date: r.date, pd: r.pd, approx: r.approx, description: r.description, sources: [], links: [] };
        }
        r.sources.forEach(function (s) {
          if (!R.sources.some(function (x) { return s.url && x.url ? sameUrl(x.url, s.url) : x.title === s.title; })) R.sources.push(s);
        });
        R.links.push({ event: E, relation: r.relation, days: r.days, description: r.description });
      });
    });
    model.realWorld = Object.keys(rw).map(function (k) { return rw[k]; })
      .sort(function (a, b) { return (a.pd ? a.pd.t : Infinity) - (b.pd ? b.pd.t : Infinity); });

    model.counts = {
      seasons: model.seasons.length,
      episodes: model.seasons.reduce(function (n, S) { return n + S.episodes.length; }, 0),
      events: model.events.length,
      realWorld: model.realWorld.length,
      terms: model.glossary.length
    };
    return model;
  };

  MR.DIFFS = DIFFS;
  MR.RELS = RELS;
})();
