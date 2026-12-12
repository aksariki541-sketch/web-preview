# BUILD-REPORT.md — Seam, Zero-CLS & Honest Motion · `web` & `rikimusicfy` v3.15.40

> Unified iteration on top of `spectral-room-2026-12-12` (`7c66d77` / `d93cd6e`).
> Engine `/experience/` & `web/` (`scrollcraft.js` MD5 `712aa96ea865645907089db6c4737500`,
> `scrollcraft.css` MD5 `d8f7ce998bdb104a6a5938cf51ea70e7`) **byte-identical** to
> `nateherkai/scroll-craft@75d81f7` (v0.3.1). Home SPA `public/scrollcraft.js`
> (vendored v3.10.3, `cb95e568…`) untouched.

## 1. What changed

### `/experience/` (`rikimusicfy/public/experience/` → `web/experience/` `?v=20261212a`)
- Closed all cue windows inside `0..1` (`Beat 1 0 0.42 0 0.08`, `Beat 2 0.41 1 0.05 0`,
  `h2 0.415 1 0.05 0`, `chip 0.46 1 0.08 0`, `.peak__copy 0 1 0.10 0.035`),
  replacing `to=1.04` holds that rode under `.site-bar` on unpin.
- `--exp-hero-unpin`, `--exp-chip-unpin`, `--exp-handoff`, `--exp-rail-enter`,
  `--exp-rail-unpin` carry plane continuity without dark gaps or copy overlap.
- Opaque pinned stage grounds: Act 3 `#0f0b16`, Act 4 `#0a0710` (alpha ≥ 0.99).
- `syncPeakSequence()` + `bindCraftRead()` + `framesReady`: entry pre-roll
  `entryT*0.08`, pin `0.08 + p*0.92` (`FRAME 32/32` at `p=1`), resolved exit hold
  (`data-sc-verify-hold="true"`), nearest-decoded-frame anti-blank fallback.
- Mobile `.chrome-fade` (chapters 1–3), Act 2 figcaption & `320×568`/`360×640`
  safe zones; physical angle-holding `.close__vinyl`; `dt`-based FFT attack/decay
  + `setBodyVar` dirty checks; three-band mote resonance (`spectralMoteEnergy`)
  integrated from `d93cd6e`.

### `web` `/` (prerender `v=c9a7fd1845`)
- Pre-paint `splash-skip` (repeat session & reduced motion) + ~260ms first-visit
  stamp / 320ms fade (450ms safety).
- Idle-deferred + offscreen-disposed WebGL lanyard (`requestIdleCallback` 900ms
  cap, `IntersectionObserver` `rootMargin: 0px`, guarded `syncLanyard()`); unified
  `<900px` `.hero-lanyard` height `clamp(340px, 56svh, 460px)` (0px static↔WebGL CLS).
  Tiering (`detectLanyardWebGL()`): software GL (SwiftShader/llvmpipe), Data Saver,
  and coarse-pointer phones keep the static poster (`lanyardTier`), cutting worst
  boot longtask from **6,834ms → 228ms**; hardware fine-pointer desktops mount on
  idle, dispose offscreen, and remount on return.
- `.stack { grid-template-columns: minmax(0,1fr) }` + centered full-bleed `#ascent`
  (`--ra-vw` from `clientWidth`) — 0 horizontal overflow at 768px; valid `--cy`
  hero-letter scatter.
- `#ascent` cues close `0.90→1.0`, rail `tabindex="-1"` when closed/offscreen,
  exact `2.023 · Puncak Telaga Angin` snap, larger mobile peak labels.
- Multiplicative `paintChrome()` (no `!important` HUD resurrection) + group
  `--ra-chrome-o` on `.sc-is-split.is-under-chrome` so split headings dissolve
  before touching `.site-header` without fighting engine unit reveals.
- `dt`-based momentum/lean/`ascentGust` (monotonic) + `bandTick` wake-up; settles
  to exact `0`.
- Fixed-height `.cs-trace` slot (59px + 12px margin) with dashed empty placeholder
  and single-row keyboard-scrollable chip rail (`tabindex="0"` when scrollable,
  right-edge fade until `is-at-end`) — zero 72px climb CLS.
- Three-band MusicfyRik card spectrum (`--ra-bass-level`, `--ra-treble-level`,
  `--ra-md-level`) integrated from `7c66d77`; all three reset to `0` on pause.
  Demo `AudioContext` is created/resumed synchronously inside the play click
  gesture (iOS Safari / mobile WebView safe; idempotent with `play` event).

### `rikimusicfy` Home (`v3.15.40`, SW `musifyrik-static-v149` / `UPDATE_READY` 113)
- True 33⅓ rpm (`200°/s` from `dt`) angle-holding `.bento-record`, `.bento-orbit`,
  `.listening-disc > span`; real `--mr-band-1..5` bars without transition resets;
  weighted `--mr-bar-w` scroll ripple; live ≥4.5:1 `.featured-edition` badge +
  `.home-featured-play::after` groove ring.
- **Lite mini-player hotfix:** `html[data-adaptive-performance="lite"]` hides only
  `.mr-fp-waves` and `#mini-player-inner::after`; `#mini-player-inner` keeps
  `display: flex` and full interactivity (fixes 0×0 collapse on ≤4-core / ≤4 GB /
  reduced-motion devices).

## 2. Verification (unified merge tree)

### `web` (prerender `v=c9a7fd1845`)
- `check:seo`: **63/63** (0 warnings, 0 failures).
- `test:seams`: **242/242**.
- `test:motion`: **197/197** (incl. split bass/treble + three-channel zero reset).
- `test:sky`: **20/20** · `test:experience`: **24/24** · `test:living`: **21/21** · `test:journey`: **27/27**.
- **Total: 531/531 browser checks + 63/63 SEO (594 checks).**

### `rikimusicfy`
- `lint`: Syntax OK (**209 JS files**) · `test:api`: **124/124** · `build:release`: OK (idempotent).
- Full Playwright suite (`--workers=1`, full Chrome `chromium-1243`, `DISPLAY=`):
  **173/173 passed (18.3m, 0 failed, exit 0)** — includes `liquid-midnight` 11/11,
  `playlist-share` 5/5, `scrollcraft-liveness-v1540` 10/10, `scrollcraft-spectral-room-v1540` 2/2,
  `ui-assets` 4/4, multi-tab & login-guard suites.

### Official `shoot.mjs` & visual proof (`proof/`)
- `web` desktop 1440×900 & mobile 390×844, `/experience/` desktop & mobile:
  no dead scroll, all sampled cues ≥ 4.5:1, zero console errors (see `proof/*/report.json`
  and `proof/*/sheet.jpg`).
- `proof/home-*-{rest,playing}.jpg`: Home at rest and during real audio-clock playback.
- `proof/basecamp-trace-*.png`: Basecamp with populated summit/filter/command chips.
- Documented `shoot.mjs` text-keying artifacts (live altimeter `1.974mdpl` string;
  sparse `HUBUNGI SAYA` sample inside header fade zone) are explained in the
  verification doc with direct probe values (`o=1` plateaus confirmed).

## 3. Production (Vercel `READY` & live recheck)

- **`mywebriki` (`web` `da15075`):** `dpl_6AFsMmmDpEWPcr7MYHTGK7qECLG2` **READY**
  (66.4 s, `aliasError: null`) → `https://protofolioriki.my.id` serving `v=c9a7fd1845`
  and `/experience/` `?v=20261212a`.
- **`rikimusicfy` (`8886073`):** `dpl_FHSsRtEBB7prLDkdXHcF5vPET342` **READY** (60.9 s)
  → `https://rikimusicfy.vercel.app` (`3.15.40`, SW `musifyrik-static-v149` /
  `UPDATE_READY` 113); sibling `rikimusicfy-or9y` `dpl_9oJGfVqYYMDfy4ZPFSHJa1vgKwrx`
  **READY** (33.4 s).
- **Live checks:** `verify-live-v40.mjs --skip-pages` **64/64 passed (0 failed)** —
  upstream engine MD5s on all 6 live URLs, CSP/security headers, `/api/demo` HTTP
  206 + CORS driving real FFT (`md 0.028..0.031`, `bass 0.278..0.308`) on both
  desktop & mobile then exact `0` on pause, splash **808 ms** desktop / **727 ms**
  mobile, under-chrome dissolve/restore, zero climb CLS, exact `2.023` summit,
  closed HUD `0`, `FRAME 32/32` + opaque stages on both `/experience/` origins,
  opt-in Suara 33⅓ rpm + spectral motes + exact-zero pause & angle hold, guest
  Home badge **12.95:1** / no autoplay / `lite` intact / login guard & `/api/search`
  401 intact, **0 page errors**.
- **Live `shoot.mjs`:** all 6 production walks (`proof/live-*/`) report **no dead
  scroll**, all cues **≥ 4.5:1** (worst: web desktop **7.84:1**, web mobile
  **8.54:1**, `/experience/` desktop **5.81:1**, `/experience/` mobile **11.98:1**
  on both hosts), **0 console errors**.
- **Per-host throttle note:** a ~500-request/3-min burst from this sandbox IP
  briefly closed TLS on `rikimusicfy.vercel.app` only; `rikimusicfy-or9y.vercel.app`
  (same `READY` deployment) served the two live `/experience/` walks, and
  `rikimusicfy.vercel.app` returned HTTP 200 after ~3 min cooldown.
- **GitHub Pages:** `https://aksariki541-sketch.github.io/web-preview/` synced with
  subpath deltas (`.nojekyll`, relative favicon/404/manifest `./`,
  `<base href="/web-preview/experience/">`, canonical to `protofolioriki.my.id`,
  live player CTAs); final Pages live check recorded in
  `rikimusicfy/docs/verification/SCROLLCRAFT-2026-12-12-v31540.md`.

## 4. Not proven in this container
Physical iOS Safari momentum/Low Power Mode/safe-area insets, hardware GPU rendering
(SwiftShader used), authenticated Firebase user playback against production
(guest auth guard verified intact; UI playback uses local WAV / public `/api/demo`).
