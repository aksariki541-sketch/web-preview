# VERIFIKASI.md — browser pass

Run on 2026-11-27 against a local static server, real Chromium headless,
1440×900 desktop and 390×844 mobile. Script: `tools/verify.cjs` +
`tools/seq-check.cjs` (need `playwright-core` and a Chrome binary).

| Check | Result |
|---|---|
| Console errors / page errors / failed requests | **0** |
| Desktop scroll positions walked | 9 (0 → 100% of page) |
| `data-sc-cue` elements | all 5 reach opacity **1** at their plateau |
| Page ground drift | confirmed, 5 distinct `rgb()` values across the walk |
| Sequence frames loaded | **32 / 32** |
| Sequence actually scrubs | 10 sampled positions inside the peak act drew 10 distinct frames (indices 0, 5, 9, 13, 16, 18, 22, 26, 31) with 10 distinct canvas fingerprints |
| Transport "play" | scrollY 0 → 200 px in 1.2 s, pauses on click |
| Transport drag | dragging to 72% set scrollY **6407 / 8899** and time **02:44** |
| Seek label | 00:00 → 03:48, `aria-valuenow` 0 → 100 |
| Mobile horizontal overflow | **0 px** |
| `prefers-reduced-motion` | play button disabled, hero copy at opacity 1, headline intact |

Proof strip: `assets/proof/contact-sheet.jpg` (9 desktop frames, 2 mobile,
1 reduced-motion).

## Known, deliberate silences (not dead scroll)

- The dark tail of Act 1 before the editorial act enters.
- The final ~10% of Act 4: the copy has left, the record is still turning.

Both are recorded in `BRIEF.md` so a future automated pass does not flag them.

## What this pass does not prove

It cannot judge whether the page *means* anything, and it does not measure
per-line contrast on the composited photographic hero at every frame — the
upstream skill's harness does that. Before going live, eyeball the contact sheet
once on a real phone and once with the OS dark/light theme flipped.

## Verifikasi tambahan 3.15.22 (2026-12-01)
- `npm run lint`: 135 berkas JavaScript valid.
- `npm run build:release`: sukses (CSS termanifikasi & Tailwind lokal dibangun).
- `npm run test:api`: 109/109 lulus.
- `PORT=3123 BASE_URL=http://127.0.0.1:3123 npx playwright test tests/experience-living.spec.js tests/scrollcraft-motion.spec.js tests/scrollcraft-liveness.spec.js tests/scrollcraft-screens.spec.js tests/scrollcraft-fullplayer.spec.js`: **35/35 lulus** (30 regresi lama + 5 skenario baru: beat Act 2, RPM Act 4 & vinyl Act 5 + play/stop, toggle reduced-motion langsung, lompat babak `#tCue` di HP 390px tanpa overflow, dan reduced-motion sejak boot).
- Bukti visual lokal: Act 2 (desktop & HP 390px), Act 4 (`33⅓ RPM`), Act 5 (medali vinyl + CTA).
- Catatan hosting: API Vercel tim masih menolak deployment baru dengan `resource_creation_blocked` ("Your Team exceeded our fair use limits and has been blocked."), sehingga verifikasi produksi menunggu blokir tim Vercel dibuka.

## Verifikasi 3.15.25 (2026-12-03)
- Catatan "deliberate silences" di atas adalah arsip rilis awal: ekor gelap Act 1
  sudah dihapus pada 3.15.24 (dua beat), dan ekor kosong Act 4 di HP dihapus pada
  3.15.25 lewat cue `0 1 0 0.08` + `.peak__backdrop` dari frame yang sudah dimuat.
- Audit visual memakai harness resmi `nateherkai/scroll-craft` `scripts/shoot.mjs`
  (`--steps 5`) pada `1440x900`, `390x844`, dan `320x568`: **no dead scroll** dan
  **semua cue ≥ 4.5:1** pada frame terburuknya; `consoleErrors=[]`, `failed=[]`.
- Regresi `tests/experience-living.spec.js` kini memeriksa empat ukuran HP
  (`320x568`, `375x667`, `390x844`, `430x932`): `header.bottom <= copy.top`,
  `copy.bottom <= canvas.top + 1`, tinggi kanvas `>= 150px`, urutan
  `canvas.bottom <= stamp.top` dan `stamp.bottom <= transport.top - 3`, piksel
  backdrop memiliki detail nyata, copy akhir pin `>= 0.95` opacity, serta frame
  statis `18` tanpa transform pada reduced-motion.
- Hasil lengkap lint/build/API/Playwright dicatat di
  `docs/verification/SCROLLCRAFT-2026-12-03.md`. Deployment produksi Vercel masih
  tertahan `softBlock` fair-use tim (`fastOriginTransfer`), bukan kegagalan build.

## Verifikasi 3.15.27 (2027-02-15)
- **Audit ulang contact sheet 3.15.26 dengan mata segar** menemukan cacat yang
  lolos dari harness otomatis (karena baris `< 0.85` opacity dilewati penilai
  kontras): Beat 1 & Beat 2 Act 1 tercetak menumpuk pada `p ≈ 0.46–0.60`, copy
  desktop Act 4 melintas di belakang pil transport saat tahap masuk, dan CTA
  Act 5 HP sempat tampil sebagai kotak bayangan gelap sebelum stagger selesai.
- **Perbaikan:** *typographic cut* searah tanpa tumpang-tindih di Act 1 +
  rakitan baris kinetik nyata pada `h2` Beat 2; zona aman transport desktop di
  Act 4 (`bottom: clamp(7.4rem, 18vh, 11.5rem)` untuk copy, `+4.8rem` untuk
  stamp) + `data-sc-spotlight` untuk berkas lampu piringan; reveal Act 5 `320ms`
  / stagger `55ms` + komposisi HP `≤620px`; `--exp-play-rot` memutar piringan
  Act 1 selama transport ▶ aktif.
- **Hasil pengujian:**
  - `npm run lint`: 140 berkas JavaScript valid.
  - `npm run build:release`: sukses, tanpa diff tak terduga pada CSS hasil build.
  - `npm run test:api`: **124/124 lulus**.
  - Playwright (`experience-living`, `scrollcraft-screens`, `scrollcraft-motion`,
    `scrollcraft-liveness`, `scrollcraft-fullplayer`): **40/40 lulus** (37 lama
    + 3 regresi baru: sapuan 21 titik Act 1 `min(op1, op2) < 0.12` & `p=0.50`
    terbaca ≥ 0.55; batas kotak copy/stamp Act 4 desktop di atas `#transport` +
    `--exp-play-rot` bergerak saat play; CTA Act 5 opacity ≥ 0.99 & bersih dari
    transport di `320×568` dan `390×844`).
  - Harness resmi `shoot.mjs` (`--steps 5`, UA desktop non-headless karena
    `middleware.js` memblokir UA `HeadlessChrome`) pada `1440×900` dan `390×844`:
    **no dead scroll detected**, **all cues clear 4.5:1**, `consoleErrors=[]`,
    `failed=[]`. Pembacaan visual contact sheet memastikan tidak ada lagi teks
    ganda di Act 1, copy Act 4 utuh di atas transport saat pin, dan CTA emas
    Act 5 tampil penuh.
  - Catatan `--reduced-motion` pada `shoot.mjs`: `experience.js` memang tidak
    memasang engine saat reduced-motion (`html.sc-ready` tidak diset), sehingga
    `shoot.mjs` berhenti menunggu selektor tersebut. Jalur reduced-motion diverifikasi
    lewat Playwright (boot & perubahan live: `instances === 0`, tombol play nonaktif,
    frame puncak statis `18`, semua beat & readout final).
- **Bukti visual:** `assets/proof/contact-sheet.jpg` (desktop `1440×900`) dan
  `assets/proof/contact-sheet-mobile-3.15.27.jpg` (HP `390×844`). Laporan lengkap:
  `docs/verification/SCROLLCRAFT-2027-02-15.md`.
- **Status hosting Vercel (2027-02-15):** tim `aksariki541-sketchs-projects`
  masih berstatus `softBlock` `FAIR_USE_LIMITS_EXCEEDED` (`fastOriginTransfer`,
  sejak 2026-11-07); `protofolioriki.my.id` membalas `402 DEPLOYMENT_DISABLED`.
  Push `main` memakai identitas penulis terverifikasi `aksariki541-sketch
  <aksariki541@gmail.com>` agar deployment otomatis tidak lagi ditolak karena
  "couldn't find a Git account for the commit author" begitu blokir fair-use dibuka.

## Verifikasi 3.15.31 (2027-01-25)

- **Audit gulir kontinu 17 langkah sebelum/sesudah** menemukan & memperbaiki:
  (a) frame ruang gelap kosong saat unpin Act 1 di `1440×900` (`exp-d-02`),
  (b) copy Act 4 beropacity 1 selama slide masuk sehingga melintasi pil transport
  (`exp-d-10` / `exp-m-10`), dan (c) sisa huruf panel Act 3 yang terpotong di tepi
  kiri (`exp-d-06` / `exp-m-06`).
- `npm run lint`: **199 berkas JavaScript** valid; `npm run test:api`: **119/119 lulus**;
  `npm run build`: idempoten (`public/tailwind.css` tanpa diff tak terduga).
- Suite Playwright penuh (`--workers=1` pada dua batch berurutan): **57/57 lulus**
  (Batch A 27/27: `experience-seams`, `experience-living`, `experience-room`,
  `audio-pulse`, `home-depth`, `update-reminder`; Batch B 30/30: `scrollcraft-motion`,
  `scrollcraft-liveness`, `scrollcraft-screens`, `scrollcraft-fullplayer`,
  `scrollcraft-deck`). Fixture `update-reminder.spec.js` juga disamakan dengan versi
  `/index.html` agar tidak memicu hard-reload palsu pada pengaman versi basi.
- Playwright `/experience/` (`experience-living`, `experience-seams`,
  `experience-room`): **20/20 lulus** — termasuk sapuan sambungan Act 1 → Act 2
  (tanpa tumpang tindih & copy terbaca ≥ 0.5 di tiap titik), Act 4 tersembunyi
  pada slide masuk di desktop & HP lalu menyapa ≥ 0.95 di atas transport setelah
  lock, panel Act 3 opacity 1 di `p=0.03` → ≤ 0.05 di `p=0.18`, gelombang kartu
  non-pusat berubah antar gulir dan identik saat diam (tanpa animasi idle), serta
  reduced-motion membuat seluruh bidang baru statis tanpa menyembunyikan konten.
- Harness resmi Scrollcraft `shoot.mjs` (`--steps 4`, UA browser normal karena
  middleware memblokir UA `HeadlessChrome`):
  - Desktop `1440×900`: **no dead scroll detected**, **all cues clear 4.5:1** pada
    frame terburuk, `consoleErrors=[]`, `failed=[]`.
  - HP `390×844`: **no dead scroll detected**, **all cues clear 4.5:1** pada frame
    terburuk, `consoleErrors=[]`, `failed=[]`.
- Pembacaan visual contact sheet resmi desktop & HP: perpindahan antar babak
  kontinu, tidak ada lagi frame tengah gelap kosong maupun teks menembus transport.
- Catatan HP fisik: headless Chromium tidak mereproduksi safe-area iOS, Low Power
  Mode, atau momentum sentuh native; tahap puncak memakai rangkaian WebP lokal
  (bukan video h264 scrub), sehingga risiko freeze decoder video iOS tidak berlaku.
- **Konfirmasi produksi Vercel (setelah push `724b017`):** proyek `rikimusicfy-or9y`
  (`dpl_2YqmnwG7hxxb91Z6quGaCCrUpcQF`) dan `rikimusicfy`
  (`dpl_2Ct4LJxngGPoBqNKvvWXFgFpRrts`) serta `mywebriki` (`a1df0ed`,
  `dpl_Fec8TSDRND9oDEgHgTu7DxHwmnRe`) semuanya **`READY` + `PROMOTED`**.
  `https://rikimusicfy-or9y.vercel.app/` menyajikan `MUSIFYRIK_VERSION = '3.15.31'`
  dan `sw.js` `musifyrik-static-v140`; `https://protofolioriki.my.id/` kembali
  aktif pada hash `03f8f1f31d` dan `/experience` `?v=20270125a`. **21/21 pemeriksaan
  browser produksi lulus**, termasuk spotlight kartu Beranda asinkron yang sudah
  mengikuti pointer (`--sc-mx=0.85`, sebelumnya `0.5`), paralaks + spotlight baris
  bawah aktif (`scale=1.08`), gerbang login produksi tetap utuh untuk pengunjung
  tanpa akun (mode `auto` otomatis masuk `lite` pada CPU 1 inti sesuai desain),
  dan 0 error runtime di kedua situs serta kedua `/experience/`.
