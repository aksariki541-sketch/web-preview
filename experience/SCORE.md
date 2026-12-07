# SCORE.md — the scroll score

Page grammar: **rhythmic cutlist**. Five acts, five cuts, no device repeated
back-to-back, four distinct device families (`pin`, `flow`, `pan`, `scrub`).
Only one scrub act (the skill allows at most two). Closing act is the last
element on the page, with its footer inside the sticky stage.

| # | Act | Device | Span | Ground drift | What moves |
|---|-----|--------|------|--------------|------------|
| 1 | Recognition | `pin` + parallax + pointer spotlight/tilt | 2.15vh | `#0c0912` | 4 independent planes; two overlapping copy beats; platter turns 320°; warm light follows the pointer |
| 2 | Tension | `flow` + `data-sc-in` stagger | natural | `#120e1a` | editorial reveal + 4 sequential beats; sticky room photo; live phase label (`Alur · Cari` … `Alur · Offline`) |
| 3 | Range | `pan` + tilt | 3.3vh | `#0f0b16` | horizontal tracklist A1/A2/B1/B2; click/Enter centers a card; center card pulses its waveform |
| 4 | **Peak** | `scrub` · 32-frame image sequence + low-res frame-echo backdrop | 2.8vh (dwell 0.30) | `#0a0710` | record turns, tonearm lowers, gold arc fills, waveform assembles; copy greets & holds to late pin (`0 1 0 0.08`); reused decoded frames paint a blurred distant plane on phone entry/exit |
| 5 | Commitment | `pin` + spotlight + magnet | 1.5vh | `#0c0912` | 460ms staggered arrival (never blank before the end), scroll-turned vinyl, CTA drifts toward the pointer |

**Signature move:** the fixed transport bar (`experience.js`). Page scroll is
mapped to a 3:48 track; the bar is a real seek control (pointer drag, keyboard
arrows/Home/End, and an opt-in "play" that walks the timeline in ~58s). It is
not a scroll cue and not decoration — it changes where you are on the page.

**Refuse list honoured:** no identical feature-card grid (a horizontal
tracklist instead), no `01 / 06` counters (vinyl side positions in Act 3 and named listening phases in Act 2), no
scroll-to-explore nudge, no gradient text, no invented statistics, no fake
dashboard, no AI-purple gradient (the brand purple appears only as a 10%
pointer-lit ground in the closing act), no cream-and-brass artisan palette.

**Fingerprint** (for the registry, first build — nothing to clear):

| dimension | value |
|---|---|
| grammar | rhythmic cutlist |
| nav | fixed wordmark + one CTA label, no section links |
| hero | layered photographic planes, headline between them |
| act shape | 5 acts, quiet → quiet → sideways → peak → hush |
| close | pinned single sentence + one button + inline footer |
| signature move | draggable audio-transport seek bar for the page |

**Engineering constraints respected:** `scrollcraft.css` / `scrollcraft.js`
are copied verbatim from `nateherkai/scroll-craft` and never edited. The
engine publishes `--sc-p`; this build does not need to read it because the
sequence device is native. No inline `<script>` or `<style>` block is used, so
the folder drops into the production CSP (`script-src 'self'`,
`script-src-attr 'none'`) unchanged.
