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
   Deployed URL becomes `https://musicfyrik.web.id/experience/` — and because
   the custom domain 308-redirects to `rikimusicfyv2.vercel.app`, also
   `https://rikimusicfyv2.vercel.app/experience/`.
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
because the origin stays `musicfyrik.web.id`.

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
