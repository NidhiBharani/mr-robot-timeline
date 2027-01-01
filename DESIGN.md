# DESIGN.md — `fsociety://timeline`

Mr. Robot cyberattack breakdowns for beginners. A fun hacker terminal that still
reads like a friendly explainer.

## 1. References & what we took from them

| Reference | Takeaway |
|---|---|
| The show's own screens (Kali, xterm, `candump`, the fsociety mask, red title card) | Real terminals, not movie-hacker 3D. Dark green-black, phosphor green, **one** red accent for fsociety branding. Lower-case, file-name episode titles (`eps1.0_hellofriend.mov`) are a big part of the show's identity, so we show them prominently. |
| cool-retro-term / CRT CSS write-ups (CSS-Tricks "old timey terminal", crt-css, vault66-crt-effect) | Scanlines as a pseudo-element overlay, soft text glow, vignette. Their own guidance: use effects as accents, avoid strong flicker, give users a way out. So: subtle static scanlines, very gentle glow, no flicker loops. All of it is behind a **CRT effects** toggle and off for motion under `prefers-reduced-motion`. |
| Hacker-themed sites / TUIs (window chrome, `[ OK ]` boot logs, ASCII rules) | Window title bar with a fake path, bracketed buttons `[ reality ]`, box-drawing dividers, a prompt dock at the bottom. |

Sources: [The World: How realistic are the hacks in Mr. Robot?](https://theworld.org/stories/how-realistic-are-hacks-mr-robot),
[HackerTarget: hacker tools of Mr. Robot](https://hackertarget.com/hacker-tools-mr-robot/),
[CSS-Tricks: old timey terminal styling](https://css-tricks.com/?p=275830),
[crt-css](https://github.com/Torodem/crt-css),
[vault66-crt-effect](https://unpkg.com/vault66-crt-effect@3.1.1/README.md).

## 2. Principles

1. **Terminal look, beginner content.** The chrome is a terminal. The text is written
   for someone who has never opened one.
2. **Never force typing.** Every command has a button, link or chip that does the same thing.
   The prompt is a fun extra and a power-user shortcut.
3. **The story is the spine.** Season, then episode marker, then events in story order.
   Real-world events hang off the story events.
4. **Effects are optional.** CRT, glow, boot animation and cursor blink can all be
   turned off, and turn themselves off under reduced motion.

## 3. Palette (dark only; a terminal is a dark medium)

Contrast ratios measured with the dataviz skill's `contrast()` (WCAG 2) against `--bg` / `--surface-2`.

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--bg` | `#0a0f0b` | page (green-tinted black) | |
| `--surface` | `#0f1711` | panels, cards | |
| `--surface-2` | `#16231a` | raised / hover | |
| `--line` | `#1f3326` | hairlines, axes, grid | decorative |
| `--fg` | `#c8f7d2` | **body text** (soft mint, less tiring than pure #0f0) | 16.3 / 13.7 |
| `--fg-strong` | `#ecfff0` | headings | 18.5 |
| `--accent` | `#39ff7a` | phosphor green: prompt, links, focus, episode markers | 14.5 / 12.2 |
| `--muted` | `#86c896` | secondary text, meta | 9.9 / 8.3 |
| `--dim` | `#5f9a6e` | tertiary text (≥ 4.9 everywhere) | 5.8 / 4.9 |
| `--red` | `#ff5555` | fsociety brand, danger, easter eggs | 6.2 |
| `--amber` | `#ffb000` | spoiler warnings, realism meter "exaggerated" end | 10.6 |

Body text passes WCAG AA by a wide margin (and AAA). Green-on-black is kept but never
below 4.5:1 for any text.

### Data-viz colors (relation to episode air date)

The relation is a 3-value identity encoding used on **every** chart and badge. It ran
through `validate_palette.js --mode dark --surface #0a0f0b --pairs all`
(all-pairs, because markers can land next to each other anywhere on the axis):

| Relation | Hex | Shape (secondary encoding) | Label |
|---|---|---|---|
| before | `#3987e5` blue | ● circle | "happened BEFORE the episode" |
| concurrent (≤ 30 days) | `#c98500` amber | ■ square | "around the same time" |
| after | `#d55181` magenta | ◆ diamond | "AFTER the episode — the show got there first" |

Validator result: lightness band PASS, chroma PASS, CVD worst ΔE 13.2 (deutan) PASS,
normal-vision worst ΔE 19.3 PASS, contrast ≥ 3:1 PASS. The episode air date is a separate
mark type (a vertical phosphor-green reference line), not a 4th categorical color.
Per the skill: **text never wears these colors**. Badges use a colored shape next to
normal text.

## 4. Type

System monospace stack, no web fonts and no CDN:
`ui-monospace, "SF Mono", "JetBrains Mono", "Cascadia Code", "Fira Code", Menlo, Consolas, "DejaVu Sans Mono", "Liberation Mono", monospace`.
A **readable prose** toggle (`Aa`) swaps long-form paragraphs to the system sans stack
for readers who struggle with monospace. Off by default to keep the vibe.

Scale (≈1.25): 12 · 13 · 14 · **16 (body)** · 20 · 25 · 32. Line-height 1.65 for prose,
1.3 for headings. Prose measure capped at 72ch. Uppercase + letter-spacing only for
tiny labels.

## 5. Layout

```
┌ title bar: ● ● ●  fsociety@e-corp:~/s1$      [spoilers][crt][Aa] ┐
│ nav: [ timeline ] [ reality ] [ glossary ] [ help ]              │
├──────────────────────────────────────────────────────────────────┤
│ view (max 1100px)                                                │
│  timeline: season tabs → filter row (search · categories ·      │
│  difficulty) → vertical rail with episode markers and event cards│
│  event: breadcrumb, header, sections, mini correlation chart     │
│  reality: overview strip chart + chronological log               │
├──────────────────────────────────────────────────────────────────┤
│ prompt dock: output (collapsible) + `guest@fsociety:~$ _`        │
└──────────────────────────────────────────────────────────────────┘
```

- **Timeline** is a vertical rail (it works on phones without horizontal scrolling).
  Episode markers are big nodes on the rail: `S01E01`, `eps1.0_hellofriend.mov`, air date
  and event count. Episodes with no logged events still show a node so the story
  doesn't skip, dimmed.
- Filters sit **in one row above the content they scope** (dataviz rule) and show
  "showing N of M".
- **Deep dive** is its own route (`#/event/<id>`), so it deep-links, back works, and it
  has the full width on mobile. Prev/next walk the story order across seasons.
- Mobile (< 720px): all four nav items stay on screen (short labels, no brackets), the rail moves to the left edge,
  the prompt dock stays docked, and inputs use a 16px font so iOS doesn't zoom.
  Main controls are at least 44px tall, and the first tap on a Reality chart point previews it, the second opens it.

## 6. Visualizations (dataviz skill applied)

**Form.** Both charts show *when* things happened relative to an anchor, so the form is
a **one-axis date strip** (a dot plot on time). One axis only, no dual axes.

**Mini correlation chart (deep dive)**
- One horizontal date axis. Domain = episode air date plus all real-world events, padded.
  Ticks are years, or months when the span is under 2 years. Solid 1px hairline axis, no dashed rules.
- Episode air date: vertical 2px phosphor line labelled `S01E01 aired`.
- Real events: ≥ 10px markers with a 2px surface ring, shape plus color per relation, and
  numbered direct labels (`1`, `2`…) that match the list below. We number them instead of
  writing names on the chart so labels never collide. Overlapping markers stack into lanes.
- Thin connector from each marker to the air-date line, so the gap reads as distance.
- Legend always present (3 series), with shape plus label.
- Hover **and focus** tooltip: date (with precision), name, gap ("3 months before").
  Hit area ≥ 24px.
- The list below the chart is the **table view**: every value is reachable without hovering.
- Approximate dates (`YYYY` / `YYYY-MM`) are placed mid-period and shown with a `~`
  plus a hollow marker.

**Reality vs Fiction (global)**
- Overview strip: lane 1 = FICTION (episode air-date ticks, green), lane 2 = REALITY
  (real-world events, relation-colored shapes, beeswarm-stacked). One shared date axis.
- Range presets in one row above the chart: `all time` · `2010–2020` · `show era (2015–2019)`.
  Presets come first, as the dataviz filter guidance says.
- Below it, the chronological **log** (table view): year headers, `[EP]` and `[IRL]` rows
  interleaved by date, each linking to the event deep dive.
- Filters (type / relation / search) scope both the chart and the log, so the numbers agree.
- Real-world events shared by several show events are merged into one row with multiple links
  (give them the same name and date in the data). The relation filter matches any linked episode.

## 7. Motion

| Thing | Motion | Reduced motion |
|---|---|---|
| Boot log | lines type in over about 2.4s, skippable by any key or click, shown once (localStorage) | printed instantly, closes after about 1s |
| Cursor | 1s step blink | static block |
| Route change | 140ms fade/slide-up | none |
| Cards | glow + 2px lift on hover/focus | glow only |
| CRT | static scanlines + vignette + text-glow; no flicker loop | scanlines kept static, toggle still works |

## 8. Accessibility

- Visible focus everywhere: 2px phosphor outline plus offset.
- Skip link, landmark roles, `aria-live` on the prompt output and on the filter result count.
- Glossary terms are real `<button>`s with tooltip on hover/focus, toggled on tap, closed by Esc.
- Spoiler content is hidden with a real "reveal" button. We don't rely on blur alone:
  the text isn't readable by screen readers until it's revealed.
- All data text inserted with `textContent` (XSS-safe); only `http(s)` URLs are linked.
- Keyboard: `/` focuses the prompt, `Esc` closes popovers and collapses the output,
  `←/→` step prev/next in the deep dive (when focus isn't in an input).
