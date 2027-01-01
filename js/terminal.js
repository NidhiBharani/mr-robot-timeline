/*
 * js/terminal.js — the fake command prompt docked at the bottom of the page.
 *
 * Every command has a mouse/touch equivalent elsewhere in the UI; the prompt is
 * a fun extra. Features: tab completion, persistent history (↑/↓), clickable
 * output (ids and commands are buttons), a virtual cwd that mirrors the route.
 */
(function () {
  "use strict";
  var MR = window.MR, h = MR.h;

  var outEl, inputEl, ps1El, toggleEl, dockEl;
  var history = MR.store.get("history", []);
  var hIdx = history.length, draft = "";
  MR.cwd = "~";

  MR.ps1 = function () { return "guest@fsociety:" + MR.cwd + "$"; };
  function updatePs1() {
    if (!ps1El) return;
    MR.clear(ps1El);
    ps1El.appendChild(h("span", { class: "ps1-host", text: "guest@fsociety:" }));
    ps1El.appendChild(document.createTextNode(MR.cwd + "$"));
  }

  /** Keep the prompt's cwd in sync with the current route. */
  MR.setCwd = function (path) { MR.cwd = path; updatePs1(); };

  /* -------------------------------------------------------- output */

  function setOpen(open) {
    if (!outEl) return;
    outEl.hidden = !open;
    dockEl.classList.toggle("open", open);
    toggleEl.setAttribute("aria-expanded", String(open));
    toggleEl.textContent = open ? "▾ hide" : "▴ output";
  }
  var cmdDepth = 0;
  /** Called by the router: navigation that didn't come from a command collapses the output. */
  MR.dockOnNavigate = function () { if (!cmdDepth && outEl && !outEl.hidden) setOpen(false); };
  MR.openDock = function () { setOpen(true); };

  /** Append one output block. parts: strings or nodes (or arrays thereof). */
  function print() {
    var line = h("div", { class: "out-line" }, Array.prototype.slice.call(arguments));
    outEl.appendChild(line);
    // Cap scrollback so long sessions stay snappy.
    while (outEl.children.length > 400) outEl.removeChild(outEl.firstChild);
    outEl.scrollTop = outEl.scrollHeight;
    return line;
  }
  var cls = function (c, text) { return h("span", { class: c, text: text }); };
  /** A clickable token that runs a command. */
  function cmdBtn(label, command) {
    return h("button", { type: "button", class: "out-cmd", title: "run: " + command, onclick: function () { run(command, { echo: true }); }, text: label });
  }
  /** A clickable token that navigates. */
  function linkBtn(label, hash) {
    return h("a", { class: "out-link", href: hash, text: label });
  }
  function err(msg) { print(cls("o-err", msg)); }
  function pad(s, n) { s = String(s); while (s.length < n) s += " "; return s; }

  /* ------------------------------------------------------ resolution */

  /** Resolve an event id from a (possibly partial) string. */
  function findEvent(q) {
    if (!q) return { err: "missing event id. Try: ls" };
    q = q.toLowerCase();
    if (MR.model.byId[q]) return { E: MR.model.byId[q] };
    var hits = MR.model.events.filter(function (E) { return E.id.indexOf(q) >= 0; });
    if (hits.length === 1) return { E: hits[0] };
    if (hits.length > 1) return { many: hits };
    return { err: "no such event: " + q };
  }

  /** Resolve a path like "s1", "s1e3", "s1/e3", "~", "..", "reality". */
  function resolvePath(arg) {
    var a = (arg || "~").toLowerCase().replace(/\/+$/, "");
    if (a === "" || a === "~" || a === "/" || a === "~/") return { cwd: "~", hash: "#/" };
    if (a === "-") return { back: true };
    var cur = MR.cwd;
    if (a === "..") {
      var parts = cur.split("/"); parts.pop();
      a = parts.length > 1 ? parts.slice(1).join("/") : "~";
      if (a === "~") return { cwd: "~", hash: "#/" };
    }
    a = a.replace(/^~\//, "").replace(/^\//, "");
    if (/^(reality|glossary|help|all)$/.test(a)) return { cwd: "~/" + a, hash: "#/" + a };
    // relative episode: "e3" when inside a season
    var sm = /^~\/s(\d+)/.exec(cur);
    if (/^e\d+$/.test(a) && sm) a = "s" + sm[1] + a;
    var m = /^s(\d+)(?:\/?e(\d+))?$/.exec(a);
    if (m) {
      var S = MR.model.seasons.filter(function (x) { return x.season === +m[1]; })[0];
      if (!S) return { err: "cd: no such season: s" + m[1] };
      if (m[2]) {
        var ep = MR.model.episodes["s" + m[1] + "e" + (+m[2])];
        if (!ep) return { err: "cd: no such episode: s" + m[1] + "e" + m[2] };
        return { cwd: "~/s" + m[1] + "/e" + (+m[2]), hash: "#/s" + m[1] + "/e" + (+m[2]) };
      }
      return { cwd: "~/s" + m[1], hash: "#/s" + m[1] };
    }
    if (MR.model.byId[a]) return { open: a };
    return { err: "cd: " + arg + ": No such file or directory" };
  }

  /* -------------------------------------------------------- commands */

  var C = {};
  var HELP = [];
  function def(name, desc, fn, example, hidden) {
    C[name] = fn;
    if (!hidden) HELP.push({ cmd: name, desc: desc, example: example });
  }
  MR.commandHelp = function () {
    return HELP.map(function (x) { return { cmd: x.cmd, desc: x.desc, example: x.example || x.cmd.split(" ")[0] }; });
  };

  def("help", "list commands (click any of them)", function () {
    print(cls("o-head", "available commands. Everything here also has a button somewhere."));
    HELP.forEach(function (x) {
      print(cmdBtn(pad(x.cmd, 22), x.example || x.cmd.split(" ")[0]), cls("o-dim", x.desc));
    });
    print(cls("o-dim", "tips: [tab] completes, [↑]/[↓] history, [/] focuses this prompt, [esc] hides output."));
  });

  def("ls [path]", "list seasons, episodes or events here", function (args) {
    var flags = args.filter(function (a) { return a[0] === "-"; });
    var target = args.filter(function (a) { return a[0] !== "-"; })[0];
    var where = MR.cwd;
    if (target) { var r = resolvePath(target); if (r.err) return err(r.err.replace("cd", "ls")); if (r.cwd) where = r.cwd; }
    if (flags.join("").indexOf("a") >= 0 && where === "~") {
      print(cls("o-dim", "drwx------  .fsociety/"), " ", cls("o-red", "← you weren't supposed to see this"));
      print(cls("o-dim", "-rw-------  .bash_history  (try: history)"));
    }
    var m = /^~\/s(\d+)(?:\/e(\d+))?$/.exec(where);
    if (where === "~" || where === "~/all") {
      MR.model.seasons.forEach(function (S) {
        print(cmdBtn("s" + S.season + "/", "cd s" + S.season), cls("o-dim", "  " + pad(S.title, 22) + MR.plural(S.episodes.length, "episode") + ", " + MR.plural(S.events.length, "attack")));
      });
      print(cmdBtn("reality/", "cd reality"), cls("o-dim", "  fiction vs reality on one calendar"));
      print(cmdBtn("glossary/", "cd glossary"), cls("o-dim", "  every term, explained"));
      return;
    }
    if (m && !m[2]) {
      var S = MR.model.seasons.filter(function (x) { return x.season === +m[1]; })[0];
      S.episodes.forEach(function (ep) {
        print(cmdBtn("e" + ep.number + "/", "cd s" + S.season + "e" + ep.number),
          cls("o-dim", "  " + ep.code + "  " + pad(ep.title, 34) + " " + (ep.pd ? MR.isoDate(ep.pd) : "") + "  [" + ep.events.length + "]"));
      });
      return;
    }
    if (m && m[2]) {
      var ep = MR.model.episodes["s" + m[1] + "e" + m[2]];
      print(cls("o-head", ep.code + "  " + ep.title + (ep.pd ? "  (aired " + MR.isoDate(ep.pd) + ")" : "")));
      if (!ep.events.length) return print(cls("o-dim", "(empty: no attacks logged in this episode)"));
      ep.events.forEach(function (E) {
        print(cmdBtn(E.id, "open " + E.id), cls("o-dim", "  " + E.title));
      });
      return;
    }
    print(cls("o-dim", "nothing to list here. Try: cd ~"));
  }, "ls");

  def("cd <path>", "go to s1, s1e3, .., ~, reality, glossary", function (args) {
    var r = resolvePath(args[0]);
    if (r.err) return err(r.err);
    if (r.back) { window.history.back(); return; }
    if (r.open) return MR.go("#/event/" + r.open);
    MR.go(r.hash);
  }, "cd s1");

  def("pwd", "print where you are", function () { print(MR.cwd.replace("~", "/home/guest")); }, null, true);

  def("open <event-id>", "open an event's full breakdown", function (args) {
    var r = findEvent(args[0]);
    if (r.err) return err(r.err);
    if (r.many) { print(cls("o-dim", "which one?")); r.many.slice(0, 12).forEach(function (E) { print(cmdBtn(E.id, "open " + E.id)); }); return; }
    MR.go("#/event/" + r.E.id);
    print(cls("o-dim", "opening " + r.E.id + "…"));
  }, "open");

  def("cat <event-id>", "print a quick summary here", function (args) {
    if (args[0] === "flag.txt" || args[0] === ".fsociety/flag.txt") return print(cls("o-red", "fsociety{y0u_ar3_n0t_al0ne}"), cls("o-dim", "  (nice. now go read about the real hacks)"));
    if (args[0] === ".bash_history") return C.history([]);
    var r = findEvent(args[0]);
    if (r.err) return err("cat: " + r.err);
    if (r.many) { print(cls("o-dim", "cat: ambiguous, which one?")); r.many.slice(0, 12).forEach(function (E) { print(cmdBtn(E.id, "cat " + E.id)); }); return; }
    var E = r.E;
    var c = { before: 0, concurrent: 0, after: 0 };
    E.realWorld.forEach(function (x) { c[x.relation]++; });
    print(cls("o-head", "── " + E.id + " ──"));
    print(cls("o-key", "episode   "), E.ep.code + " " + E.ep.title);
    print(cls("o-key", "title     "), E.title);
    print(cls("o-key", "tags      "), E.categories.join(", ") || "-");
    print(cls("o-key", "level     "), E.difficulty || "unrated");
    print(cls("o-key", "realism   "), E.realism.score ? "■■■■■".slice(0, E.realism.score) + "□□□□□".slice(E.realism.score) + " " + E.realism.score + "/5" : "-");
    print(cls("o-key", "summary   "), E.summary || "-");
    print(cls("o-key", "real-world"), " " + c.before + " before · " + c.concurrent + " same time · " + c.after + " after");
    print(linkBtn("→ open full breakdown", "#/event/" + E.id));
  }, "cat");

  def("search <term>", "find events mentioning a word", function (args) {
    var q = args.join(" ").trim();
    if (!q) return err("search: what should I look for? e.g. search tor");
    var hits = MR.model.events.filter(function (E) { return MR.matchesFilters(E, { diff: "all", cats: [], q: q }); });
    print(cls("o-head", hits.length + " result" + (hits.length === 1 ? "" : "s") + " for \"" + q + "\""));
    hits.slice(0, 15).forEach(function (E) { print(cmdBtn(E.id, "open " + E.id), cls("o-dim", "  " + E.ep.code + "  " + E.title)); });
    if (hits.length > 15) print(cls("o-dim", "… and " + (hits.length - 15) + " more"));
    if (hits.length) print(h("button", { type: "button", class: "out-cmd", text: "→ show these on the timeline", onclick: function () {
      MR.state.filters.q = q; MR.go("#/all"); MR.rerender();
    } }));
  }, "search tor");

  def("filter <category>", "filter the timeline (or: filter clear / filter beginner)", function (args) {
    var q = args.join(" ").trim().toLowerCase();
    var f = MR.state.filters;
    if (!q) {
      print(cls("o-dim", "categories:"));
      MR.model.categories.forEach(function (c) { print(cmdBtn(c.name, "filter " + c.name), cls("o-dim", " (" + c.count + ")")); });
      print(cls("o-dim", "also: filter beginner|intermediate|advanced, filter clear"));
      return;
    }
    if (q === "clear" || q === "off" || q === "none") { f.cats = []; f.diff = "all"; f.q = ""; print("filters cleared."); }
    else if (MR.DIFFS.indexOf(q) >= 0 || q === "all") { f.diff = q; print("difficulty = " + q); }
    else {
      var c = MR.model.categories.filter(function (x) { return x.name.toLowerCase() === q; })[0] ||
        MR.model.categories.filter(function (x) { return x.name.toLowerCase().indexOf(q) >= 0; })[0];
      if (!c) return err("filter: unknown category '" + q + "'. Type 'filter' to list them.");
      var i = f.cats.indexOf(c.name);
      if (i >= 0) { f.cats.splice(i, 1); print("removed filter: " + c.name); } else { f.cats.push(c.name); print("added filter: " + c.name); }
    }
    var cur = MR.route && MR.route.name === "timeline";
    if (cur) MR.rerender({ keepScroll: true }); else MR.go("#/" + (MR.state.season || "all"));
  }, "filter");

  def("timeline", "open the story timeline", function () { MR.go("#/" + (MR.state.season || "s1")); });
  def("reality", "open Reality vs Fiction", function () { MR.go("#/reality"); });
  def("glossary [term]", "open the glossary, or define a term", function (args) {
    var q = args.join(" ").trim().toLowerCase();
    if (!q) return MR.go("#/glossary");
    var G = MR.model.glossary.filter(function (g) { return g.term.toLowerCase() === q || g.key === MR.slug(q); })[0] ||
      MR.model.glossary.filter(function (g) { return g.term.toLowerCase().indexOf(q) >= 0; })[0];
    if (!G) return err("glossary: no entry for '" + q + "'");
    print(cls("o-head", G.term), cls("o-dim", "  " + (G.definitions[0] || "")));
    print(linkBtn("→ see it in the glossary", "#/glossary/" + G.key));
  }, "glossary");
  def("help-page", "open the beginner guide", function () { MR.go("#/help"); }, null, true);

  def("whoami", "who are you?", function () {
    print("guest");
    print(cls("o-dim", "uid=1000(guest) groups=1000(curious),1001(beginners),1337(fsociety-trainee)"));
    print(cls("o-dim", "You don't need to be a hacker to understand hacks. You're in the right place."));
  });
  def("clear", "clear this output", function () { MR.clear(outEl); });
  def("history", "show previous commands", function () {
    if (!history.length) return print(cls("o-dim", "(empty)"));
    history.slice(-20).forEach(function (c, i) { print(cls("o-dim", pad(i + 1, 4)), cmdBtn(c, c)); });
  }, null, true);

  def("spoilers on|off", "show or hide story spoilers", function (args) {
    var v = args[0] === "on" ? true : args[0] === "off" ? false : !MR.state.spoilers;
    MR.setSpoilers(v);
    print("spoiler mode " + (v ? cls("o-red", "ON") : cls("o-ok", "OFF")) + (v ? ". You've been warned." : ". Plot details hidden."));
  }, "spoilers on");
  def("crt on|off", "toggle scanlines & glow", function (args) {
    var v = args[0] === "on" ? true : args[0] === "off" ? false : !MR.state.crt;
    MR.setCrt(v);
    print("crt effects " + (v ? "on" : "off"));
  }, "crt off");
  def("reboot", "replay the boot sequence", function () { MR.boot(true); });

  // ---- easter eggs (hidden from help, but discoverable) ----
  def("hello", "", function (args) {
    if ((args[0] || "").replace(/[^a-z]/gi, "").toLowerCase() !== "friend") return print("hello?");
    print(cls("o-ok", "Hello, friend."));
    print(cls("o-dim", "That's lame. Maybe I should give you a name… but that's a slippery slope."));
    print(cls("o-dim", "Start with "), cmdBtn("cd s1", "cd s1"), cls("o-dim", " and follow the timeline."));
  }, null, true);
  def("sudo", "", function (args) {
    if (args.join(" ").indexOf("rm") >= 0) return C.rm(["-rf", "/"]);
    print(cls("o-err", "guest is not in the sudoers file. This incident will be reported."));
    print(cls("o-dim", "(to E Corp's security team. They're… not great at this.)"));
  }, null, true);
  def("rm", "", function (args) {
    if (args.join(" ").indexOf("-rf") >= 0) {
      print(cls("o-red", "rm: deleting all of E Corp's debt records…"));
      print(cls("o-dim", "just kidding. Wiping data is how Stage 1 worked though: "), cmdBtn("search 5/9", "search 5/9"));
    } else err("rm: permission denied");
  }, null, true);
  def("exit", "", function () { print(cls("o-dim", "there is no exit. Control is an illusion. (Closing the tab works.)")); }, null, true);
  def("fsociety", "", function () {
    print(h("pre", { class: "o-ascii", text: "   ______\n  / ____/________  _____(_)__  / /___  __\n / /_  / ___/ __ \\/ ___/ / _ \\/ __/ / / /\n/ __/ (__  ) /_/ / /__/ /  __/ /_/ /_/ /\n/_/   /____/\\____/\\___/_/\\___/\\__/\\__, /\n                                 /____/" }));
    print(cls("o-red", "we are fsociety. we are finally free."));
    document.body.classList.add("glitch");
    setTimeout(function () { document.body.classList.remove("glitch"); }, 900);
  }, null, true);
  def("nmap", "", function (args) {
    var tgt = args.filter(function (a) { return a[0] !== "-"; })[0] || "e-corp.com";
    print(cls("o-dim", "Starting Nmap 7.x ( https://nmap.org ) against " + tgt));
    print("PORT     STATE    SERVICE");
    print("22/tcp   open     ssh");
    print("80/tcp   open     http");
    print("443/tcp  open     https");
    print("31337/tcp " + "filtered elite");
    print(cls("o-dim", "Nmap done: this is a fake scan. Real scanning of systems you don't own is illegal."));
  }, null, true);
  def("date", "", function () { print(new Date().toString()); print(cls("o-dim", "the show's world: 2015 onward, mostly in a hoodie")); }, null, true);
  def("echo", "", function (args) { print(args.join(" ")); }, null, true);
  def("man", "", function () { MR.go("#/help"); }, null, true);

  /* ------------------------------------------------------------ run */

  function tokenize(line) {
    return (line.match(/"[^"]*"|'[^']*'|\S+/g) || []).map(function (t) { return t.replace(/^["']|["']$/g, ""); });
  }

  /**
   * Run a command line. opts.echo: print it as if typed; opts.openDock: reveal output.
   */
  function run(line, opts) {
    opts = opts || {};
    line = String(line || "").trim();
    if (!line) return;
    if (opts.openDock !== false) setOpen(true);
    print(cls("o-ps1", MR.ps1() + " "), cls("o-typed", line));
    if (history[history.length - 1] !== line) history.push(line);
    if (history.length > 60) history = history.slice(-60);
    MR.store.set("history", history);
    hIdx = history.length;

    var low = line.toLowerCase();
    if (/^hello,?\s+friend[.!]?$/.test(low)) return C.hello(["friend"]);
    var toks = tokenize(line);
    var name = toks[0].toLowerCase();
    var args = toks.slice(1);
    var fn = Object.prototype.hasOwnProperty.call(C, name) ? C[name] : null;
    if (!fn) {
      // Allow "cd s1" style shortcuts: typing just "s1" or an event id.
      var r = resolvePath(name);
      if (!r.err && !r.back && toks.length === 1) { cmdDepth++; setTimeout(function () { cmdDepth = Math.max(0, cmdDepth - 1); }, 60); if (r.open) return MR.go("#/event/" + r.open); return MR.go(r.hash); }
      return print(cls("o-err", name + ": command not found. Type "), cmdBtn("help", "help"), cls("o-err", " (or click it)."));
    }
    cmdDepth++;
    // hashchange fires asynchronously, so keep the "from a command" flag a little longer.
    setTimeout(function () { cmdDepth = Math.max(0, cmdDepth - 1); }, 60);
    try { fn(args); } catch (e) { err("segfault (bug): " + e.message); if (window.console) console.error(e); }
  }
  // Map the "pretty" help names to their functions.
  function aliasHelpNames() {
    HELP.forEach(function (x) { var n = x.cmd.split(" ")[0]; if (!C[n]) C[n] = C[x.cmd]; });
  }
  MR.runCommand = run;

  /* ------------------------------------------------------ completion */

  function candidates(tokens) {
    var cmdNames = HELP.map(function (x) { return x.cmd.split(" ")[0]; });
    if (tokens.length <= 1) return cmdNames;
    var c = tokens[0].toLowerCase();
    var ids = MR.model.events.map(function (E) { return E.id; });
    if (c === "open" || c === "cat") return ids;
    if (c === "cd" || c === "ls") {
      var p = ["~", "..", "reality", "glossary", "help", "all"];
      MR.model.seasons.forEach(function (S) {
        p.push("s" + S.season);
        S.episodes.forEach(function (ep) { p.push("s" + S.season + "e" + ep.number); });
      });
      return p;
    }
    if (c === "filter") return ["clear"].concat(MR.DIFFS, MR.model.categories.map(function (x) { return x.name.toLowerCase(); }));
    if (c === "spoilers" || c === "crt") return ["on", "off"];
    if (c === "glossary") return MR.model.glossary.map(function (g) { return g.key; });
    return [];
  }
  function complete() {
    var v = inputEl.value;
    var tokens = v.replace(/^\s+/, "").split(/\s+/);
    var last = tokens[tokens.length - 1] || "";
    var list = candidates(tokens).filter(function (x) { return x.toLowerCase().indexOf(last.toLowerCase()) === 0; });
    if (!list.length) return;
    var prefix = list.reduce(function (a, b) { var i = 0; while (i < a.length && i < b.length && a[i].toLowerCase() === b[i].toLowerCase()) i++; return a.slice(0, i); });
    var base = v.slice(0, v.length - last.length);
    if (list.length === 1) { inputEl.value = base + list[0] + " "; return; }
    if (prefix.length > last.length) inputEl.value = base + prefix;
    setOpen(true);
    print(cls("o-dim", list.slice(0, 40).join("   ") + (list.length > 40 ? "   …" : "")));
  }

  /* ------------------------------------------------------------ init */

  MR.initTerminal = function () {
    dockEl = document.getElementById("dock");
    outEl = document.getElementById("dock-out");
    inputEl = document.getElementById("prompt");
    ps1El = document.getElementById("ps1");
    toggleEl = document.getElementById("dock-toggle");
    aliasHelpNames();
    updatePs1();

    document.getElementById("prompt-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = inputEl.value;
      inputEl.value = "";
      run(v, {});
    });
    inputEl.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && !e.shiftKey && inputEl.value.trim()) { e.preventDefault(); complete(); }
      else if (e.key === "ArrowUp") {
        if (!history.length) return;
        e.preventDefault();
        if (hIdx === history.length) draft = inputEl.value;
        hIdx = Math.max(0, hIdx - 1);
        inputEl.value = history[hIdx];
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        hIdx = Math.min(history.length, hIdx + 1);
        inputEl.value = hIdx === history.length ? draft : history[hIdx];
      } else if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "l" && e.ctrlKey) {
        e.preventDefault(); MR.clear(outEl);
      }
    });
    toggleEl.addEventListener("click", function () { setOpen(outEl.hidden); });

    // Quick suggestion chips for mouse users
    var quick = document.getElementById("dock-quick");
    ["help", "ls", "whoami", "hello friend"].forEach(function (c) {
      quick.appendChild(h("button", { type: "button", class: "q-chip", onclick: function () { run(c, { echo: true }); }, text: c }));
    });

    print(cls("o-dim", "fsociety shell. Type "), cmdBtn("help", "help"), cls("o-dim", " or just click around."));
    setOpen(false);
  };
})();
