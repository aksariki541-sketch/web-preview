# BRIEF.md — Portfolio Riki Aksa · Peak Act "Pendakian 2.023 mdpl"

Self-authored, not interviewed (explicit creative delegation: "pakai kan repo github di atas supaya web di atas makin hidup").

## Konteks & Aset Asli
- Situs: Portfolio Riki Aksa (`protofolioriki.my.id`), HTML/CSS/JS murni + prerender SEO (`tools/prerender.mjs`).
- Engine: `nateherkai/scroll-craft` v0.3.0 (`75d81f74`), verbatim (`scrollcraft.js` / `scrollcraft.css`).
- Aset asli: `TEKS.hiking.peaks` (Pokura 517, Buu Oge 650, Bulu Lolo 720, Toro Ngkilo Koloi 1.390, Telaga Angin 2.023 mdpl), foto Riki, lanyard 3D, proyek live.
- Aset baru: `assets/ascent/sky-plate.webp` (1920w, 86 KB) + `sky-plate-mobile.webp` (900w, 54 KB) — plat atmosferik gunung berlapis di atas lautan awan, horizon emas senja.

## Delapan Pertanyaan (Jawaban Terdelegasi)
1. **Vibe:** Tenang, sinematik, membumi, editorial monokrom dengan satu aksen cahaya emas senja.
2. **Urutan scroll:** Hero (lanyard 3D) → About → Proyek (+ mini-player) → Christy MD → Minat & Pendakian → Perjalanan Belajar → **Pendakian 2.023 mdpl (PUNCAK)** → Hubungi Saya (Basecamp).
3. **Kurva energi:** Pembuka ringan → substantif → interaktif → reflektif (timeline) → **puncak sinematik (ascent)** → ajakan kolaborasi yang hangat.
4. **Kurva rasa per babak:**
   - Hero: *Pengenalan* — kartu identitas 3D & topografi yang bergerak mengikuti pointer.
   - About: *Keakraban* — foto hitam putih & fakta diri yang terbuka lewat wipe.
   - Proyek: *Keyakinan* — karya nyata yang live, bisa didengar lewat mini-player.
   - Christy MD: *Rasa ingin tahu* — terminal command yang membalas saat disentuh.
   - Minat & Hiking: *Kelapangan* — dua sisi Riki (layar & alam).
   - Timeline: *Refleksi* — jurnal perjalanan yang menyala bertahap.
   - **Ascent (Puncak): *Kekaguman & momentum* — pembaca benar-benar mendaki dari 0 ke 2.023 mdpl; punggungan, kabut, dan langit bergeser mengikuti tangan mereka.**
   - Kontak: *Keteguhan* — tiba di basecamp 2.023 mdpl dan membuka percakapan.
5. **Signature move:** Peta rute pendakian sinematik dari 5 puncak asli Riki yang di-scrub oleh scroll (`#ascent`), tersinkron dengan altimeter halaman dan kartu basecamp penutup.
6. **Jarak dari premium-minimal:** Editorial sinematik — fotografi atmosferik berlapis + garis rute SVG presisi, tanpa gradien teks atau kartu generik.
7. **Struktur dunia:** Babak-babak berbeda (chaptered scenes) dengan satu benang merah ketinggian (0 → 2.023 mdpl), bukan worldflight video berat.
8. **Aset:** Foto & data asli dari repo + satu plat langit gunung hasil generate lokal (tanpa API eksternal saat runtime).

## Puncak (The Peak)
"It's the site where scrolling takes you from sea level to a 2,023-metre summit above a sea of clouds before you say hello."
- Tinggal di babak `#ascent` (`data-sc-act="pin"`, span 2.8 desktop / 2.2 mobile).
- Lima bidang kedalaman independen: langit jauh, punggungan jauh, rute SVG 5 puncak asli, kabut dekat + pendaki, dan HUD ketinggian.

## Fallback & Aksesibilitas
- Tanpa JS / engine gagal / `prefers-reduced-motion`: tahap tidak di-pin, seluruh rute tergambar penuh, kelima puncak menyala, angka final `2.023 mdpl` langsung terbaca.
- Scrubber elevasi bisa dipakai keyboard (panah, Home, End) dan pointer, dengan label ARIA yang memperbarui nama puncak & ketinggian.

## Polesan Entry & Handoff (2026-12-03)
- Judul & HUD memakai *greet-and-hold* (`0 1 0 0`), sehingga `0 mdpl · Basecamp` dan ajakan mendaki langsung terbaca ketika panggung terkunci; lede & rail selesai masuk dalam 3–5% pertama pin, bukan menyisakan pembuka gelap nyaris kosong.
- Tidak ada *authored silence* kosong di awal pin: keheningan visual tetap ada pada jeda sebelum `#ascent` (pita tipis setelah jurnal), sementara di dalam puncak selalu ada bidang yang merespons tangan pembaca.
- Altimeter halaman & `#back-top` menepi sejak panggung masuk `78vh` sampai ekornya melewati `84vh`, mencegah tumpang tindih dengan HUD `0 mdpl · Basecamp` di HP dan menjaga kontras komposit `≥ 4.5:1` juga pada lompatan scroll cepat.

## Polesan Full-Bleed, Senja & Fajar (2027-02-15)
- Panggung `#ascent` kini **full-bleed** selebar `documentElement.clientWidth` (`--ra-vw`)
  saat engine aktif; copy, HUD, rute SVG, dan rail tetap sejajar dengan kolom konten
  `--max + 24px` pada layar ≥1100px (`--ra-ascent-gutter`). Tanpa JS/reduced-motion,
  blok statis tetap mengikuti lebar `.wrap`.
- Ground `#ascent` menjadi `#0b0f16 #0b0f16` (senja → malam → fajar Basecamp) dan pita
  kecepatan setelah `#timeline` memakai `data-tone="dusk"` (`#10141c` + emas), menghapus
  selubang pastel `#cfd8e2` di kiri/kanan panggung.
- Dua respons hidup baru tanpa aset/runtime tambahan: `--ra-gust` (kabut & cahaya pendaki
  merespons kecepatan gulir nyata lalu meluruh ke 0 tanpa rAF idle) dan `--ra-dawn`
  (`.ascent__sunbreak` keemasan di belakang punggungan Telaga Angin, menguat dari `p=0.48`
  hingga `1` di 2.023 mdpl).
- Penutup Basecamp & footer mendapat zona aman dock `padding-bottom: 78px`; skip-link
  memakai `translateY(calc(-100% - 16px))` agar tidak menyisakan pita hitam di tepi atas.
- Laporan lengkap & feel-check: `BUILD-REPORT.md`. Bukti visual: `proof/`.

## Iterasi 2026-12-10 (ronde 3) — Self-authored under explicit creative delegation

- **Mandat:** pasang `nateherkai/scroll-craft` agar `web` & `rikimusicfy` makin hidup
  dan cek hasilnya di Vercel. Kedua situs sudah memakai engine yang sama; ronde
  ini memilih keputusan penulis berbasis bukti harness `shoot.mjs` dan tes UI
  yang tersedia tanpa menambah aset, autoplay, atau dependensi runtime baru.
- **Yang dipulihkan/dipoles (authored decisions dari bukti):**
  1. Tautan MusicfyRik di kartu proyek + `/experience/` dan stream `/api/demo`
     kembali ke deployment aktif `https://rikimusicfy.vercel.app/` (domain lama
     `musicfyrik.web.id` 402 `DEPLOYMENT_DISABLED`; `/api/demo` v3.15.34 bundel
     200/206 CORS-clean → spektrum Web Audio lintas-origin nyata kembali hidup).
  2. Lencana LIVE `SMP Negeri 4 Sigi` & `Portfolio Riki Aksa` dipulihkan setelah
     verifikasi HTTP 200 nyata (honest live readout, bukan dekorasi).
  3. Sambungan `/experience/` v3.15.34: chip Act 1 tahan plateau tanpa benturan
     `data-cue`/`data-sc-parallax`; copy Act 4 tahan sampai unpin (hilangnya 3
     frame piringan gelap kosong); engine tetap byte-identik upstream.
  4. Gerak aplikasi `rikimusicfy` (snap warna pil kontras ≥ 4.5:1, pil ujung rel
     tepat 0/max, swipe artwork tanpa flash 1 frame / race task `finish`).
- **Feeling curve, puncak `#ascent`, signature move mountain traverse, altimeter,
  walking stickman, dan basecamp:** tidak diubah; fingerprint `web` tetap satu
  baris. Silence: hush Basecamp & penutup `/experience/` Act 5 tetap tenang.
