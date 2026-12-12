# BUILD-REPORT.md — Spectral Listening Room · v3.15.40

## What changed
- `experience/room-living.js` (mirrored from `rikimusicfy/public/experience/`): existing mote rendering now applies zero-based bass bloom/lift, mid warm alpha, and treble shimmer using the current analyser values. No additional loop.
- Audio-band and 16-bin decay now use elapsed time (`elapsedMs`) rather than frame count. This preserves smooth settling while making the exact-zero rest state reliable under parallel CPU load.
- `scrollcraft-living.js`: existing 64-bin analyser additionally averages bins `0..5` (bass) and `28..63` (treble) for the MusicfyRik project card. All three card channels reset in `clearSpectrum()`.
- `scrollcraft-page.css`: bass controls thumbnail halo radius/alpha; treble adds a thin EQ pill rim. Average mid energy keeps its existing role.
- Mirror assets `20261212a`; prerender `f2a039661a`.

## Verification
- RikiMusicFY targeted Scrollcraft suite: **32/32**, including new v3.15.40 desktop playback, pause, and reduced-motion checks.
- Portfolio motion, experience (**24/24**), sky (**20/20**), living (**21/21**), and journey (**27/27**) suites passed.
- SEO **63/63**; RikiMusicFY lint **208 files** and production build succeeded; API suite exit 0.
- Upstream engine files unchanged. Physical-device Safari, Low Power Mode, and real phone audio policies were not tested in this container.

## Production
- Portfolio commit `7c66d77` is READY as Vercel deployment `dpl_3gJfyi7JwqE9CLN7eRNgrVpkQ6FX`; companion RikiMusicFY commit `d93cd6e` is READY as `dpl_F16Bb61qDhr6vvMC8kVeZK7g4jgB`.
- Both public aliases return HTTP 200 and serve the new code: app version `3.15.40`, portfolio hash `f2a039661a`, experience query `20261212a`.
- Production Playwright checks passed on the RikiMusicFY experience (2/2). A live portfolio playback run produced bass/mid energy and computed shadows, then reset all three channels to `0` on pause with zero browser errors.
