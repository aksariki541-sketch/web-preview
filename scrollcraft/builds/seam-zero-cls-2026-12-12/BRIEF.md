# BRIEF.md — Seam, Zero-CLS & Honest Motion · v3.15.40

> Self-authored under explicit creative delegation: "pakai kan repo github di atas supaya web di atas makin hidup … cek hasilnya di [Vercel]".
> Unified iteration combining `7c66d77`/`d93cd6e` (spectral three-band room & card)
> with the seam, zero-CLS, under-chrome, platter-physics, and `lite` mini-player pass.

## Evidence before changes (contact sheets + `shoot.mjs` + seam walks)
- **`/experience/`:** `to=1.04` cue windows (v3.15.31/v3.15.34) never closed because engine `p` clamps at `1`; Beat 2, Act 1 chip, and Act 4 copy slid under `.site-bar` on unpin. Act 3 & Act 4 stages were transparent (previous act bled through). Engine `drawSeq()` reads clamped `a.p`, freezing frame 01 through the entry slide and leaving a blank canvas on cold instant cue jumps while frames were still decoding. Act 5 vinyl snapped to `0deg` on pause; FFT decay was frame-rate dependent.
- **`web` `/`:** forced 2.22–3.32s splash over prerendered HTML; Three.js R3F lanyard (`frameloop="always"`) mounted on idle even after scroll-away and toggled `.hero-lanyard` between `390px` (`.is-static`) and `620px` (canvas) — a 230px CLS on every hero exit/return; `.sc-is-split { opacity: 1 !important; }` nullified inline `paintChrome()` fades so `MINAT & FOKUS` / `MENDAKI GUNUNG` hard-clipped under the sticky header; `!important` chrome fade resurrected closed `#ascent` HUD (`0.695` at `y=6399`); implicit grid track caused 768px horizontal overflow; invalid `%` modulo in hero `--cy`; `#ascent` cues held into `#contact` and rounded summit to `2.022`; `.cs-trace[hidden] { display: none }` caused a 72px CLS when climb milestones appeared; frame-rate-dependent momentum/gust.
- **`rikimusicfy` Home:** fake `mr-sound-bar` keyframes + per-frame CSS transitions fought real `--mr-band-*`; 3 rpm / 7.5 rpm keyframe platters snapped to `0deg` on pause; `01 / DAILY MIX` counter at ~1.6:1 contrast; **critical pre-existing v3.15.30 bug:** `html[data-adaptive-performance="lite"] #mini-player-inner { display: none !important; }` collapsed the mini-player to 0×0 on ≤4-core, ≤4 GB RAM, or reduced-motion devices.

## Authored direction
- **Grammar & fingerprints:** unchanged on both sites (`FINGERPRINTS.md`, 0/6 dimensions changed). Portfolio stays chaptered editorial → 2.023 mdpl pinned ascent → Basecamp; `/experience/` stays the five-cut `pin → flow → pan → scrub → pin` rhythmic cutlist with the 03:48 page transport.
- **Seam contract:** every cue closes inside `0..1`; unpin continuity is carried by opaque stage grounds and dedicated `--exp-*-unpin` / `--exp-handoff` planes, never by copy holding past `p=1`.
- **Honest physics:** platters integrate `dt` at true 33⅓ rpm (`200°/s`) only while audio is audibly playing and hold their exact angle on pause; FFT attack/decay uses `elapsedMs`; bars read real `--mr-band-*` without per-frame transition resets; scroll ripples are weighted and settle to invisible.
- **Zero layout shift:** static poster and WebGL lanyard share one responsive box; Basecamp visitor trace reserves a fixed 59px (+12px margin) slot with an empty-state placeholder and a single-row keyboard-scrollable chip rail.
- **Progressive enhancement & security:** no autoplay, no new rAF loops, no engine edits, no weakened `asset-guard`/CSP/auth. Reduced motion, `lite` mode, and missing-engine paths stay fully visible and interactive.

## Acceptance
1. `shoot.mjs` on `web` `/` and `/experience/` (desktop 1440×900 & mobile 390×844): no dead scroll, all sampled cues ≥ 4.5:1, zero console errors.
2. Four-viewport seam walk (`1440×900`, `390×844`, `360×640`, `320×568`): zero sticky-header hits, zero copy overlaps, opaque Act 3/4 grounds, `FRAME 32/32` at `p=1`, anti-blank fallback on delayed-frame instant jump.
3. Under-chrome walk (light & dark, desktop & mobile): split headings reach group opacity `0` before `headerBottom`, restore to `1` below header, and closed `#ascent` HUD never resurrects.
4. Zero-CLS walk: document height and Basecamp/footer offsets identical before/during/after climb; hero height identical between `.is-static` and canvas state; overflowing chip rail is keyboard-scrollable (`tabindex="0"`) and clears edge fade at end.
5. `lite` / reduced-motion: mini-player remains visible (`display: flex`, ≥50px tall) and opens Full Player; platters and bars stay static; three-band room & card channels settle to exact `0.000` on pause.
6. Full regression suites green on the unified merge tree; Vercel production deployments `READY` and rechecked live; `web-preview` GitHub Pages mirror synced with subpath deltas intact.
