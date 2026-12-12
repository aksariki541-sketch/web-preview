# BRIEF.md — Spectral Listening Room · v3.15.40

> Self-authored under explicit creative delegation: "pakai kan repo github di atas supaya web di atas makin hidup".

## Evidence before changes
- `room-living.js` already runs a mote canvas and a single audio-analysis loop, but the canvas only read scroll velocity and pointer position. Bass, mid, and treble never reached the room itself.
- The portfolio analyser already reads 64 FFT bins for the mini-player and project-card equalizer. Only their average reached the inherited project card, leaving the low-frequency body and high-frequency edge unused.
- The demo is opt-in. There is no autoplay, and the room intentionally rests when silent.

## Authored direction
- **Journey and grammar:** unchanged. Portfolio remains chaptered editorial with the 2.023 mdpl ascent; `/experience/` remains a five-cut rhythmic listening journey.
- **Feeling curve:** recognition stays warm; the existing needle-drop remains the loudest peak. Playback now lets the air around the reader answer the music without adding another visual peak.
- **Signature moves:** unchanged. This iteration only deepens the existing room and project-card responses.
- **Three-band contract:** bass expands and lifts near motes plus the portfolio thumbnail halo; mid warms mote alpha and retains the existing chip/meter resonance; treble adds mote shimmer and a thin EQ rim.
- **Silence and accessibility:** every visual coefficient is zero-based. Pause, hidden tabs, and reduced motion settle or force the published values to `0.000`. No extra rAF, timer, network request, or generated asset is introduced.

## Acceptance
1. With room sound playing, bass and mid are positive, `spectralMoteEnergy` is positive, and canvas mote radius/alpha use the three FFT channels.
2. Pausing returns bass, mid, treble, and mote energy to exact zero on a time-based decay (independent of frame rate) while preserving the existing armed/transport behavior.
3. Reduced motion keeps canvas animation and all published visual energy at rest even when audio is requested.
4. In the portfolio, the sounding card publishes average, bass, and treble values; its thumbnail and EQ shadows remain computed while playing; all three reset on pause.
5. Existing desktop/mobile layout, SEO, experience seams, and upstream engine hashes remain intact.
