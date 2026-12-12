# Portfolio — Riki Aksa

Situs portfolio pribadi: **<https://protofolioriki.my.id>**

Halaman statis (HTML + CSS + JavaScript murni, tanpa framework) yang di-deploy
ke Vercel. Seluruh konten teks dipisah ke satu berkas data (`teks.js`) dan
dirender ke DOM oleh `script.js`.

## Scrollcraft liveness, nol CLS, sambungan tertutup & resonansi spektral (12 Desember 2026 · v3.15.40)

- **First paint tanpa splash paksa:** kunjungan ulang sesi & `prefers-reduced-motion`
  melewati splash sebelum paint (`splash-skip`); kunjungan pertama hanya stempel
  ~260 ms + 320 ms fade (pengaman 450 ms), bukan 2,22–3,32 s.
- **Lanyard 3D hemat & nol CLS:** WebGL Three.js dipasang saat idle
  (`requestIdleCallback`, maks 900 ms) dan **dilepas saat hero keluar viewport**
  (poster `front-v6.jpg` tampil mulus). Tinggi `.hero-lanyard` di `<900px`
  disatukan `clamp(340px, 56svh, 460px)` untuk poster maupun kanvas sehingga
  memasang/melepas WebGL tidak lagi menggeser halaman 230px. **Lanyard tiering:**
  rasterizer perangkat lunak (SwiftShader/llvmpipe), Data Saver, dan HP sentuh
  memakai poster statis `front-v6.jpg` — menghilangkan longtask kompilasi shader
  PBR **6.834 ms → 228 ms**; desktop pointer halus ber-GPU keras tetap interaktif
  (mount idle → dispose di luar layar → remount).
- **Judul luruh sebelum sticky header:** `paintChrome()` multiplikatif (tanpa
  `!important` yang menghidupkan kembali HUD `#ascent` yang sudah tertutup) +
  opasitas grup `--ra-chrome-o` pada `.sc-is-split` (yang dikunci
  `opacity: 1 !important` oleh engine) membuat `MINAT & FOKUS`, `MENDAKI GUNUNG`,
  dan `HUBUNGI SAYA` memudar halus sebelum menyentuh `.site-header`.
- **Sambungan `#ascent → #contact`:** copy/HUD/kontrol menutup `0.90→1.0`, rel
  keluar dari tab order saat tertutup, altimeter mengunci tepat
  `2.023 · Puncak Telaga Angin`, `.stack` `minmax(0,1fr)` + `#ascent` full-bleed
  terpusat menghapus overflow horizontal 768px, dan scatter huruf `PORTFOLIO`
  memakai `--cy` valid. Momentum/lean/embusan berbasis `dt` settle tepat nol.
- **Basecamp tanpa layout shift:** slot `.cs-trace` memesan tinggi tetap
  (59px + 12px margin) dengan placeholder saat kosong dan rel chip satu baris
  yang bisa digulir sentuh/trackpad/keyboard (`tabindex="0"` + pudar tepi kanan)
  — munculnya chip saat mendaki tidak lagi menggeser `#contact` & footer 72px.
- **Ruang dengar `/experience/` (`?v=20261212a`):** seluruh cue menutup di `0..1`
  (tanpa `to=1.04` yang menembus `.site-bar`), panggung Act 3 & Act 4 opaque,
  pre-roll + fallback anti-blank sekuens 32 frame Act 4 (`FRAME 32/32` di `p=1`),
  `.chrome-fade` mobile, `.close__vinyl` rotasi fisik, dan serangan/peluruhan FFT
  berbasis `dt` (`elapsedMs`).
- **Resonansi spektral tiga kanal:** loop kanvas debu `/experience/` membaca
  bass/mid/treble nyata (radius/angkat, alpha hangat, kerlip; `spectralMoteEnergy`)
  tanpa loop baru dan kembali `0` saat hening. Analyser demo kartu MusicfyRik
  memisahkan `--ra-bass-level` (halo thumbnail) dan `--ra-treble-level` (rim pil
  EQ) di samping `--ra-md-level`; pause/hidden/reduced-motion menolkan ketiganya.
  `AudioContext` kini dibuat/di-resume sinkron di dalam gestur klik putar demo
  (aman untuk iOS Safari / WebView mobile, bukan menunggu event `play` asinkron).
- **Regresi & rilis:** `npm run test:seams` (`tools/verify-seams-v40.mjs`, **242/242**),
  total **531/531** pemeriksaan browser + **63/63** SEO (594 pemeriksaan);
  prerender `v=c9a7fd1845`; Playwright `rikimusicfy` **173/173**; engine upstream tetap byte-identik. Detail:
  `scrollcraft/builds/spectral-room-2026-12-12/` dan
  `rikimusicfy/docs/verification/SCROLLCRAFT-2026-12-12-v31540.md`.

## Mid-frequency resonance (11 Desember 2026 · v3.15.39)

- **Kartu MusicfyRik ikut terdengar secara visual:** energi rata-rata FFT kini
  ditulis pada kartu (`--ra-md-level`), bukan berhenti di equalizer. Ring EQ
  dan tepi thumbnail mengikuti energi nyata saat demo diputar, lalu kembali
  tepat nol ketika jeda. Tidak ada loop baru.
- **Ruang dengar memakai kanal mid yang sebelumnya menganggur:** `--room-mid`
  memberi cahaya proporsional pada chip hero, meter alur Act 2, dan indikator
  frame Act 4. Kembali transparan saat hening serta nonaktif pada reduced motion.
- Ruang dengar mirror memakai cache-bust `?v=20261211b`; aset portfolio
  diprerender ulang (`v=891e637a82`). Engine upstream tetap byte-identik.

## Living refresh Scrollcraft (11 Desember 2026 · v3.15.38)

- **Buku Besar Perjalanan interaktif (`#timeline`):** kelima tonggak "Perjalanan
  Belajar" kini bisa dipilih (klik/sentuh, hover pointer halus, fokus + panah
  `↑`/`↓`/`Home`/`End`). Kartu Catatan Perjalanan tidak lagi mengulang kalimat
  yang sama, melainkan menampilkan **artefak nyata + chip stack + tautan CTA**
  dari `TEKS.timeline.items[].artifact` (GitHub, Nakano Miku MD dengan filter
  Bot WhatsApp otomatis, Portfolio, Ruang dengar MusicfyRik, repositori Christy MD).
  Pilihan manual dilepas otomatis saat menggulir >80px (setelah masa tenggang 350ms) atau lewat tombol
  "Ikuti gulir ↺". Di layar `< 900px`, mengetuk tonggak membuka panel artefak
  sebaris di dalam daftar tanpa menggeser tinggi halaman saat digulir pasif.
- **Ruang dengar `/experience/` disinkronkan ke v3.15.38 (`?v=20261211a`):**
  piringan hero/chip/Act 2/Act 5 benar-benar berputar 33⅓ rpm (`--room-spin`)
  **hanya saat Suara terdengar**, bar EQ menari dari FFT nyata (`--room-eq-a/b/c`)
  dan diam tenang saat hening (loop GIF idle dihapus), treble `--room-high`
  menyalakan kilau lampu & LED jarum, serta gosokan piringan Act 4 menampilkan
  deviasi RPM langsung (`GOSOK +42`) yang kembali ke `33⅓ rpm` saat dilepas.
- **Kedalaman sentuh & sinyal menganggur:** keluarnya hero di layar sentuh kini
  memisahkan bidang tipografi hantu (jauh), kontur topografi (tengah), dan kartu
  lanyard (dekat); `--ra-proj-p` yang sebelumnya menganggur kini menggerakkan
  settle halus dermaga mini-player.
- Regresi baru: `npm run test:journey` (`tools/verify-journey-v37.mjs`).
  Brief & laporan: `scrollcraft/builds/living-refresh-2026-12-11/`.

## Living refresh Scrollcraft (10 Desember 2026 · v3.15.35)

- **Jejak kunjungan dibawa ke Basecamp (`scrollcraft-living.js`):** puncak yang
  disorot / ketinggian tertinggi di `#ascent`, filter karya, command Christy MD
  yang dipilih (klik/keyboard), dan pemutaran demo MusicfyRik tampil sebagai chip
  `.cs-trace` di kartu Basecamp dan **terbawa ke pesan CTA WhatsApp** beserta
  sublabel kontekstualnya, bukan direset ke pesan generik.
- **Catatan lapangan dwell di `#ascent`:** berhenti menggulir ~850 ms di dalam
  babak pendakian memunculkan catatan selisih ketinggian dari `TEKS.hiking.peaks`
  asli di bawah nama camp; langsung menyingkir saat digulir lagi (tanpa rAF idle).
- **`/experience/` disinkronkan ke v3.15.35 (`?v=20261210d`):** rel Act 3
  `data-sc-pan="0"` + padding-kanan presisi `48vw - 0.5 * lebar kartu` sehingga
  kartu B2 mendarat di `52vw` pada `p=1` tanpa overshoot HP, judul kartu 2–3 kata,
  catatan liner dwell Act 4 yang bebas sentuhan stamp/transport di `390×844`/
  `360×640`/`320×568`, jejak babak `.is-heard` + resolusi Act 5, dan dot rel
  native pada reduced-motion.
- Brief & laporan lengkap: `scrollcraft/builds/living-refresh-2026-12-10/`.
  Engine `scrollcraft.js` / `scrollcraft.css` tetap byte-identik upstream.

## Struktur

```
index.html          Halaman utama — SUDAH DI-PRERENDER (isi HTML = hasil render JS)
teks.js             Semua data teks: judul, proyek, timeline, kontak, dsb.
script.js           Render DOM + interaksi (tema, menu, filter, splash, reveal)
style.css           Seluruh gaya
lanyard.js          Kartu lanyard 3D (WebGL) di hero — geser & balik
scrollcraft.js/.css Engine nateherkai/scroll-craft (MIT, tidak diubah)
scrollcraft-init.js Adapter lifecycle engine + fallback kartu 3D non-WebGL
scrollcraft-living.js Lapisan khusus situs: ground per seksi (termasuk senja → malam →
                    fajar di #ascent), momentum baca global (--ra-flow/--ra-lean pada
                    kontur hero & penunjuk arah pendaki), pil filter proyek meluncur (FLIP
                    transform, snap presisi & fail-open), paralaks jendela proyek per kartu
                    dari koordinat layout bebas-transform (tanpa umpan balik --ra-card-in),
                    penjelajah puncak dua arah (baris puncak ↔ titik SVG, keyboard
                    Enter/Spasi + aria-pressed), Catatan Perjalanan, punggungan & altimeter
                    mdpl (otomatis menepi saat kartu Basecamp tampil), terminal Christy MD,
                    Basecamp penutup, Pita Kecepatan (reaksi pada kecepatan gulir + pita
                    senja menuju puncak), embusan angin kabut & fajar puncak (#ascent),
                    lencana LIVE proyek (hanya yang HTTP 200 terverifikasi), jam WITA,
                    mini-player streaming live /api/demo MusicfyRik (fallback MP3 lokal) &
                    gema spektrum Web Audio nyata pada kartu proyek saat diputar,
                    catatan lapangan dwell #ascent & jejak kunjungan (.cs-trace) yang
                    terbawa ke pesan CTA WhatsApp di Basecamp
scrollcraft-page.css Gaya bidang hero, jurnal timeline (judul dirakit per kata agar tak
                    teriris saat membungkus 2 baris), bar elevasi bawah ramah sentuh di
                    layar <=1100px dengan ruang aman back-to-top & footer, panggung #ascent
                    full-bleed dengan kolom konten sejajar, sun-break & kabut angin, kartu
                    Basecamp, pita kecepatan, mini-player, spektrum kartu & reduced-motion
experience/         Ruang dengar MusicfyRik: 5 babak Scrollcraft, sequence 32 frame & transport halaman
scrollcraft/        Brief, BUILD-REPORT, FINGERPRINTS & bukti visual (proof/) babak ascent
altimeter.js        Altimeter pendakian (0–2.023 mdpl) + klik untuk seek scroll
assets/audio/       Cuplikan cadangan lokal 25,6 s untuk mini-player MusicfyRik (MP3 96 kbps;
                    sumber utama = https://rikimusicfy.vercel.app/api/demo)
assets/             Foto, ikon, pratinjau proyek, tekstur kartu lanyard
favicon.ico         Ikon untuk crawler & tab browser
robots.txt          Izin rayap + lokasi sitemap
sitemap.xml         Sitemap (termasuk image sitemap)
404.html            Halaman error
site.webmanifest    Manifest PWA
vercel.json         Konfigurasi deploy & header cache
tools/prerender.mjs Generator HTML statis untuk SEO + cache-bust `?v=<sha1>`
tools/audit.mjs     Audit SEO mandiri (63 pemeriksaan)
tools/verify-*.mjs  Regresi browser: motion, experience, sky, living, journey, seams-v40
google99eb63dd21cce203.html  Berkas verifikasi Google Search Console
SEO.md              Panduan lengkap SEO + status verifikasi Google
```

## Mengubah konten

1. Sunting **`teks.js`** (proyek, teks, tautan, sosial media).
2. Jalankan prerender supaya HTML statis ikut diperbarui:

   ```bash
   npm run seo:setup     # sekali saja, memasang jsdom & playwright-core di tools/
   npm run build:seo     # tulis ulang index.html + segarkan lastmod sitemap
   npm run check:seo     # audit; gagal (exit 1) kalau ada yang kurang
   npm run test:motion     # regresi browser ScrollCraft (desktop, HP, reduced-motion)
   npm run test:experience # regresi /experience/ (desktop, HP reduced-motion)
   npm run test:seams      # v3.15.40: splash, under-chrome, nol CLS, sambungan #ascent & mirror
   npm run test:sky        # langit hidup #ascent, night header & Suara ruang dengar
   npm run test:living     # lapisan living refresh & rewind Basecamp → puncak
   npm run test:journey    # Buku Besar Perjalanan interaktif & panel sebaris HP
   ```

   > Di Linux headless, jalankan dengan `DISPLAY=` kosong dan
   > `CHROME_PATH=/opt/playwright-browsers/chromium-1243/chrome-linux64/chrome`
   > (Chrome penuh) agar WebGL/SwANGLE tidak gagal terhubung ke Xvnc.

3. Commit & push. Vercel men-deploy otomatis.

> Langkah 2 **wajib** setelah mengubah `teks.js`, `script.js`, atau `style.css`.
> Tanpa itu, crawler melihat konten versi lama dan pengunjung yang menyimpan
> cache akan mendapat JS basi (header cache di `vercel.json` bersifat
> `immutable` selama 1 tahun — skrip prerender mengganti `?v=<hash>` otomatis).

## SEO

Konten halaman di-prerender menjadi HTML statis sehingga terbaca oleh crawler
yang tidak menjalankan JavaScript (Bingbot, DuckDuckBot, bot WhatsApp/Telegram)
dan oleh Googlebot tanpa menunggu render queue. Ditambah structured data
JSON-LD (`Person`, `WebSite`, `ProfilePage`, `ItemList`), image sitemap, dan
Open Graph lengkap.

Cakupan kata kunci nama (`riki aksa`, `rikiaksa`, `iki`, `rik`) ditanggung oleh
paragraf *About Me* dan `Person.alternateName`. Sesuai permintaan pemilik,
seluruh sebutan sekolah dan lokasi tidak dipakai lagi; `npm run check:seo`
ikut menjaga agar frasa-frasa itu tidak muncul kembali. Seluruh ikon eksternal
(favicon, ikon home screen, ikon hasil pencarian Google) memakai **foto Riki**,
bukan huruf "RA".

Rincian lengkap, termasuk status **verifikasi Google Search Console**, ada di
**[`SEO.md`](SEO.md)**.

## Ruang dengar MusicfyRik (8 Desember 2026)

Portfolio kini juga memuat halaman **`/experience/`** dari repo `rikimusicfy`,
diadaptasi supaya semua CTA "Buka pemutar" tetap menuju aplikasi asli. Halaman
ini mandiri (HTML/CSS/JS + engine Scrollcraft MIT) dan bisa dibuka dari tautan
**Ruang dengar** pada mini-player di bagian proyek.

- **5 babak berbeda**: hero berlapis, flow dokumenter, rail daftar lagu,
  sequence piringan 32 frame, dan penutup pustaka.
- **Signature move**: transport bar memetakan halaman menjadi "lagu" 03:48;
  bisa diseret, diketik dengan keyboard, atau diputar untuk menjelajah otomatis.
- **Mini-player reaktif**: memutar streaming langsung dari
  `https://rikimusicfy.vercel.app/api/demo` (v3.15.34, bundel Range + CORS
  khusus origin portfolio) dan otomatis jatuh ke MP3 lokal bila endpoint gagal.
  Label sumber jujur mengikuti host yang mengalirkan byte; tautan **Buka app**
  menuju `https://rikimusicfy.vercel.app`. Equalizer membaca energi frekuensi
  Web Audio CORS-clean saat diputar. Tidak autoplay; loop visual berhenti saat
  pause dan tidak berjalan pada `prefers-reduced-motion`. Jika Web Audio tidak
  tersedia, equalizer memakai fallback CSS.
- Asset experience diberi query versi pada CSS/JS agar aman dari header cache
  immutable Vercel. Halaman tercantum di `sitemap.xml`.

## Langit hidup #ascent & ruang dengar bersuara (8 Desember 2026)

- **`#ascent` (`scrollcraft-living.js` + `.ascent__sky-fx`)**: kanvas atmosfer di
  belakang punggungan menampilkan bintang & Bima Sakti yang berkedip saat fase
  malam pendakian, meteor sesekali, kristal kabut yang terbawa kecepatan gulir
  (`--ra-gust`), serta percik cahaya keemasan saat fajar dan puncak 2.023 mdpl
  tercapai. Loop tidur otomatis saat `#ascent` di luar layar dan berhenti total
  pada `prefers-reduced-motion`.
- **`/experience/`**: disinkronkan dengan `rikimusicfy` — kini punya debu cahaya
  ruang, piringan Act 4 yang bisa di-scratch (seret mendatar), dan tombol
  **Suara** opsional di bilah transport yang memutar cuplikan lokal sambil
  menggerakkan spektrum Web Audio nyata.
- Verifikasi baru: `npm run test:sky` (`tools/verify-sky.mjs`).

## Catatan teknis

- Prerender bersifat *idempoten*: dijalankan berulang kali hasilnya identik.
- Prerender **tidak mengubah tampilan**. Isi `header`/`main`/`footer` pada HTML
  statis sama persis dengan yang dihasilkan `script.js` di browser — saat JS
  dimuat, elemen-elemen itu ditulis ulang dengan markup yang identik.
- Tanpa JavaScript, blok `<noscript>` menampilkan navigasi apa adanya dan
  menyembunyikan kontrol yang memang butuh JS (tombol menu, sakelar tema,
  filter proyek).
- Semua ikon (`favicon.ico`, `assets/favicon.png`, `icon-192/512.png`,
  `apple-touch-icon.png`) dibuat dari crop foto Riki; berkas `assets/favicon.svg`
  (huruf "RA") sudah dihapus dari repo.
- `cleanUrls` di `vercel.json` **dimatikan** supaya berkas verifikasi
  `google99eb63dd21cce203.html` menjawab `200` pada URL persisnya — Google
  tidak mengikuti redirect saat memverifikasi. Sebagai gantinya ada satu
  redirect eksplisit `/index.html` → `/`.


## Scrollcraft — gerak dan fallback (27 November 2026)

Integrasi memakai engine MIT dari [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft)
(commit upstream `75d81f74e83692add18cd7a8a8e078b8a887a579`). Engine
`scrollcraft.js` / `scrollcraft.css` dan `SCROLLCRAFT-LICENSE` tetap utuh.

- `scrollcraft-init.js`: adapter lifecycle, transisi filter proyek (FLIP),
  pelepasan engine saat tab tersembunyi/reduced-motion, serta lifecycle kartu 3D.
- `scrollcraft-page.css`: kedalaman pointer di hero, judul yang mengikuti lebar
  kolom (termasuk font fallback), dan konten selalu terbaca jika engine gagal.
- `altimeter.js`: perubahan preferensi gerak dibaca langsung; posisi dihitung
  ulang setelah filter mengubah tinggi halaman.
- Jika WebGL tidak tersedia, kartu identitas asli ditampilkan sebagai gambar.
  Tidak ada salinan engine baru, scroll-jacking, atau dependensi runtime tambahan.

### Lapisan hidup (2 Desember 2026)

`scrollcraft-living.js` menambah gerak tanpa mengubah tata letak, kartu, atau
tipografi asli (engine tetap tidak disentuh):

- **Ground hidup**: celah di sekitar kartu berganti suasana per seksi
  (`data-ground="terang gelap"` di `script.js`): hangat, sejuk, hijau, lumut,
  pasir, lalu netral. Ikut tema terang/gelap/sistem dan tombol tema manual.
- **Jejak timeline**: garis "Perjalanan Belajar" tergambar sampai garis baca
  dan setiap titik menyala saat dilewati.
- **Angka mdpl**: ketinggian puncak (data asli `teks.js`) tumbuh bersama bar
  elevasinya; pembaca layar selalu mendapat nilai akhir.
- Judul ABOUT ME, MINAT & FOKUS, MENDAKI GUNUNG kini kinetik (chars/words
  bergantian), PERJALANAN BELAJAR memakai wipe; kartu proyek mendapat cahaya
  kursor (hanya pointer halus).
- reduced-motion: garis penuh, titik menyala, angka final sejak awal.

### Lapisan hidup (2 Desember 2026)

`scrollcraft-living.js` menambah gerak tanpa mengubah tata letak, kartu, atau
tipografi asli (engine tetap tidak disentuh):

- **Ground hidup**: celah di sekitar kartu berganti suasana per seksi
  (`data-ground="terang gelap"` di `script.js`): hangat, sejuk, hijau, lumut,
  pasir, lalu netral. Ikut tema terang/gelap/sistem dan tombol tema manual.
- **Jejak timeline**: garis "Perjalanan Belajar" tergambar sampai garis baca
  dan setiap titik menyala saat dilewati.
- **Angka mdpl**: ketinggian puncak (data asli `teks.js`) tumbuh bersama bar
  elevasinya; pembaca layar selalu mendapat nilai akhir.
- Judul ABOUT ME, MINAT & FOKUS, MENDAKI GUNUNG kini kinetik (chars/words
  bergantian), PERJALANAN BELAJAR memakai wipe; kartu proyek mendapat cahaya
  kursor (hanya pointer halus).
- reduced-motion: garis penuh, titik menyala, angka final sejak awal.

### Verifikasi harness & kedalaman lanjutan (30 November 2026)

- **Navbar bersih**: `--header-bg` dibuat opak penuh (terang `#f6f6f4`, gelap
  `#121214`) dan judul kinetik mendapat `.is-under-chrome` dari
  `scrollcraft-living.js` sehingga memudar tepat sebelum menyentuh tepi bawah
  header. Harness resmi `scroll-craft` (`shoot.mjs`, desktop 1440px & HP 390px)
  sebelumnya melaporkan `CONTRAST FAIL` 1.93:1 ("WEBSITE & PROYEK") dan 1.18:1
  ("CHRISTY MD") saat judul melintas di belakang header; kini seluruh cue
  lolos ≥ 4.5:1 di frame terburuk dan `no dead scroll detected`.
- **Punggungan gunung SVG** (`.ridge-wrap` di `script.js`): dibangun murni dari
  lima ketinggian asli `teks.js` (517, 650, 720, 1.390, 2.023 mdpl). Garis
  tergambar mengikuti `--sc-p` kartu, titik puncak menyala selaras dengan bar
  mdpl, dan penanda pendaki bergerak di sepanjang jalur (`getPointAtLength`)
  mengikuti ketinggian altimeter halaman (termasuk `PortfolioAltimeter.seekMdpl`).
- **Minat & Fokus**: lencana nomor menyala saat barisnya melewati garis baca
  (80% tinggi layar), bukan menunggu progres seluruh kartu.
- **Pratinjau Christy MD**: balasan penuh langsung tersedia bagi pembaca layar
  (`aria-live="polite"`); salinan visual (`aria-hidden`) mengetik ≤360 ms dan
  langsung tampil penuh pada `prefers-reduced-motion`.

Uji browser lokal (Chrome/Chromium terpasang):

```sh
npm run seo:setup
npm run build:seo
npm run check:seo
npm run test:motion
# Jika Chrome tidak ditemukan:
CHROME_PATH=/path/to/chrome npm run test:motion
```

Uji mencakup lebar 320/390/768/1440px, filter cepat, tema/menu, reduced-motion
langsung, kegagalan engine, dan HTML tanpa JavaScript. Screenshot disimpan di
`test-results/motion/` (tidak di-commit). Kode pemutar WebGL memakai bundle yang
sudah ada; lingkungan headless tanpa GPU memverifikasi fallback statisnya.

### Entry `#ascent` & handoff kontrol melayang (3 Desember 2026)

- **Sapaan awal puncak**: judul & HUD `#ascent` di `script.js` memakai kontrak
  *greet-and-hold* `data-sc-cue="0 1 0 0"`, sedangkan lede (`0 1 0.03 0`) dan
  rail elevasi (`0 1 0.05 0`) tuntas masuk dalam 3–5% pertama pin. Sebelumnya
  cue satu nilai (`0.02`–`0.08`) membuat frame awal pin di HP hampir hanya
  berisi langit gelap dan rute kecil sebelum judul/HUD terangkat.
- **Zona HP pendek**: batas minimum posisi HUD mobile diperbarui
  `178px → 190px` agar copy dan HUD tetap terpisah di `320×568`.
- **Handoff bersih**: `body.is-in-ascent` aktif sejak panggung masuk `78vh`
  (tetap sampai ekor `< 84vh`). Altimeter dan `#back-top` menepi seketika selama
  babak ini sehingga pil altimeter tidak menutupi `0 mdpl` saat panggung naik
  dan cincin `#back-top` tidak berdesakan dengan `Basecamp`; keduanya kembali
  normal setelah pembaca keluar ke bagian kontak.
- **Bukti**: `npm run check:seo` **62/62**, `npm run test:motion` **158/158**
  (termasuk entry `1440×900`, `390×844`, `320×568` dan kembalinya `#back-top`),
  serta `shoot.mjs` upstream `75d81f7` desktop & HP: `no dead scroll detected`,
  seluruh cue `≥ 4.5:1` pada frame terburuk, `consoleErrors=[]`, `failed=[]`.
  Prerender memperbarui `index.html` dan hash aset immutable `?v=` otomatis.

### Lapisan sinematik hero, proyek & terminal hidup (3 Desember 2026)

- **Hero multi-bidang & keluar kinetik**: judul `PORTFOLIO` dipecah per huruf
  (tetap satu kata utuh bagi pembaca layar & crawler lewat `aria-label` dan
  `textContent` yang identik) dengan gradien yang diukur per huruf agar tetap
  menyambung mulus saat tiap huruf melayang/berotasi halus mengikuti `--ra-hero-p`.
  Bidang kontur, kata hantu `RIKI`, horizon, dan lanyard merespons posisi pointer
  (`--ra-hero-mx` / `--ra-hero-my`) pada kedalaman berbeda, plus suar puncak
  berdenyut pada garis horizon.
- **Kaskade proyek 3D & sinyal Live**: setiap `.project-card` naik dan melandai
  dari `rotateX` kecil saat memasuki viewport (`--ra-card-in`), thumbnail bergeser
  lembut mengikuti `--ra-proj-p`, dan lencana `Live` mendapat denyut cahaya halus.
- **Terminal Christy MD otonom**: saat `.cmd-box` terlihat ≥40% di viewport dan
  pengguna belum berinteraksi, terminal menjalankan demo langsung (`.menu`,
  `.play`, `.ai`, `.sticker`) dengan status `LIVE DEMO`. Interaksi hover, fokus,
  atau klik pengguna langsung mengambil alih dan menahan demo selama 9 detik.
  Berhenti otomatis saat keluar viewport, tab tersembunyi, atau reduced-motion.
- **Suasana & altimeter**: lapisan `.ambient-glow` mengikuti warna ground seksi
  aktif, dan pil altimeter menampilkan arah gulir (`▲` ke atas / `▼` ke bawah)
  sebagai elemen `.alt-dir` terpisah di samping `#alt-mdpl` sehingga tidak
  terhapus saat `paint()` memperbarui angka mdpl. Panah menyala penuh saat
  halaman digulir dan tetap terlihat samar saat diam.
- **Bukti**: `npm run check:seo` **62/62**, `npm run test:motion` **167/167**
  (termasuk ikon arah bertahan setelah `paint()`, terlihat nyata saat gulir
  turun `opacity=1, rotate=180deg` dan naik `opacity=1, rotate=0deg`, serta
  tetap terlihat saat diam), dan `shoot.mjs` desktop `1440×900` & HP `390×844`:
  `no dead scroll detected`, seluruh cue `≥ 4.5:1` pada frame terburuk.
  Engine upstream tetap byte-identik.


## Scrollcraft — gerak dan fallback (27 November 2026)

Integrasi memakai engine MIT dari [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft)
(commit upstream `75d81f74e83692add18cd7a8a8e078b8a887a579`). Engine
`scrollcraft.js` / `scrollcraft.css` dan `SCROLLCRAFT-LICENSE` tetap utuh.

- `scrollcraft-init.js`: adapter lifecycle, transisi filter proyek (FLIP),
  pelepasan engine saat tab tersembunyi/reduced-motion, serta lifecycle kartu 3D.
- `scrollcraft-page.css`: kedalaman pointer di hero, judul yang mengikuti lebar
  kolom (termasuk font fallback), dan konten selalu terbaca jika engine gagal.
- `altimeter.js`: perubahan preferensi gerak dibaca langsung; posisi dihitung
  ulang setelah filter mengubah tinggi halaman.
- Jika WebGL tidak tersedia, kartu identitas asli ditampilkan sebagai gambar.
  Tidak ada salinan engine baru, scroll-jacking, atau dependensi runtime tambahan.

### Lapisan hidup (2 Desember 2026)

`scrollcraft-living.js` menambah gerak tanpa mengubah tata letak, kartu, atau
tipografi asli (engine tetap tidak disentuh):

- **Ground hidup**: celah di sekitar kartu berganti suasana per seksi
  (`data-ground="terang gelap"` di `script.js`): hangat, sejuk, hijau, lumut,
  pasir, lalu netral. Ikut tema terang/gelap/sistem dan tombol tema manual.
- **Jejak timeline**: garis "Perjalanan Belajar" tergambar sampai garis baca
  dan setiap titik menyala saat dilewati.
- **Angka mdpl**: ketinggian puncak (data asli `teks.js`) tumbuh bersama bar
  elevasinya; pembaca layar selalu mendapat nilai akhir.
- Judul ABOUT ME, MINAT & FOKUS, MENDAKI GUNUNG kini kinetik (chars/words
  bergantian), PERJALANAN BELAJAR memakai wipe; kartu proyek mendapat cahaya
  kursor (hanya pointer halus).
- reduced-motion: garis penuh, titik menyala, angka final sejak awal.

Uji browser lokal (Chrome/Chromium terpasang):

```sh
npm run seo:setup
npm run build:seo
npm run check:seo
npm run test:motion
# Jika Chrome tidak ditemukan:
CHROME_PATH=/path/to/chrome npm run test:motion
```

Uji mencakup lebar 320/390/768/1440px, filter cepat, tema/menu, reduced-motion
langsung, kegagalan engine, dan HTML tanpa JavaScript. Screenshot disimpan di
`test-results/motion/` (tidak di-commit). Kode pemutar WebGL memakai bundle yang
sudah ada; lingkungan headless tanpa GPU memverifikasi fallback statisnya.


## Scrollcraft — gerak dan fallback (27 November 2026)

Integrasi memakai engine MIT dari [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft)
(commit upstream `75d81f74e83692add18cd7a8a8e078b8a887a579`). Engine
`scrollcraft.js` / `scrollcraft.css` dan `SCROLLCRAFT-LICENSE` tetap utuh.

- `scrollcraft-init.js`: adapter lifecycle, transisi filter proyek (FLIP),
  pelepasan engine saat tab tersembunyi/reduced-motion, serta lifecycle kartu 3D.
- `scrollcraft-page.css`: kedalaman pointer di hero, judul yang mengikuti lebar
  kolom (termasuk font fallback), dan konten selalu terbaca jika engine gagal.
- `altimeter.js`: perubahan preferensi gerak dibaca langsung; posisi dihitung
  ulang setelah filter mengubah tinggi halaman.
- Jika WebGL tidak tersedia, kartu identitas asli ditampilkan sebagai gambar.
  Tidak ada salinan engine baru, scroll-jacking, atau dependensi runtime tambahan.

### Lapisan hidup (2 Desember 2026)

`scrollcraft-living.js` menambah gerak tanpa mengubah tata letak, kartu, atau
tipografi asli (engine tetap tidak disentuh):

- **Ground hidup**: celah di sekitar kartu berganti suasana per seksi
  (`data-ground="terang gelap"` di `script.js`): hangat, sejuk, hijau, lumut,
  pasir, lalu netral. Ikut tema terang/gelap/sistem dan tombol tema manual.
- **Jejak timeline**: garis "Perjalanan Belajar" tergambar sampai garis baca
  dan setiap titik menyala saat dilewati.
- **Angka mdpl**: ketinggian puncak (data asli `teks.js`) tumbuh bersama bar
  elevasinya; pembaca layar selalu mendapat nilai akhir.
- Judul ABOUT ME, MINAT & FOKUS, MENDAKI GUNUNG kini kinetik (chars/words
  bergantian), PERJALANAN BELAJAR memakai wipe; kartu proyek mendapat cahaya
  kursor (hanya pointer halus).
- reduced-motion: garis penuh, titik menyala, angka final sejak awal.

Uji browser lokal (Chrome/Chromium terpasang):

```sh
npm run seo:setup
npm run build:seo
npm run check:seo
npm run test:motion
# Jika Chrome tidak ditemukan:
CHROME_PATH=/path/to/chrome npm run test:motion
```

Uji mencakup lebar 320/390/768/1440px, filter cepat, tema/menu, reduced-motion
langsung, kegagalan engine, dan HTML tanpa JavaScript. Screenshot disimpan di
`test-results/motion/` (tidak di-commit). Kode pemutar WebGL memakai bundle yang
sudah ada; lingkungan headless tanpa GPU memverifikasi fallback statisnya.


## Scrollcraft — gerak dan fallback (27 November 2026)

Integrasi memakai engine MIT dari [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft)
(commit upstream `75d81f74e83692add18cd7a8a8e078b8a887a579`). Engine
`scrollcraft.js` / `scrollcraft.css` dan `SCROLLCRAFT-LICENSE` tetap utuh.

- `scrollcraft-init.js`: adapter lifecycle, transisi filter proyek (FLIP),
  pelepasan engine saat tab tersembunyi/reduced-motion, serta lifecycle kartu 3D.
- `scrollcraft-page.css`: kedalaman pointer di hero, judul yang mengikuti lebar
  kolom (termasuk font fallback), dan konten selalu terbaca jika engine gagal.
- `altimeter.js`: perubahan preferensi gerak dibaca langsung; posisi dihitung
  ulang setelah filter mengubah tinggi halaman.
- Jika WebGL tidak tersedia, kartu identitas asli ditampilkan sebagai gambar.
  Tidak ada salinan engine baru, scroll-jacking, atau dependensi runtime tambahan.

### Lapisan hidup (2 Desember 2026)

`scrollcraft-living.js` menambah gerak tanpa mengubah tata letak, kartu, atau
tipografi asli (engine tetap tidak disentuh):

- **Ground hidup**: celah di sekitar kartu berganti suasana per seksi
  (`data-ground="terang gelap"` di `script.js`): hangat, sejuk, hijau, lumut,
  pasir, lalu netral. Ikut tema terang/gelap/sistem dan tombol tema manual.
- **Jejak timeline**: garis "Perjalanan Belajar" tergambar sampai garis baca
  dan setiap titik menyala saat dilewati.
- **Angka mdpl**: ketinggian puncak (data asli `teks.js`) tumbuh bersama bar
  elevasinya; pembaca layar selalu mendapat nilai akhir.
- Judul ABOUT ME, MINAT & FOKUS, MENDAKI GUNUNG kini kinetik (chars/words
  bergantian), PERJALANAN BELAJAR memakai wipe; kartu proyek mendapat cahaya
  kursor (hanya pointer halus).
- reduced-motion: garis penuh, titik menyala, angka final sejak awal.

Uji browser lokal (Chrome/Chromium terpasang):

```sh
npm run seo:setup
npm run build:seo
npm run check:seo
npm run test:motion
# Jika Chrome tidak ditemukan:
CHROME_PATH=/path/to/chrome npm run test:motion
```

Uji mencakup lebar 320/390/768/1440px, filter cepat, tema/menu, reduced-motion
langsung, kegagalan engine, dan HTML tanpa JavaScript. Screenshot disimpan di
`test-results/motion/` (tidak di-commit). Kode pemutar WebGL memakai bundle yang
sudah ada; lingkungan headless tanpa GPU memverifikasi fallback statisnya.


## Scrollcraft — gerak dan fallback (27 November 2026)

Integrasi memakai engine MIT dari [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft)
(commit upstream `75d81f74e83692add18cd7a8a8e078b8a887a579`). Engine
`scrollcraft.js` / `scrollcraft.css` dan `SCROLLCRAFT-LICENSE` tetap utuh.

- `scrollcraft-init.js`: adapter lifecycle, transisi filter proyek (FLIP),
  pelepasan engine saat tab tersembunyi/reduced-motion, serta lifecycle kartu 3D.
- `scrollcraft-page.css`: kedalaman pointer di hero, judul yang mengikuti lebar
  kolom (termasuk font fallback), dan konten selalu terbaca jika engine gagal.
- `altimeter.js`: perubahan preferensi gerak dibaca langsung; posisi dihitung
  ulang setelah filter mengubah tinggi halaman.
- Jika WebGL tidak tersedia, kartu identitas asli ditampilkan sebagai gambar.
  Tidak ada salinan engine baru, scroll-jacking, atau dependensi runtime tambahan.

### Lapisan hidup (2 Desember 2026)

`scrollcraft-living.js` menambah gerak tanpa mengubah tata letak, kartu, atau
tipografi asli (engine tetap tidak disentuh):

- **Ground hidup**: celah di sekitar kartu berganti suasana per seksi
  (`data-ground="terang gelap"` di `script.js`): hangat, sejuk, hijau, lumut,
  pasir, lalu netral. Ikut tema terang/gelap/sistem dan tombol tema manual.
- **Jejak timeline**: garis "Perjalanan Belajar" tergambar sampai garis baca
  dan setiap titik menyala saat dilewati.
- **Angka mdpl**: ketinggian puncak (data asli `teks.js`) tumbuh bersama bar
  elevasinya; pembaca layar selalu mendapat nilai akhir.
- Judul ABOUT ME, MINAT & FOKUS, MENDAKI GUNUNG kini kinetik (chars/words
  bergantian), PERJALANAN BELAJAR memakai wipe; kartu proyek mendapat cahaya
  kursor (hanya pointer halus).
- reduced-motion: garis penuh, titik menyala, angka final sejak awal.

Uji browser lokal (Chrome/Chromium terpasang):

```sh
npm run seo:setup
npm run build:seo
npm run check:seo
npm run test:motion
# Jika Chrome tidak ditemukan:
CHROME_PATH=/path/to/chrome npm run test:motion
```

Uji mencakup lebar 320/390/768/1440px, filter cepat, tema/menu, reduced-motion
langsung, kegagalan engine, dan HTML tanpa JavaScript. Screenshot disimpan di
`test-results/motion/` (tidak di-commit). Kode pemutar WebGL memakai bundle yang
sudah ada; lingkungan headless tanpa GPU memverifikasi fallback statisnya.


## Scrollcraft — gerak dan fallback (27 November 2026)

Integrasi memakai engine MIT dari [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft)
(commit upstream `75d81f74e83692add18cd7a8a8e078b8a887a579`). Engine
`scrollcraft.js` / `scrollcraft.css` dan `SCROLLCRAFT-LICENSE` tetap utuh.

- `scrollcraft-init.js`: adapter lifecycle, transisi filter proyek (FLIP),
  pelepasan engine saat tab tersembunyi/reduced-motion, serta lifecycle kartu 3D.
- `scrollcraft-page.css`: kedalaman pointer di hero, judul yang mengikuti lebar
  kolom (termasuk font fallback), dan konten selalu terbaca jika engine gagal.
- `altimeter.js`: perubahan preferensi gerak dibaca langsung; posisi dihitung
  ulang setelah filter mengubah tinggi halaman.
- Jika WebGL tidak tersedia, kartu identitas asli ditampilkan sebagai gambar.
  Tidak ada salinan engine baru, scroll-jacking, atau dependensi runtime tambahan.

### Lapisan hidup (2 Desember 2026)

`scrollcraft-living.js` menambah gerak tanpa mengubah tata letak, kartu, atau
tipografi asli (engine tetap tidak disentuh):

- **Ground hidup**: celah di sekitar kartu berganti suasana per seksi
  (`data-ground="terang gelap"` di `script.js`): hangat, sejuk, hijau, lumut,
  pasir, lalu netral. Ikut tema terang/gelap/sistem dan tombol tema manual.
- **Jejak timeline**: garis "Perjalanan Belajar" tergambar sampai garis baca
  dan setiap titik menyala saat dilewati.
- **Angka mdpl**: ketinggian puncak (data asli `teks.js`) tumbuh bersama bar
  elevasinya; pembaca layar selalu mendapat nilai akhir.
- Judul ABOUT ME, MINAT & FOKUS, MENDAKI GUNUNG kini kinetik (chars/words
  bergantian), PERJALANAN BELAJAR memakai wipe; kartu proyek mendapat cahaya
  kursor (hanya pointer halus).
- reduced-motion: garis penuh, titik menyala, angka final sejak awal.

Uji browser lokal (Chrome/Chromium terpasang):

```sh
npm run seo:setup
npm run build:seo
npm run check:seo
npm run test:motion
# Jika Chrome tidak ditemukan:
CHROME_PATH=/path/to/chrome npm run test:motion
```

Uji mencakup lebar 320/390/768/1440px, filter cepat, tema/menu, reduced-motion
langsung, kegagalan engine, dan HTML tanpa JavaScript. Screenshot disimpan di
`test-results/motion/` (tidak di-commit). Kode pemutar WebGL memakai bundle yang
sudah ada; lingkungan headless tanpa GPU memverifikasi fallback statisnya.

## Kedalaman jendela proyek & akurasi #hiking (25 Januari 2027)

- **Angka mdpl & bar `#hiking` akurat saat terbaca:** progres `--ra-peak-p` kini
  mengikuti posisi kartu `#hiking` sendiri di viewport, sehingga `517, 650, 720,
  1.390, 2.023 mdpl` dan lebar bar proporsionalnya sudah lengkap saat kartu berada
  di zona baca (sebelumnya baru penuh setelah kartu keluar layar).
- **Paralaks jendela proyek per kartu (`--ra-thumb-p`):** tiap tangkapan layar proyek
  bergeser halus berdasarkan pusat kartunya sendiri di dalam bingkai 16:10 dengan
  overscan 12% (tidak ada tepi gambar yang terbuka), sementara zoom hover tetap halus.
- **Foto About bebas celah latar:** skala minimum 1.06 dengan geseran ±2.5% menjaga
  overscan selalu menutupi bingkai di seluruh rentang gulir.
- Semua efek nonaktif total pada `prefers-reduced-motion`, tanpa JS, dan tanpa
  menambah aset atau loop rAF idle baru. Regresi baru ada di `npm run test:motion`
  (144 pemeriksaan browser).

## Host hidup & sambungan mulus (10 Desember 2026 · rikimusicfy v3.15.34)

- **Tautan proyek MusicfyRik & CTA `/experience/` dipulihkan ke deployment hidup:**
  domain lama `musicfyrik.web.id` membalas `402 DEPLOYMENT_DISABLED` di edge
  Vercel. Kartu proyek, JSON-LD `ItemList`, dan keempat tautan pemutar di
  `/experience/` kini mengarah ke **`https://rikimusicfy.vercel.app/`**
  (terverifikasi HTTP 200, `app-version` 3.15.34).
- **Lencana LIVE jujur:** `SMP Negeri 4 Sigi` dan `Portfolio Riki Aksa` diverifikasi
  kembali HTTP 200 sehingga `live: true` dipulihkan (komentar 402 basi dihapus).
- **`/api/demo` hidup lintas-origin lagi:** mini-player memakai stream produksi
  terlebih dahulu (`206` Range + `X-Demo-Source: bundled` + ACAO origin
  portfolio) dengan fallback MP3 lokal otomatis bila ditolak.
- **`/experience/` v3.15.34:** disinkronkan byte dengan `rikimusicfy/public/experience/`
  untuk engine/skrip/aset/`SCORE`/`BRIEF`; delta portfolio hanya `<base>`,
  canonical, tautan live, `?v=20261210b`, dan `.foot__portfolio`. Chip Act 1 lepas
  konflik cue/paralaks & tahan plateau; copy Act 4 tahan sampai unpin tanpa ekor
  piringan gelap kosong (`shoot.mjs` 0 cue never-peaks, desktop & HP no dead
  scroll, semua cue ≥ 4.5:1).
- Verifikasi lokal: `check:seo` **63/63**; `test:motion` **175/175**;
  `test:sky` **17/17**; `test:experience` **20/20**; `test:living` **21/21**
  (cek fokus sheen kini polling keadaan akhir, bukan sleep tetap).
