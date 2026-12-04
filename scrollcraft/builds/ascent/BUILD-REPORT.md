# BUILD-REPORT.md — Portfolio Riki Aksa · Pendakian 2.023 mdpl (iterasi 2027-02-15)

> **Jenis perubahan:** iterasi polesan pada build yang sama (`web · Pendakian 2.023 mdpl`),
> di bawah delegasi kreatif eksplisit ("pakai kan repo github di atas supaya web di atas
> makin hidup"). Brief: `BRIEF.md` (self-authored, bukan wawancara baru).

## Grammar & alasan tujuh grammar lain tidak dipilih
- **Tetap: Chaptered editorial (flow chapters + satu pinned cinematic peak).** Konten asli
  situs adalah portfolio multi-babak nyata (Tentang, Proyek live + mini-player, terminal
  Christy MD, Minat & Hiking, Jurnal belajar, Pendakian, Kontak Basecamp) dengan prerender
  SEO (`tools/prerender.mjs`). Benang merah satu dunia disatukan oleh ketinggian nyata
  `0 → 2.023 mdpl`, bukan satu kamera video terus-menerus.
- Tujuh grammar lain (*filmic one-shot, worldflight, gallery, working surface, printed
  chapters murni, product launch tunggal, brutalist/dense index*) ditolak karena akan
  memotong babak-babak konten nyata, merusak urutan baca/SEO tanpa JS, atau memaksakan
  video berat pada halaman yang kekuatannya adalah kartu lanyard 3D, terminal interaktif,
  dan rute 5 puncak asli.

## Signature move (diperkaya, bukan diganti)
Peta rute pendakian sinematik dari **5 puncak asli** (`TEKS.hiking.peaks`: Pokura 517,
Buu Oge 650, Bulu Lolo 720, Toro Ngkilo Koloi 1.390, Telaga Angin 2.023 mdpl) yang
di-scrub oleh scroll dan tersinkron dengan altimeter halaman + kartu Basecamp.
Penguatan ronde ini:
1. **Full-bleed edge-to-edge:** sebelumnya `#ascent` terkurung di kolom `.wrap` `1020px`
   dengan selubang pastel `#cfd8e2` di kiri/kanan pada layar desktop. Kini memakai
   `--ra-vw` (`documentElement.clientWidth`) sehingga panggung mengambil 100% lebar
   viewport tanpa scrollbar horizontal (aman untuk scrollbar klasik Windows), sementara
   copy, HUD, rute SVG, dan rail tetap sejajar dengan kolom konten `1020px + 24px`
   (`--ra-ascent-gutter`) pada layar ≥1100px.
2. **Senja → malam → fajar:** `GROUNDS` `#ascent` diubah dari `#cfd8e2 #0b0f16` menjadi
   `#0b0f16 #0b0f16`. Ground halaman kini menggelap mulus saat meninggalkan jurnal pasir
   `#timeline` (melalui pita kecepatan `data-tone="dusk"` batu tulis `#10141c` + emas),
   menyatu penuh dengan panggung malam, lalu kembali terang `#e5e5eb` saat Basecamp tiba.
3. **Embusan angin kabut (`--ra-gust`):** kabut `.ascent__mist--a/b` dan cahaya pendaki
   merespons kecepatan gulir nyata (`bandVelo` yang sama dengan pita kecepatan), lalu
   meluruh ke 0 di loop `frame()` yang berhenti sendiri (nol rAF idle).
4. **Fajar puncak (`--ra-dawn`):** bidang `.ascent__sunbreak` (radial emas di belakang
   punggungan Telaga Angin, `mix-blend-mode: screen`, di belakang scrim) menguat dari
   0 di bawah Toro Ngkilo Koloi menuju 1 di 2.023 mdpl, bergeser halus mengikuti pointer.

## Fingerprint gate
Tidak ada baris baru di `scrollcraft/FINGERPRINTS.md`: ini iterasi pada build `web ·
Pendakian 2.023 mdpl` yang sudah terdaftar (grammar, nav, hero, bentuk babak, penutup,
dan signature move inti tidak dikloning ke halaman baru).

## Journey, feeling curve & puncak
| Babak | Device | Rasa yang dituju | Hasil feel-check dingin (contact sheet) |
|---|---|---|---|
| Hero | `flow` + 4 bidang paralaks pointer + lanyard 3D + kinetic chars | Pengenalan, rapi & taktil | Sesuai: lanyard merah menjadi jangkar di atas kontur topografi; tanpa pita hitam skip-link di tepi atas |
| Tentang | `flow` + wipe foto + stagger | Keakraban | Sesuai: tenang, terbaca penuh |
| Proyek | `flow` + tilt/spotlight kartu + mini-player + pita kecepatan gelap | Keyakinan | Sesuai: karya nyata & audio contoh |
| Christy MD | `flow` + counter nyata + terminal otonom/klik | Rasa ingin tahu | Sesuai: terminal mengetik balasan saat masuk viewport |
| Minat & Hiking | `flow` + stagger + grafik ridge | Kelapangan | Sesuai: jeda dua kolom sebelum jurnal |
| Jurnal belajar | `flow` + wipe judul + benang progres + pita **senja** | Refleksi → transisi | Sesuai: pita batu tulis mengantar mata dari kertas pasir ke malam tanpa lompatan kontras |
| **Pendakian (PUNCAK)** | `pin` (`span 2.8`, `dwell 0.12`) + 5 bidang + rute SVG scrub + **angin & fajar** | **Kekaguman & momentum** | **Sesuai & paling kuat:** panggung kini memenuhi layar penuh; kabut merespons tangan; cahaya keemasan memuncak tepat saat bendera Telaga Angin menyala di 2.023 mdpl |
| Kontak Basecamp | `flow` + kinetic words + magnet CTA + jam WITA | Keteguhan / resolusi | Sesuai: fajar halaman kembali terang; teks footer & kartu Basecamp tidak lagi tertutup pil altimeter maupun tombol ↑ |

**Tell-someone sentence:** *"It's the site where scrolling takes you from sea level to a
full-screen 2,023-metre summit as the mist picks up with your hand and dawn breaks behind
Telaga Angin, before dropping you off at an uncluttered Basecamp to say hello."*

## Perbaikan cacat nyata lain
- **Skip-link bocor di tepi atas:** `translateY(-150%)` pada `top: 8px` menyisakan pita
  hitam 6–8px di pojok kiri atas setiap halaman. Diganti `translateY(calc(-100% - 16px))`
  (`bottom = -8px` saat diam; `Tab` pertama tetap memunculkannya di dalam viewport).
- **Dock melayang menutupi penutup:** di dasar halaman, `#altimeter` menutupi `© 2026 Riki
  Aksa` dan `.back-top` menutupi `Vibe Coder · Web & Bot Developer` di desktop, serta
  menimpa kartu Basecamp di HP `390px`. `.footer` kini memiliki pita zona aman
  `padding-bottom: 78px` sehingga kartu Basecamp & teks footer selalu berhenti di atas dock.
- **Outline fokus rail:** `margin-top` `.ascent__controls-meta` desktop dinaikkan `4px →
  10px` agar outline `:focus-visible` rail (2px + offset 4px) tidak memotong caption.

## Aset
- **0 aset runtime baru** (0 byte unduhan tambahan, tanpa API generate berbayar).
  `.ascent__sunbreak`, embusan kabut, dan pita senja murni CSS/JS di atas
  `assets/ascent/sky-plate(.webp|-mobile.webp)` yang sudah ada.
- Engine `scrollcraft.js` / `scrollcraft.css` tetap byte-identik dengan upstream `0.3.1`.

## Yang diverifikasi
- `npm run build:seo`: sukses, `?v=23fe93a165` diperbarui otomatis untuk cache immutable.
- `npm run check:seo`: **62 lulus · 0 peringatan · 0 gagal**.
- `npm run test:motion` (Chromium nyata): **184/184 browser checks lulus** (167 sebelumnya
  + 17 regresi baru: full-bleed 1280/1440/390/320 tanpa overflow, keselarasan kolom konten,
  ground senja `rgb(11, 15, 22)`, kurva `--ra-dawn` 0→1→0, embusan `--ra-gust` bangkit
  `0.86` lalu kembali `<0.03`, skip-link `bottom=-8` & fokus `Tab` pertama, zona aman dock
  di desktop `1280×800` & HP `390×844`). Mencakup `prefers-reduced-motion`, tanpa JS, dan
  fallback ketika `scrollcraft.js` gagal dimuat.
- Harness resmi `shoot.mjs` (`--steps 4`, `deviceScaleFactor: 1` dengan `dpr: 1` yang
  disesuaikan agar koordinat sampel kontras tepat):
  - Desktop `1440×900`: **no dead scroll detected**, **all cues clear 4.5:1** pada frame
    terburuk, `consoleErrors=[]`, `failed=[]`.
  - HP `390×844`: **no dead scroll detected**, **all cues clear 4.5:1**, tanpa overflow.
- Bukti visual di `proof/`: `contact-sheet-desktop.jpg`, `contact-sheet-mobile.jpg`,
  `ascent-summit-1280.jpg`, `contact-bottom-390.jpg`.

## Yang tidak diverifikasi
- **iPhone/Android fisik:** headless Chromium tidak mereproduksi safe-area iOS, Low Power
  Mode, atau momentum sentuh native (babak ini memakai WebP + SVG/CSS transform, bukan
  video h264 scrub, sehingga risiko freeze decoder video iOS tidak berlaku).
- **Produksi Vercel (`protofolioriki.my.id`):** saat verifikasi (2027-02-15) tim Vercel
  `aksariki541-sketchs-projects` masih `softBlock` `FAIR_USE_LIMITS_EXCEEDED`
  (`fastOriginTransfer`, sejak 2026-11-07) sehingga domain membalas `402
  DEPLOYMENT_DISABLED`. Pratinjau publik yang aktif tersedia melalui repo `web-preview`
  di GitHub Pages (`https://aksariki541-sketch.github.io/web-preview/`).
