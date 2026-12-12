# BUILD-REPORT.md — Mid-frequency Resonance · v3.15.39

## Changes
- `experience/theme.css` (source and portfolio mirror): `--room-mid` now supplies proportional, zero-based shadow blur/alpha on `.hero__chip`, `.flow-figure__meter`, and `.peak__meter > i`.
- `scrollcraft-living.js`: project average FFT energy moves from the EQ child to the MusicfyRik `.project-card` during active playback, and is explicitly reset to `0` in `clearSpectrum()`.
- `scrollcraft-page.css`: consumes the inherited value for the thumbnail rim/ambient halo and EQ badge glow.
- Cache/version: application `3.15.39`, static SW `v148`, update `112`; experience mirror `20261211b`; portfolio prerender hash `891e637a82`.

## Verification
- Active desktop playback produced measured chip/meter gold shadows in Chromium.
- Paused playback decayed `--room-mid` to `0.000` and removed visible residual glow while preserving the pre-existing `soundArmed` contract.
- Reduced motion kept mid at `0.000` and spin at `0deg`.
- Portfolio browser tests verified positive `--ra-md-level` with non-none thumbnail/EQ shadows while playing and `0` after pause.
- Full local results are recorded in `rikimusicfy/docs/verification/SCROLLCRAFT-2026-12-11-v31539.md`.
- Upstream `scrollcraft.js` and `scrollcraft.css` were not edited.
