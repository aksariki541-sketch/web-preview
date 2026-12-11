> **Catatan integrasi portfolio (disinkronkan ke v3.15.36 · 10 Desember 2026):**
> folder ini disalin dari `rikimusicfy/public/experience/` dan disajikan di
> `/experience/` pada `protofolioriki.my.id`. Navigasi merek dan semua CTA
> pemutar diarahkan ke `https://rikimusicfy.vercel.app/` (menggantikan domain
> lama `musicfyrik.web.id` yang kini 402 `DEPLOYMENT_DISABLED`); tautan
> "Portfolio Riki" di footer kembali ke halaman portfolio. Aset lokal memakai
> `?v=20261210e`. Sinkron v3.15.35 menambah rel Act 3 `data-sc-pan="0"` dengan
> pendaratan presisi 52vw sampai kartu B2, judul kartu 2–3 kata, liner note dwell
> Act 4 (`#peakDwellNote`) yang bebas sentuhan stamp/transport di HP, jejak babak
> `.is-heard` + resolusi Act 5 (`#closeTrace`), serta dot rel native pada
> reduced-motion (`experience.js` & `room-living.js` byte-identik dengan sumber).
> v3.15.36 memperbaiki race `audio.play()` ↔ `pause()` pada Suara ruang dengar:
> `AbortError` karena scroll-pause/tab hidden tidak lagi mematikan `soundArmed`,
> plus `resetPeakDwell()` agar micro-scroll dalam frame yang sama memicu dwell baru.
> Verifikasi: `npm run test:experience` & `npm run test:sky`.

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
