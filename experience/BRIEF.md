# BRIEF.md — rikimusicfy · scroll experience

> **Self-authored under explicit creative delegation.** The request was "pakai repo
> github di atas supaya web di atas makin hidup" — use the skill and make the site
> feel alive, with no further art direction. No interview was forced. Everything
> below is either read from the deployed site (evidence) or authored here
> (decision). No user quotations or statistics were invented.

## Evidence, not assumptions

Read from the live app at `https://rikimusicfy.vercel.app/` (canonical Vercel app;
the legacy `musicfyrik.web.id` custom domain was disabled at the Vercel edge with
HTTP 402 `DEPLOYMENT_DISABLED`, and `rikimusicfyv2.vercel.app` is retired) and
its own stylesheet / boot script:

- Name: **rikimusicfy**. Tagline on the boot screen: "RUANG UNTUK MUSIKMU".
- Headline: "Tekan putar. Temukan rasa."
- Lede: "Lagu favorit, lirik yang dekat, dan cerita yang terus berputar."
- Trust line: "Akun dilindungi Firebase & Cloudflare".
- Meta description: pencarian, lirik tersinkron, halaman artis, chart, pustaka offline.
- Typeface: **Inter**, self-hosted. Ground `#191622`, lavender `#d3b6dd`,
  accent purple `#7451dd`, warm gold dot `#d6b98c`.
- Production CSP forbids inline JS (`script-src 'self'`, `script-src-attr 'none'`),
  allows inline styles. There is a domain lock (`guard-lock.js`), so the
  experience must stay on the same origin.
- The Android wrapper (`musifyrik-apk`) points at the repo `rikimusicfy` as the
  web source; the local workspace clone `web` points at a private `web` repo.

## The eight topics

1. **Vibe (3–5 words):** hangat, gelap, analog, dekat, berdenyut. References:
   a late-night listening room, a vinyl sleeve photographed under one lamp, a
   turntable's tonearm, not a competitor's website.
2. **Journey, in order:** the room and the promise → what the app actually
   accompanies → a tracklist of four habits → the needle drop → the invitation
   back into the real player.
3. **Energy curve:** quiet / quiet-rising / rhythmic / **loudest** / hush.
4. **Feeling curve (written before the acts existed):**
   - Act 1 — *dikenali*: a lamp and a record already turning, so the room feels
     like it was waiting for you.
   - Act 2 — *dipahami*: plain sentences about lyrics and offline library, so
     the product stops being abstract.
   - Act 3 — *penasaran*: the page slides sideways into a tracklist, so the
     hand wants to keep going.
   - Act 4 — **deg-degan**: the needle lowers and the waveform assembles under
     your own scroll, so you feel you are causing the sound.
   - Act 5 — *siap*: one sentence and one button, so leaving is effortless.
5. **The one thing no other site does:** a transport bar that treats the whole
   page as a 3:48 track — the playhead follows scroll, dragging the bar seeks
   the page, and pressing play walks the entire timeline.
6. **Distance from premium-minimal:** editorial, one notch toward dense. One
   accent, no gradients-as-decoration, no card grid, no `01 / 06` counters.
7. **One unbroken world or distinct scenes?** Distinct scenes / rhythmic
   cutlist. Each act uses a different device; the cut is the beat.
8. **Assets on hand:** the app's real Inter files and real brand mark, plus one
   generated photographic plate. A 32-frame record sequence was rendered
   locally (no paid asset generation, no video encode).

## The peak

Act 4, the needle drop. *"Di situs itu, waktu aku scroll, jarum turun dan
piringannya ikut berputar — kayak aku yang muter lagunya."* It gets the asset
budget (32 frames), the silence in front of it (the quiet editorial act), and
the most scroll room of any single moment.

## The completed tell-someone sentence

> "It's the site where the whole page is one song — you can drag the seek bar
> and the record, the lyrics and the page all jump to that moment."

## Authored silence (diperbarui untuk 3.15.27)

Tidak ada lagi ekor gelap kosong yang disengaja di Act 1 maupun Act 4, dan tidak
ada lagi crossfade tumpang-tindih antar-copy:
- Act 1 memakai *typographic cut* searah: Beat 1 keluar naik pada `0.328–0.42`,
  lalu Beat 2 masuk dari bawah dengan rakitan baris kinetik pada `0.42–0.51`.
  Kedua blok copy tidak pernah sama-sama terlihat (`min(op1, op2) < 0.12` diuji
  pada 21 perhentian scroll), sementara foto ruang, berkas lampu, groove, dan
  piringan terus bergerak mengisi perpindahan. Beat 2 & chip menutup pada
  `0.94–0.97` sebelum tahap lepas pin.
- Act 4 desktop mengangkat copy ke zona aman di atas transport
  (`bottom: clamp(7.4rem, 18vh, 11.5rem)`) dan menutup copy pada `0.97`; di HP,
  copy tetap di zona atas dengan kanvas tajam + backdrop blur di bawahnya.
- Keheningan emosional (*hush*) berada pada komposisi Act 5 yang lapang setelah
  reveal singkat (`320ms`, stagger `55ms`), bukan pada panggung kosong. Menekan
  ▶ transport juga memutar piringan Act 1 lewat `--exp-play-rot`.

### Pembaruan sambungan v3.15.31 (2027-01-25)

Audit gulir kontinu 17 posisi (desktop `1440×900` dan HP `390×844`) menemukan dua
cacat sambungan yang lolos dari pengujian di dalam pin:
1. **Act 1 → Act 2:** Beat 2 sebelumnya dimatikan di `p=0.926..0.97` sehingga
   tersisa ~0,5 viewport ruang gelap kosong saat panggung lepas pin sebelum
   `.flow-grid` Act 2 masuk viewport. Karena `.sc-copy` berada **di dalam**
   `.sc-stage` yang memiliki `overflow:clip`, Beat 2 kini tahan sampai `p=1`
   (`to=1.04`, `rOut=0.01`) dan ikut terpotong bersih saat panggung bergeser naik:
   tidak ada lagi frame kosong dan tetap mustahil menimpa Act 2 (dibuktikan tes
   non-overlap + cakupan copy ≥ 0.5 di setiap titik sambungan).
2. **Act 3 → Act 4:** cue lama `0 0.97 0 0.08` sudah beropacity 1 selama slide
   masuk (`p=0`), sehingga copy `Scroll jadi tempo.` meluncur menembus pil
   transport fixed. Kini `0 1 0.10 0.04` menyembunyikan copy selama slide masuk,
   menyapanya cepat (~120px) setelah panggung mengunci di zona amannya, dan
   mempertahankan opacity 1 hingga `p=0.96` (tetap ≥ 0.95 pada pin akhir).

Bidang hidup yang ditambahkan (semua berbasis `--sc-p`, `--sc-mx/--sc-my`, atau
jam gulir nyata tanpa loop idle baru): `.flow-figure__groove` berputar mengikuti
`--exp-flow-p` + spotlight pointer pada foto Act 2, panel pembuka Act 3 larut
pada `p=0.05..0.17` sebelum hurufnya terpotong di tepi kiri, gelombang kartu Act
3 non-pusat beriak lewat `--exp-wave` hanya saat gulir bergerak, serta kilau
spekular pointer pada piringan penutup Act 5. Semuanya statis pada reduced-motion.

### Arsip 3.15.25

Tidak ada lagi ekor gelap kosong yang disengaja di Act 1 maupun Act 4: Act 1
memakai dua beat narasi yang tumpang-tindih, sedangkan Act 4 mempertahankan copy
sampai mendekati akhir pin (`0 1 0 0.08`) dan memakai bidang blur dari frame
WebP yang sama selama slide masuk/keluar di HP. Keheningan emosional (*hush*)
berada pada komposisi Act 5 yang sengaja lapang setelah reveal singkat (460ms),
bukan pada panggung kosong. Setiap posisi scroll lain tetap mengubah drift,
parallax, rail, frame, fase alur, RPM, atau playhead.

## Iterasi 2026-12-10 (v3.15.34) — Self-authored under explicit creative delegation

- **Mandat pengguna:** "pakai kan repo github [nateherkai/scroll-craft] di atas
  supaya web di atas makin hidup … cek hasilnya di [Vercel]". Dua situs sudah
  memakai engine yang sama; keputusan polesan di bawah **keputusan penulis**
  berbasis bukti contact sheet & harness resmi, tanpa menambah aset, autoplay,
  atau dependensi baru.
- **Feeling curve & puncak (dipertahankan):** recognition → tension → range →
  needle-drop peak → hush; puncak tetap Act 4 (piringan, jarum turun, gelombang
  tersusun + transport seek nyata). *Tell-someone:* "situs tempat guliranmu
  menurunkan jarum dan bilah putar bawah benar-benar memindah halaman".
- **Yang diperbaiki dari bukti:** (1) chip Act 1 tidak pernah mencapai puncak di
  grid sampling & kehilangan transform cue karena berbagi elemen dengan paralaks;
  (2) tiga frame ekor Act 4 kosong karena copy mati di `p=0.96..1` sebelum unpin;
  (3) dua regresi gerak Home/Full Player (`v3.15.33`: kontras teks pil & posisi
  ujung rel pil pertama, sisa inline swipe yang bergantung task `finish`);
  (4) `/api/demo` 500 di Express 5 dan tautan/canonical/OG mengarah ke domain
  `musicfyrik.web.id` yang mati (402 `DEPLOYMENT_DISABLED`).
- **Silence yang disengaja:** Act 5 hush (satu kalimat, satu CTA, vinyl kecil)
  tetap tenang; tidak ada rAF idle baru; reduced-motion/live-toggle lite tetap
  statis dan final.

## Iterasi 2026-12-12 (v3.15.40) — Penutupan cue, panggung opaque & pre-roll sekuens

- **Mandat & metode:** audit ulang menyeluruh memakai harness resmi
  `nateherkai/scroll-craft` `scripts/shoot.mjs` (Chrome penuh, `deviceScaleFactor: 2`,
  UA browser normal) + walk sambungan 4 viewport (`1440×900`, `390×844`,
  `360×640`, `320×568`). Engine `scrollcraft.js` / `scrollcraft.css` tetap
  byte-identik upstream (`75d81f7`, v0.3.1); seluruh perbaikan berada di adapter
  (`experience.js`, `room-living.js`, `theme.css`, `index.html`).
- **Mengganti kontrak `to=1.04` (v3.15.31/v3.15.34):** menahan cue melewati
  `p=1` memang menutup ekor gelap, tetapi membiarkan copy Beat 2, chip Act 1,
  dan copy Act 4 meluncur naik menembus `.site-bar` saat unpin. Kini semua cue
  menutup **di dalam `0..1`**: Beat 1 `0 0.42 0 0.08`, Beat 2 `0.41 1 0.05 0`,
  `h2` Beat 2 `0.415 1 0.05 0`, chip `0.46 1 0.08 0`, dan `.peak__copy`
  `0 1 0.10 0.035`. Sambungan Act 1 → Act 2 dijembatani bidang panggung +
  `--exp-hero-unpin` / `--exp-handoff` / `--exp-rail-enter` sehingga tidak ada
  celah gelap, tumpang-tindih copy, atau sentuhan header (`maxCopy >= 0.5` di
  setiap titik handoff, 0 header hit).
- **Panggung pinned wajib opaque:** `.act--rail .sc-stage` (`#0f0b16`) dan
  `.act--peak .sc-stage` (`#0a0710`) kini opaque penuh (alpha ≥ 0.99) agar babak
  sebelumnya tidak pernah tembus di belakang rel Act 3 atau piringan Act 4.
- **Sekuens Act 4 tidak pernah membeku atau blank:** engine `drawSeq()` memakai
  `a.p` yang ter-clamp `0..1`, sehingga selama slide masuk (`p=0`) piringan
  diam di frame 01 dan lompat instan ke tengah babak saat frame belum terdecode
  menampilkan kanvas kosong. `syncPeakSequence()` memetakan seluruh masa hidup
  panggung: pre-roll slide masuk `entryT * 0.08`, pin `0.08 + p * 0.92` (tepat
  `FRAME 32/32` di `p=1`), lalu hold frame 32 yang dinyatakan sadar lewat
  `data-sc-verify-hold="true"` pada slide keluar; frame terdekat yang sudah
  terdecode (`framesReady`) selalu dilukis sebagai fallback anti-blank.
- **Art direction HP & HP pendek:** `.chrome-fade` memudarkan chrome babak 1–3
  saat transport mobile tampil; figcaption Act 2 tidak lagi meluber; rel Act 3
  dan zona aman Act 1/Act 4 diperiksa hingga `320×568` & `360×640` (0 sentuhan
  `.site-bar`, 0 overflow horizontal).
- **Fisika jujur & hemat:** `.close__vinyl` Act 5 berputar dari sudut fisik
  (`--room-spin` / putar transport) dan menahan sudut saat jeda (tidak snap ke
  `0deg`); serangan & peluruhan FFT `--room-eq-*` / `--room-bass` / `--room-mid`
  / `--room-high` di `room-living.js` berbasis `dt` (`elapsedMs`) dengan
  penulisan CSS dirty-checked (`setBodyVar`) sehingga settle konsisten di
  30/60/120 Hz dan tepat nol setelah jeda.
- **Resonansi tiga kanal debu cahaya (`spectralMoteEnergy`):** loop kanvas debu
  yang sudah ada membaca FFT bass/mid/treble yang sama dengan equalizer tanpa
  rAF baru — bass mengembang (`radius`) & mengangkat partikel dekat, mid
  menghangatkan alpha, treble menambah kerlip. Saat hening/reduced-motion seluruh
  koefisien `0` sehingga gerak dasar ruang identik seperti semula. Tanpa autoplay,
  tanpa loop GIF idle, reduced-motion dan fail-open tetap statis serta terbaca penuh.
