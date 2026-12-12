# BRIEF.md — Mid-frequency Resonance · v3.15.39

> Self-authored under explicit creative delegation: "pakai kan repo github di atas supaya web di atas makin hidup".

## Evidence before changes
- `room-living.js` analysed `--room-mid` on every audio frame, but CSS had zero references.
- `scrollcraft-living.js` published average FFT energy as `--ra-md-level` on `.ra-card-eq`, where it was also unused; placing it on the card lets the entire MusicfyRik project react through inheritance.

## Authored direction
- **Journey:** unchanged; no filler act, pin, autoplay, or extra scroll height.
- **Feeling:** the listening world now answers the vocal/mid body of music, not only bass pulses and treble glints.
- **Signature:** the existing 2.023 mdpl ascent and page-as-03:48 transport remain untouched.
- **Implementation:** composited shadow only, sourced from existing audio loops. Zero additional rAF, timers, assets, or API spend.
- **Rest and accessibility:** mid and project energy decay to exact `0`; reduced motion forces visual energy to zero while sound controls remain honest.

## Acceptance
1. Desktop `/experience/`: audible mid energy produces a non-empty gold shadow on the hero chip and Act 2 meter; pause returns mid to `0.000` and removes visible glow.
2. Portfolio desktop and reduced-motion suites: while playing, project energy is greater than zero and both thumbnail and EQ shadows are computed; pause resets inherited energy to `0`.
3. No horizontal overflow or runtime errors; upstream engine files remain unchanged.
