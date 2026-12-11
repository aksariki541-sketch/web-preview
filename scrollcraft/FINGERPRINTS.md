# Fingerprints

Every site you build with **scroll-craft** gets one row here, appended after it
ships. The registry exists so your next build can prove it is a different page
rather than a re-skin of one you already made.

This file is **yours**. It starts empty on purpose: the gate is about not
repeating *yourself*, so it has nothing to say until you have built something.

The rules and the gate live in the skill's
`references/uniqueness.md`. Short version:

**A new build must differ from EVERY row below on at least 4 of the 6
dimensions.** Four against each row individually, not four on average across the
table. If a planned build fails, change the plan. Never edit a row to make room
for it.

The six dimensions are: **grammar**, **nav treatment**, **hero device**,
**act-sequence shape**, **close pattern**, **signature move**.

Dimension 6 is free, because a signature move is unique by definition. So the
gate really asks for three more out of the remaining five, and a build that
changes only grammar and world will fail it.

---

## The registry

| Build | Grammar | Nav treatment | Hero device | Act-sequence shape | Close pattern | Signature move | World | Port |
|---|---|---|---|---|---|---|---|---|
| `web` · Pendakian 2.023 mdpl | Chaptered editorial (card-stack chapters + pinned peak) | Sticky opaque top bar + walking theme-toggle stickman + bottom-left altimeter | 3D WebGL lanyard over topographic contour planes + ghost display type | 7 flow chapters → pinned cinematic ascent peak (`#ascent`, span 2.8) → contact basecamp | Split contact card + live summit basecamp readout (2.023 mdpl, WITA clock) | Scroll-scrubbed mountain traverse built from 5 real summits (`TEKS.hiking.peaks`) with altitude-mapped climber + draggable elevation rail | Generated dawn sea-of-clouds sky plate + SVG ridgeline + drifting mist | `/` (`index.html`) |
| `/experience/` · Ruang dengar 33⅓ rpm | Rhythmic cutlist | Fixed wordmark + CTA header + fixed draggable 03:48 audio-transport bar + cue pins | Layered photographic listening-room planes with headline between them + floating now-playing chip | 5 cuts: quiet pin → document flow → sideways tracklist pan → 32-frame needle-drop scrub peak (dwell 0.30) → hush pin | Pinned single sentence + one CTA + small vinyl play/preview button + inline footer | Fixed audio-transport seek bar mapping page scroll to 03:48 track (drag, arrows, opt-in play walk) + scratchable Act 4 platter + opt-in Web Audio room spectrum | Dark warm-lamp turntable room plate, hero room photo, blurred decoded-frame echo canvas, conic groove rings | `/experience/` (portfolio mirror; source `rikimusicfy/public/experience/`) |

---

## What is taken

Add a bullet here whenever a build claims something a later build should avoid
reusing: a grammar, a nav treatment, a close pattern, a signature move, an
act-count-and-length band. The shared columns are what the next build inherits
as a constraint, so writing them down is the whole point.

- **`web`**: altitude-mapped SVG mountain traverse (`#ascent`) whose climber X
  coordinate is proportional to real peak elevation (0 → 2.023 mdpl), paired
  with a bottom-left page altimeter and a walking stickman theme toggle. Future
  builds in this workspace must not reuse the mountain-ascent scrubber or the
  altimeter rail as their signature move.
- **`/experience/`**: fixed bottom audio-transport bar that maps whole-document
  scroll onto a 03:48 track (real drag/keyboard seek + opt-in 58 s walk + chapter
  cue pins), paired with a 5-cut `pin → flow → pan → scrub → pin` needle-drop
  sequence and fixed wordmark chrome. Differs from `web` on all 6 dimensions
  (6/6 ≥ 4); future builds must not reuse the page-as-03:48-track transport bar
  as their signature move.
- **`web` (living refresh 2026-12-10 · v3.15.35)**: dwell-triggered HUD field note in
  `#ascent` computed from real `TEKS.hiking.peaks` elevation deltas (850 ms
  stillness, instant hide on scroll), plus a Basecamp visitor-trace block
  (`.cs-trace`) that carries real visitor selections (climbed altitude / selected
  peak, project filter, Christy MD command, MusicfyRik demo play) into the
  prefilled WhatsApp inquiry CTA. Also claims the exact-landing horizontal rail
  contract (`data-sc-pan="0"` + `padding-right: calc(48vw - 0.5 * card-width)`)
  shared with `/experience/` so the final track card lands at 52vw at `p=1`
  without mobile overshoot.
- **`web` (living refresh 2026-12-11 · v3.15.38)**: interactive Journey Ledger in
  `#timeline` (`.tl-item-btn` + `.tl-companion` artifact readout + `.tl-inline-artifact`
  on `<900px`) where each milestone from `TEKS.timeline.items[].artifact` exposes
  its real project stack and deep-links into the matching project filter or live
  artifact, auto-releasing manual selection after >80px (setelah masa tenggang 350ms) of scroll. Also claims
  touch-scroll hero plane separation (ghost type < contour < 3D lanyard via
  `--ra-hero-p` on coarse pointers).
- **`/experience/` (living refresh 2026-12-11 · v3.15.38)**: sound-driven platter
  physics (`--room-spin` integrated at 33⅓ rpm only while `audioPlaying()`, holding
  angle on pause) + FFT-channel room EQ (`--room-eq-a/b/c`, treble `--room-high`)
  with calm-at-rest muted state (no idle GIF loops), and signed scratch-RPM
  readout (`GOSOK ±N`) with `--scratch-bend` halo twist on Act 4.

---

## Appending a row

After shipping, add one line to the table and one bullet to **What is taken** if
the build claimed something new. Fill every column. Say what the build shares
with existing rows.

Rows are append-only. A build that has been superseded stays in the table,
because the space it occupies is still occupied.

---

## Worked example

The skill's author kept a registry of twelve builds across eight page grammars.
If you want to see what a filled-in table looks like, and which shapes tend to
collide, read `EXAMPLES.md` in the scroll-craft repository. Treat it as
illustration only: those rows are somebody else's builds and they do **not**
constrain yours.
