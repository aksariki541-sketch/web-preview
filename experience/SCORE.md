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

## Pembaruan skor v3.15.31

- **Act 1 (pin):** Beat 2 memakai `data-sc-cue="0.42 1.04 0.13 0.01"` dan judulnya
  `0.43 1.04 0.14 0.01` — tahan penuh sampai unpin (`outStart=1.0338 > 1`), terpotong
  oleh `overflow:clip` panggung saat keluar; menghapus jeda gelap kosong.
- **Act 2 (flow):** tambah device `spotlight` pada `.flow-figure` + bidang
  `.flow-figure__groove` yang membaca `--exp-flow-p` (putar 18°→168° mengikuti
  gulir, tanpa idle rAF) dan `--sc-mx/--sc-my`.
- **Act 3 (pan):** `--exp-rail-p` melarutkan `.rail__lead` pada `p=0.05..0.17`
  sebelum tepinya terpotong; `--exp-wave` menggerakkan riak `scaleY(0.84..1.10)`
  pada gelombang kartu non-pusat hanya saat posisi gulir berubah.
- **Act 4 (scrub, puncak):** cue copy diubah ke `0 1 0.10 0.04` — opacity 0 selama
  slide masuk, menyapa penuh dalam ~120px setelah lock, tahan 1 sampai `p=0.96`,
  keluar singkat sebelum unpin. Puncak tetap satu-satunya babak terberat (32 frame).
- **Act 5 (pin):** kilau spekular `::after` mengikuti `--sc-mx/--sc-my` di atas
  piringan penutup tanpa mengubah struktur penutup.

## Pembaruan skor v3.15.34

- **Act 1 (pin):** `.hero__chip` tidak lagi memadukan `data-sc-cue` +
  `data-sc-parallax` pada satu elemen (paralaks engine menimpa `transform` cue).
  Chip memakai individual `translate` untuk bidang gulir + pointer, dan cue
  `0.45 1.04 0.16 0.01` menahan plateau penuh bersama Beat 2 sampai unpin sehingga
  lolos ambang `shoot.mjs` tanpa peringatan `CUES THAT NEVER PEAK`.
- **Act 4 (scrub, puncak):** cue `.peak__copy` menjadi `0 1.04 0.095 0.01` — tetap
  0 saat slide masuk, penuh ≥ 0.95 setelah lock dan di sepanjang late pin sampai
  unpin; opaque `.sc-stage` Act 5 menyapu menutupinya tanpa ekor piringan gelap
  kosong (menyamakan kontrak sambungan dengan Act 1 Beat 2). Urutan & span 5 babak
  (`pin → flow → pan → scrub → pin`), signature transport 03:48, refuse list, dan
  fingerprint tetap sama (iterasi polesan, bukan halaman baru).
