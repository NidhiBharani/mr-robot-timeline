# fsociety://timeline

**Mr. Robot cyberattack breakdowns for beginners.** It's a static website that looks like a
hacker terminal. It walks through every hack in the show in story order, explains each one
in plain English, and shows how it lines up with real-world incidents, including whether
reality got there first or the show did.

**Live site:** <https://nidhibharani.github.io/mr-robot-timeline/>

## Run it

No build step, no dependencies, no CDN.

- **Double-click `index.html`** (it works from `file://`), or
- serve the folder: `python3 -m http.server 8000`, then open <http://localhost:8000>.

## What's inside

| View | URL | What it does |
|---|---|---|
| Timeline | `#/s1` … `#/s4`, `#/all`, `#/s1/e3` | Seasons, then episode markers (`S01E01 · eps1.0_hellofriend.mov · aired …`), then attacks in story order. Has search, category chips and a difficulty filter. |
| Deep dive | `#/event/<id>` | Summary, story (behind a spoiler gate), how it works, on-screen tools, realism meter, glossary, defense tips, sources, and a **real-world correlation chart** (air date vs real events: before / same time / after, with the time gap). |
| Reality vs Fiction | `#/reality` | Every episode air date and every real-world incident on one date axis, with a chronological log. |
| Glossary | `#/glossary`, `#/glossary/<term>` | Every term, merged across events, linked back to where it appears. |
| Help | `#/help` | Beginner guide, chart legend, clickable command reference. |

**Command prompt** (bottom of the page, optional): `help`, `ls`, `cd s1` / `cd s1e3` / `cd ..`,
`open <id>`, `cat <id>`, `search <term>`, `filter <category|difficulty|clear>`, `timeline`,
`reality`, `glossary [term]`, `whoami`, `clear`, `spoilers on|off`, `crt on|off`, `reboot`,
plus a few easter eggs (`hello friend`, `sudo …`, `fsociety`, `ls -la`, `nmap`, …).
Tab completes, ↑/↓ walk the history, and `/` focuses the prompt. Every command has a
mouse/touch equivalent.

**Settings** (top right, persisted in localStorage): spoiler mode, CRT effects
(scanlines/glow), `Aa` readable sans-serif prose. The boot sequence shows once and can be
skipped with any key or click. Reduced-motion preferences are respected.

## Files

```
index.html          markup shell; loads data/season1-4.js then js/*
css/style.css       all styles (tokens at the top)
js/util.js          DOM builder (textContent only), dates, storage helpers
js/data.js          normalizes window.MR_ROBOT_DATA into an indexed model
js/viz.js           tooltip + the two date-axis charts (SVG)
js/views.js         timeline / event / reality / glossary / help / 404 views
js/terminal.js      the command prompt
js/app.js           state, settings, hash router, boot sequence, init
data/season{1-4}.js season data (written separately; see the contract below)
data/sample.js      dev sample, loaded ONLY if no season file registered data
DESIGN.md           design decisions (palette, type, layout, dataviz rules)
.screens/           Playwright screenshots from self-review (local only, not in git)
```

## Data contract

Each `data/season{N}.js` is a plain script:

```js
window.MR_ROBOT_DATA = window.MR_ROBOT_DATA || [];
window.MR_ROBOT_DATA.push({ season, title, year, episodes: [...], events: [...] });
```

See `data/sample.js` for a complete example of every field. The loader is defensive:

- Missing season files are skipped.
- Real-world dates may be `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. Partial dates are drawn
  hollow, placed mid-period and labelled `~`.
- `storyDate: null` and empty arrays are fine.
- A missing or invalid `relation` is computed from the dates (within 30 days counts as concurrent).
- Events pointing at unknown episodes get a placeholder episode.
- Duplicate ids are de-duplicated.
- Real-world incidents shared by several events are merged in the Reality view.

Only `http(s)` source URLs are rendered as links. All data text is inserted with
`textContent`.

## Disclaimer

A fan-made, educational project. It isn't affiliated with USA Network, NBCUniversal or
Universal Cable Productions. Never attack systems you don't own or have permission to test.
