> **Catatan integrasi portfolio (disinkronkan ke v3.15.40 · 12 Desember 2026):**
> folder ini disalin dari `rikimusicfy/public/experience/` dan disajikan di
> `/experience/` pada `protofolioriki.my.id`. Navigasi merek dan semua 4 CTA
> pemutar diarahkan ke `https://rikimusicfy.vercel.app/` (menggantikan domain
> lama `musicfyrik.web.id` yang kini 402 `DEPLOYMENT_DISABLED`); tautan
> "← Portfolio Riki" di footer kembali ke halaman portfolio. Aset lokal memakai
> `?v=20261212a`. `scrollcraft.js`, `scrollcraft.css`, `experience.js`,
> `room-living.js`, `BRIEF.md`, `SCORE.md`, `VERIFIKASI.md`, dan `assets/`
> byte-identik dengan sumber; hanya `index.html` (`<base>`, canonical, robots,
> tautan live, `?v=`) dan `theme.css` (`.foot__portfolio`) memiliki delta
> integrasi portfolio. v3.15.40 menutup seluruh cue di dalam `0..1` (tanpa
> `to=1.04` yang menembus `.site-bar` saat unpin), membuat panggung Act 3 & Act 4
> opaque, menambah pre-roll + fallback anti-blank sekuens 32 frame Act 4,
> `.chrome-fade` mobile, rotasi fisik `.close__vinyl`, serangan/peluruhan FFT
> berbasis `dt`, dan resonansi tiga kanal debu cahaya (`spectralMoteEnergy`).
> Verifikasi: `npm run test:experience`, `npm run test:sky`,
> `npm run test:seams`, dan `docs/verification/SCROLLCRAFT-2026-12-12-v31540.md`
> di repo `rikimusicfy`.

# rikimusicfy · scroll experience

A scroll-driven companion page for **rikimusicfy**, built by actually applying
[`nateherkai/scroll-craft`](https://github.com/nateherkai/scroll-craft):
its engine is included verbatim, its design floor is followed, and the page is
authored as semantic HTML with `data-sc-*` devices instead of a config object.

It is **additive**: it does not replace, edit, or break the React player,
Firebase auth, the service worker, or `guard-lock.js`. It lives at
`/experience/` on the same origin.

```
experience/
├── index.html            semantic page, 5 acts, no inline script/style
├── theme.css             six colour tokens + Inter + our own classes only
├── experience.js         the signature move: transport / seek bar
├── scrollcraft.css       ⛔ engine, verbatim from the skill repo
├── scrollcraft.js        ⛔ engine, verbatim from the skill repo
├── assets/
│   ├── hero-room.webp      photographic hero plate (generated locally)
│   ├── hero-plate.webp     darkened far plane
│   ├── frames/01..32.webp  32-frame needle-drop sequence (~300 KB total)
│   ├── fonts/              the live site's own Inter woff2 files
│   ├── rikimusicfy.svg     the live site's own brand mark
│   └── proof/contact-sheet.jpg
├── BRIEF.md              self-authored brief (creative delegation)
├── SCORE.md              scroll score, device families, fingerprint
├── VERIFIKASI.md         headless-browser verification results
└── tools/verify.cjs      re-runnable check (needs playwright-core + Chrome)
```

Total payload ≈ **780 KB**, all local, no external CDN, no API keys, no build
step. Works offline once cached.

## Preview locally

```bash
cd web                       # the folder that holds experience/
python3 -m http.server 8123
# open http://127.0.0.1:8123/experience/
```

## Integrate into the real site

The source of the web app is in the repo `aksariki541-sketch/rikimusicfy`
(referenced by the `musifyrik-apk` README); the local `web` clone points at a
separate private `web` repo. Whichever one is the deploy source:

1. Copy this whole folder to `public/experience/` (Vite serves `public/` as-is).
   Deployed URL becomes `https://rikimusicfy.vercel.app/experience/` (canonical
   Vercel app; `musicfyrik.web.id` returned 402 `DEPLOYMENT_DISABLED` and
   `rikimusicfyv2.vercel.app` is retired).
2. Add one link anywhere in the app, e.g. in the profile/settings menu or on
   the boot screen:

   ```jsx
   <a href="/experience/">Ruang untuk musikmu ↗</a>
   ```

   Optional: make it the pre-auth landing route. Do **not** rename the folder
   — the asset paths are relative and the CSP is origin-scoped.
3. Push. Vercel builds/deploys from the connected repo automatically.

### Why this survives the production CSP

The live site sends:

```
script-src 'self' ...; script-src-attr 'none';
style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:;
font-src 'self' data:; frame-ancestors 'none'
```

This folder uses **only external** CSS/JS files, no inline `<script>`, no
`on*` handler attributes, same-origin fonts/images, and `data:` only for the
engine's grain SVG (already allowed by `img-src`). `style="--h:…"` on the
waveform bars is an inline *style*, which `style-src 'unsafe-inline'` permits.
Nothing needs a CSP change. The Android WebView wrapper also keeps working,
because the origin stays on an allowed app host (`rikimusicfy.vercel.app` and
`rikimusicfy-*` Vercel previews).

## What actually feels alive

- Scroll scrubs a 32-frame photographic needle drop (record rotation, tonearm,
  gold progress arc, assembling waveform) — no video, no ffmpeg.
- The page ground drifts between five aubergine values as you travel.
- Four independent hero planes move at different rates; a warm light follows
  the pointer; the photo panel and track cards tilt toward it.
- A horizontal tracklist replaces the usual feature-card grid.
- Act 4 memadukan kanvas sequence tajam dengan bidang latar blur beresolusi
  rendah dari frame yang sama (tanpa unduhan tambahan), plus zona aman tersendiri
  untuk copy, stamp frame, dan transport di HP pendek maupun tinggi.
- The transport bar is a real seek control: drag it, use arrow keys, or press
  play to walk the whole page like one 3:48 track.
- `prefers-reduced-motion` disables autoplay and all pointer/parallax motion
  while keeping every reveal and the full sequence legible.

## Credits

- Engine + design standard: `nateherkai/scroll-craft`, MIT. Copied verbatim.
- Brand assets (Inter, mark, copy): the deployed rikimusicfy app.
- Hero photograph and 32 frames: generated locally for this build.

See `VERIFIKASI.md` for the browser pass before you deploy.

## Pembaruan ruang dengar hidup (8 Desember 2026)

Disinkronkan dari `rikimusicfy/public/experience/`: kini dilengkapi
`room-living.js` (debu cahaya ruang, kedalaman pointer hero, piringan Act 4 yang
bisa di-scratch dengan drag mendatar) serta tombol **Suara** opsional di bilah
transport yang memutar `assets/room-demo.mp3` dan menyalakan spektrum Web Audio
nyata tanpa autoplay. Diverifikasi lewat `npm run test:sky` & `npm run test:experience`.

## Sambungan mulus & bidang hidup tambahan (v3.15.31 · 25 Januari 2027)

Disinkronkan dari `rikimusicfy/public/experience/` v3.15.31 (saat itu tautan pemutar
masih `musicfyrik.web.id` dan `?v=20270125a`; lihat v3.15.34 di bawah): Beat 2 Act 1 kini tahan sampai unpin sehingga tidak ada lagi
frame gelap kosong pada slide keluar; copy Act 4 disembunyikan selama slide masuk
lalu menyapa setelah panggung mengunci di atas bilah transport; ditambah alur
piringan + spotlight pointer pada foto Act 2, panel pembuka Act 3 yang larut
sebelum terpotong, riak gelombang kartu Act 3 saat digulir, dan kilau pointer pada
piringan penutup Act 5. Semua bidang baru statis pada `prefers-reduced-motion`.
Diverifikasi lewat `npm run test:experience`, `npm run test:sky`, dan `test:motion`.


## Pembaruan sambungan & host hidup (v3.15.34 · 10 Desember 2026)

Disinkronkan dari `rikimusicfy/public/experience/` v3.15.34 (`b64ca21`):
- Semua tautan pemutar (merek, CTA header, CTA penutup, tautan transport) kini
  mengarah ke `https://rikimusicfy.vercel.app/` — domain `musicfyrik.web.id` lama
  membalas `402 DEPLOYMENT_DISABLED`; cache-bust portofolio `?v=20261210b`.
- Act 1 `.hero__chip` tidak lagi memadukan `data-sc-cue` + `data-sc-parallax` pada
  satu elemen; drift memakai individual `translate` di `theme.css` dan cue
  `0.45 1.04 0.16 0.01` menahan plateau penuh sampai unpin (tanpa peringatan
  `CUES THAT NEVER PEAK` di `shoot.mjs`).
- Act 4 `.peak__copy` menjadi `0 1.04 0.095 0.01` (menggantikan `0 1 0.10 0.04` di
  catatan v3.15.31): tetap tersembunyi saat slide masuk, menyapa penuh setelah
  lock di atas transport, dan tahan 1 sampai unpin sehingga tidak ada 3 frame
  piringan gelap kosong sebelum disapu opaque stage Act 5.
- `scrollcraft.js`, `scrollcraft.css`, `experience.js`, `room-living.js`, `SCORE.md`,
  `BRIEF.md`, dan `assets/` identik byte dengan `rikimusicfy/public/experience/`;
  hanya `index.html` (`<base>`, canonical, tautan live, `?v=`) dan `theme.css`
  (`.foot__portfolio`) memiliki delta integrasi portfolio.

## Sambungan tertutup, panggung opaque & pre-roll sekuens (v3.15.40 · 12 Desember 2026)

Disinkronkan dari `rikimusicfy/public/experience/` v3.15.40 (`?v=20261212a`):
- Seluruh `data-sc-cue` menutup di dalam `0..1` (menggantikan `to=1.04` yang
  membiarkan Beat 2, chip Act 1, dan copy Act 4 terbawa unpin menembus
  `.site-bar`); `--exp-hero-unpin`, `--exp-chip-unpin`, `--exp-handoff`,
  `--exp-rail-enter`, dan `--exp-rail-unpin` menjaga kontinuitas bidang tanpa
  celah gelap maupun tumpang-tindih copy.
- `.act--rail .sc-stage` (`#0f0b16`) dan `.act--peak .sc-stage` (`#0a0710`)
  kini opaque penuh (tidak ada bleed-through babak sebelumnya).
- `syncPeakSequence()` di `experience.js` memutar pre-roll sekuens saat slide
  masuk (`entryT*0.08`), mencapai `FRAME 32/32` tepat di `p=1`, menahan frame 32
  secara sadar saat keluar (`data-sc-verify-hold="true"`), dan melukis frame
  terdecode terdekat saat lompat instan di jaringan lambat (anti-blank).
- `.chrome-fade` mobile (babak 1–3), figcaption Act 2 & zona aman `320×568` /
  `360×640`, `.close__vinyl` berotasi fisik yang menahan sudut saat jeda, serta
  serangan/peluruhan FFT `--room-*` berbasis `dt` (`elapsedMs`) + `setBodyVar`
  di `room-living.js`.
- Kanvas debu cahaya yang sudah ada membaca tiga kanal FFT nyata (bass radius/
  angkat, mid alpha hangat, treble kerlip; `spectralMoteEnergy`) tanpa rAF baru
  dan kembali tepat `0` saat hening/reduced-motion.
- Diverifikasi lewat `npm run test:experience` (24/24), `npm run test:sky`
  (20/20), `npm run test:seams` (termasuk paritas mirror `/experience/`), dan
  `shoot.mjs` desktop & HP (no dead scroll, semua cue ≥ 4.5:1).
