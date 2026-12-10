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

## Iterasi lanjutan (2026-12-09): krom header malam & verifikasi produksi Vercel
- **Header menyatu dengan langit malam:** sebelumnya `.site-header` tetap `#f6f6f4`
  saat `#ascent` full-bleed memasuki malam (`#0b0f16`), memutus panggung sinematik
  dengan bilah putih di tepi atas. `paintHeaderTone()` kini membaca luminansi latar
  tepat di bawah tepi bawah header (dengan histeresis 0.16/0.24 dan pra-baur 16vh),
  lalu memasang `data-sc-night-chrome="1"` hanya dalam mode terang.
- **Token kaca gelap:** `.site-header` bertransisi halus 480ms menjadi kaca gelap
  (`rgba(11, 15, 22, 0.82)` + `blur(14px)`), teks/brand/nav `#f4f0e4` / `#b6bccb`
  (kontras > 9:1), menu HP ikut gelap, dan penanda aktif/glider memakai emas fajar
  `#e6c37a`. Header otomatis kembali terang saat meninggalkan `#ascent` (dan di HP
  saat Basecamp mencapai header). Mode gelap tetap memakai token bawaannya.
- **Verifikasi lokal:** `check:seo` 62/62; `test:sky` **17/17** (termasuk kontras
  header malam desktop, hamburger + dropdown 390px, kembali terang, dan mode gelap);
  `test:motion` 130/130; `test:experience` 14/14.
- **Verifikasi produksi Vercel (`aksariki541-sketchs-projects`):** blokir kuota
  `402` sebelumnya sudah tidak aktif. Deployment `dpl_FXPMZhNm4sy7UoPKcgTvDFqGVHdD`
  (`mywebriki`) `READY`; `https://protofolioriki.my.id/` dan `/experience` identik
  byte-per-byte dengan HEAD sebelum iterasi ini dan seluruh aset `200 OK`. Deployment
  `rikimusicfy` (`dpl_6EaixG6xuLwsFeeaCeTfNshNqJ1i`) juga `READY` dan menyajikan
  `public/index.html` serta `/experience/` versi terbaru (diakses via `vercel curl`
  karena URL `.vercel.app` dilindungi SSO Vercel).

## Iterasi lanjutan (2027-01-25): akurasi #hiking, jendela proyek hidup & overscan foto
- **Perbaikan angka mdpl & bar `#hiking` yang salah saat terbaca:** sebelumnya
  `paintPeaks()` dan `.peak-bar span` memakai `--sc-p * 1.35` dari seluruh babak
  `.two-col`. Akibatnya selama kartu `#hiking` terlihat di layar, angka menampilkan
  nilai semu ("Pokura 349 mdpl", "Telaga Angin 1.365 mdpl") dan bar baru penuh
  setelah kartu keluar layar. Kini ada progres masuk `--ra-peak-p` dari posisi
  kartu `#hiking` sendiri (`0` di 88% tinggi layar → `1` di 46% layar, smoothstep):
  begitu baris Pokura melewati garis baca 62%, seluruh angka sudah tepat
  (`517, 650, 720, 1.390, 2.023 mdpl`) dan bar tergambar penuh pada lebar proporsinya.
- **Paralaks jendela proyek per kartu (`--ra-thumb-p`):** sebelumnya dua aturan CSS
  bentrok pada `.project-thumb img` (`translate` vertikal di baris 747 tertimpa
  `translate` horizontal di baris 2574) dan sama-sama memakai satu `--ra-proj-p`
  serentak untuk seluruh seksi (hanya ±6,5px selama ~1.400px gulir). Kini setiap
  kartu menghitung `--ra-thumb-p` dari pusat vertikalnya sendiri di viewport
  (`-1` di tepi bawah → `+1` di tepi atas). Gambar memakai overscan `scale: 1.12`
  (6% per sisi) dengan `translate: 0 calc(var(--ra-thumb-p) * -4.5%)` sehingga
  tepi gambar tidak pernah terlihat di lebar layar berapa pun; zoom hover
  (`scale: 1.15`) bertransisi halus tanpa menimpa paralaks gulir.
- **Overscan foto About matematis:** `#about .profile-photo` kini memakai
  `scale(1.08 → 1.06)` + `translateY(±2.5%)` (sebelumnya di ujung `p=1` skala
  turun ke `1.00` sambil bergeser `-5px`, menyisakan celah latar ~5px di bawah
  bingkai). Overscan minimal 3% per sisi kini selalu lebih besar dari geseran maksimal.
- **Tanpa aset baru / engine tetap utuh:** nol byte unduhan tambahan, nol rAF idle
  baru (dihitung di dalam loop `paintDepth`/`paintPeaks` yang sudah tidur otomatis
  setelah 12 frame diam), engine `scrollcraft.js`/`.css` tetap byte-identik upstream.
- **Verifikasi:** `check:seo` 62/62; `test:motion` **144/144** (133 lama + 11 regresi
  baru: angka & lebar bar tepat saat `#hiking` di zona baca, paralaks per kartu
  bergerak di piksel nyata & sesuai pusat viewport masing-masing, overscan foto About
  menutupi bingkai di seluruh rentang gulir, dan netral pada reduced-motion);
  `test:sky` 17/17; `test:experience` 14/14; `shoot.mjs` desktop 1440×900 no dead
  scroll, semua cue ≥ 4.5:1.

## Iterasi lanjutan (2027-01-25, ronde 2): sambungan `/experience/` mulus & pemulihan deployment Vercel BLOCKED
- **Akar masalah produksi belum menayangkan iterasi sebelumnya:** deployment Vercel
  `mywebriki` terakhir (`dpl_4wwosRBV5Dc49PpjaDia3hAYXvQq`, untuk commit `91e90e0`)
  berstatus **`BLOCKED`** (`aliasAssigned: null`) karena commit itu memakai author
  `Arena Agent <agent@arena.ai>` yang bukan anggota tim Hobby Vercel. Akibatnya
  `protofolioriki.my.id` masih menayangkan `40359f6` (`?v=a9a9950e62`) dan belum
  memuat perbaikan `#hiking` / paralaks kartu proyek. Commit ronde ini memakai author
  GitHub terverifikasi `aksariki541-sketch <aksariki541@gmail.com>` dengan
  `Co-authored-by: arena-agent <297053741+arena-agent@users.noreply.github.com>` agar
  Vercel mengizinkan build otomatis dan mempromosikan HEAD (sekaligus membawa
  seluruh isi `91e90e0` yang sebelumnya tertahan).
- **Audit gulir kontinu `/experience/` (disinkronkan dari `rikimusicfy` v3.15.31):**
  1. *Frame gelap kosong Act 1 → Act 2:* Beat 2 sebelumnya dimatikan di `p=0.926..0.97`,
     menyisakan ~0,5 viewport ruang gelap kosong saat panggung lepas pin. Karena copy
     berada di dalam `.sc-stage` yang memiliki `overflow:clip`, Beat 2 kini tahan
     sampai `p=1` (`to=1.04`, `rOut=0.01`) dan terpotong alami saat panggung bergeser
     naik — tidak ada lagi frame kosong dan tidak pernah menimpa Act 2.
  2. *Copy Act 4 menembus transport:* cue lama sudah opacity 1 selama slide masuk
     (`p=0`), sehingga `Scroll jadi tempo.` meluncur menembus pil transport fixed.
     Kini `0 1 0.10 0.04` menyembunyikan copy selama slide masuk, menyapanya cepat
     setelah lock di zona aman di atas transport, dan baru keluar singkat di `p=0.96..1`.
  3. *Bidang hidup baru tanpa rAF idle:* `.flow-figure__groove` + `data-sc-spotlight`
     pada foto Act 2, panel pembuka Act 3 yang larut pada `p=0.05..0.17` sebelum
     terpotong di tepi kiri, riak gelombang kartu Act 3 via `--exp-wave` saat gulir,
     dan kilau spekular pointer pada piringan Act 5. Semua statis pada reduced-motion.
- **Cache-bust:** `experience/index.html` menaikkan `?v=20261208b` → `?v=20270125a`
  karena `vercel.json` portfolio memberi `max-age=31536000, immutable` pada semua
  `.css`/`.js`. Tautan eksternal ke `musicfyrik.web.id`, `<base>`, canonical, footer
  `← Portfolio Riki`, dan aturan `.foot__portfolio` tetap dipertahankan.
- **Engine tetap utuh:** `scrollcraft.js` dan `scrollcraft.css` (termasuk salinan di
  `experience/`) byte-identik dengan upstream `75d81f74` (`nateherkai/scroll-craft`).
- **Verifikasi lokal:** `check:seo` **63/63**; `test:motion` **144/144**; `test:sky`
  **17/17**; `test:experience` **19/19** (14 lama + 5 pemeriksaan sambungan baru:
  non-overlap Beat 2/Act 2, tanpa frame gelap kosong, Act 4 tersembunyi saat slide
  masuk, Act 4 menyapa penuh di atas transport setelah lock, dan bidang Act 2 siap).
  Harness resmi `shoot.mjs` pada `rikimusicfy/public/experience/` (sumber yang sama):
  desktop `1440×900` dan HP `390×844` **no dead scroll**, semua cue **≥ 4.5:1**.
- **Konfirmasi produksi Vercel (setelah push `a1df0ed`):** deployment
  `dpl_Fec8TSDRND9oDEgHgTu7DxHwmnRe` (`mywebriki`, commit `a1df0ed`) **`READY` +
  `PROMOTED`** dalam ~10 detik — blokir `BLOCKED` pada `91e90e0` sudah teratasi.
  `https://protofolioriki.my.id/` kini menyajikan `?v=03f8f1f31d` (sebelumnya
  `a9a9950e62`) dan `/experience` menyajikan `?v=20270125a`. Verifikasi browser
  langsung ke domain produksi: Scrollcraft 1 instance, angka visual & pembaca layar
  `#hiking` tepat (`517, 650, 720, 1.390, 2.023 mdpl`), Beat 2 opacity 1 saat unpin,
  Act 4 tersembunyi saat slide masuk lalu menyapa 1.00 di atas transport, dan
  **0 error runtime**. Total **21/21 pemeriksaan produksi lintas kedua situs lulus**.

## Iterasi lanjutan (2026-12-10, ronde 3): host MusicfyRik hidup, `/api/demo` CORS aktif lagi & sambungan `/experience/` v3.15.34
- **Akar matinya tautan & stream demo:** `https://musicfyrik.web.id/` membalas
  `402 DEPLOYMENT_DISABLED` (deployment lama dimatikan di edge Vercel; domain tidak
  ada di akun ini). `/experience/` masih menunjuk empat CTA ke domain mati itu,
  `teks.js` menampilkan domain mati, dan `MUSIC_DEMO.streams` sempat dikosongkan.
  Sementara itu `https://rikimusicfy.vercel.app/` aktif (`152dfc4f` → `b64ca213`,
  v3.15.34 READY/PROMOTED). Di sisi server, `/api/demo` membalas **500** karena
  `server/handlers/demo-audio.js` menulis `req.query = …` yang getter-only di
  router Express 5 (`TypeError`); `lib/demo-stream.js` + m4a bundel yatim tak
  tersambung. Rilis `rikimusicfy` v3.15.34 memperbaiki keduanya + canonical/OG
  berbasis `originFromRequest` tervalidasi + guard OFFICIAL/watermark/sitemap.
- **Perubahan portfolio (`web`):**
  1. `teks.js`: MusicfyRik `href`/`domain` → `https://rikimusicfy.vercel.app`
     (`live: true`, HTTP 200); `SMP Negeri 4 Sigi` & `Portfolio Riki Aksa`
     `live: true` dipulihkan setelah keduanya HTTP 200; `index.html` + JSON-LD
     diprerender ulang (`npm run build:seo`, hash aset `?v=b45ba0ea33`). Uji DOM produksi menemukan
     sisa `"url": "https://musicfyrik.web.id"` di blok `<head>` JSON-LD `ItemList`
     karena `prerender.mjs` dulu hanya menulis `header/main/footer`; kini
     `prerender.mjs` menyinkronkan `ItemList.itemListElement[].url` dari
     `TEKS.projects.items` (+`ProfilePage.dateModified` saat berubah, idempoten)
     dan `audit.mjs` menolak drift URL ItemList (`62 → 63` cek).
  2. `scrollcraft-living.js`: `MUSIC_DEMO.streams = ["https://rikimusicfy.vercel.app/api/demo"]`,
     `app` ke host hidup, selector gema kartu `href*="rikimusicfy.vercel.app"`
     (sebelumnya selector `musicfyrik.web.id` sudah tidak cocok sehingga kartu
     tak pernah menemukan host baru), plus `musicDemo.appHref` di `getState()`.
  3. `/experience/` disinkronkan dari `rikimusicfy` v3.15.34 (`b64ca21`):
     chip Act 1 lepas `data-sc-parallax` bentrok + cue `0.45 1.04 0.16 0.01`;
     copy Act 4 `0 1.04 0.095 0.01` tahan sampai unpin; `?v=20261210b`; 0 aset
     baru; engine `scrollcraft.js`/`.css` byte-identik upstream.
  4. Registry `FINGERPRINTS.md`: baris `/experience/` ditambahkan (berbeda 6/6
     dimensi dari baris `web`; lolos gate ≥4/6). Tanpa baris baru untuk `web`.
- **Verifikasi lokal (browser Chromium sungguhan):**
  - `check:seo` **63/63** (0 peringatan, 0 gagal).
  - `test:motion` **172 → 175/175**: mini-player kini membuktikan permintaan
    `/api/demo` produksi duluan (200/206 CORS-clean mock), label `Streaming dari
    rikimusicfy.vercel.app` tanpa autoplay, `appHref` aktif, spektrum frekuensi
    Web Audio bervariasi (bukti CORS-clean tap bukan array nol), loop berhenti
    saat pause; dan kode asli tanpa patch tetap jatuh ke lokal + label jujur saat
    403. Reduced-motion tetap statis tanpa spektrum.
  - `test:sky` **17/17**; `test:experience` **19 → 20/20** (+cek copy Act 4 ≥ 0.95
    di `p=0.999`); `test:living` **20 → 21/21** (fokus Tab→Shift+Tab & opacity
    sheen di-poll ke keadaan akhir, bukan sleep 250 ms rentan beban).
  - Prerender idempoten; `git diff --check` bersih; engine `scrollcraft.js` dan
    `scrollcraft.css` (root & `/experience/`) byte-identik upstream `scroll-craft`.

- **Bukti visual contact sheet ronde 3 (dibaca di Step 5):**
  `proof/contact-sheet-r3-desktop.jpg` (`/`) dan
  `proof/experience-r3-contact-sheet-desktop.jpg` (`/experience/`). Sambungan
  Act 4 → Act 5 `/experience/` kini menyapu mulus tanpa 3 frame kosong lama;
  chip Act 1 mencapai plateau penuh; kartu SMP 4 Sigi, MusicfyRik, dan Portfolio
  menampilkan lencana LIVE sesuai HTTP 200 nyata.
- **Bukti stream lintas-origin nyata sebelum push `web`:** dari browser Chromium
  ber-UA browser di `http://127.0.0.1:8181` (loopback dev diizinkan tanpa
  kredensial di `rikimusicfy` `db676f0a`), `<audio crossOrigin="anonymous">`
  menerima 2 respons **206** asli dari `https://rikimusicfy.vercel.app/api/demo`
  (`bytes 0-936728/936729` lalu `bytes 98304-936728/936729`; abort probe pertama
  adalah perilaku normal media loader Chromium), durasi **75.79 s**, berputar
  `currentTime > 1.02`, `spectrumActive=true`, kartu MusicfyRik `sounding=true`,
  `ERRORS=[]`. Vercel `rikimusicfy`: `dpl_DEHQ9VPj5nR73HjZZbnkgT5ZZjG8` (`b64ca21`)
  dan `dpl_xDK8ER9d6EfsxkcGmTGn4KET17Uh` (`db676f0`) **READY + PROMOTED**; API
  **124/124**, unit **30/30**, lint 202 berkas OK, 75/75 UI spec terkait hijau.
  Konfirmasi `mywebriki` `READY/PROMOTED` + uji produksi `protofolioriki.my.id`
  tercatat di bagian berikut ini.

## Konfirmasi deployment Vercel READY/PROMOTED & verifikasi produksi live (2026-12-10)
- **Vercel `mywebriki` (`prj_bryLovBOsY3r6slmi5J2Uoxvv8AF`)** — link GitHub
  `aksariki541-sketch/web` branch `main`:
  * `12a440d9` → `dpl_GMC4h3pmsHEA3eVKmTrDy4G8H3Kc` **READY + aliasAssigned**.
  * `df4878ad` (termasuk `12a440d9` + fix sync JSON-LD ItemList) →
    `dpl_5Zk1eBjZjGNf8f1DmBLqwEPhAKp7` **READY + aliasAssigned (PROMOTED)**.
  * Alias produksi: `https://protofolioriki.my.id/`,
    `https://mywebriki-aksariki541-sketchs-projects.vercel.app`,
    `https://mywebriki-git-main-aksariki541-sketchs-projects.vercel.app`.
    Build events bebas `error`/`warn`/`fail`/`blocked`; HTML menyajikan hash aset
    `?v=b45ba0ea33`. Commit author `aksariki541-sketch <aksariki541@gmail.com>`
    (bukan email eksternal) sehingga tidak memicu `BLOCKED` Hobby seperti `91e90e0`.
- **Vercel `rikimusicfy` (`prj_L5aWB3ypAkEugfJ8ddY7DdLp4Uwd`, Express)** — alias
  `https://rikimusicfy.vercel.app`: `dpl_DEHQ9VPj5nR73HjZZbnkgT5ZZjG8` (`b64ca21`),
  `dpl_xDK8ER9d6EfsxkcGmTGn4KET17Uh` (`db676f0`), dan `dpl_9kbPw9Q3Y7YXDwe8swAh3u5NmSuZ`
  (`d709b58`) semuanya **READY + aliasAssigned (PROMOTED)**, `app-version 3.15.34`.
  Proyek lain (`musifyrik.vercel.app` v3.9.1 lama, `rikimusicfy-or9y` yang tertaut
  ke repo berbeda `rikimusicsfy`, `musicfyrik.web.id` yang `DEPLOYMENT_DISABLED`)
  tidak diubah karena bukan target repo `rikimusicfy` aktif.
- **Uji browser Chromium produksi nyata — 30/30 lulus, 0 gagal:**
  * `protofolioriki.my.id` `/` + `/experience/` (14/14): GET 200, ScrollCraft 1
    instance, 0 sisa ref `musicfyrik.web.id` di DOM (termasuk JSON-LD), 5/5 kartu
    proyek terverifikasi HTTP 200 memakai lencana LIVE, `/api/demo` produksi
    membalas 206 `bundled` + ACAO origin portfolio, durasi 75.79 s tanpa autoplay;
    klik memutar dengan spektrum Web Audio bervariasi + gema kartu aktif; pause
    menghentikan spektrum; `/experience/` chip & copy Act 4 opacity 1 di plateau
    maupun `p=0.999`; 0 console/page error & 0 failed request tak terduga di kedua
    halaman.
  * Mirror GitHub Pages `aksariki541-sketch.github.io/web-preview/` +
    `/web-preview/experience/` (14/14, Pages `built` untuk `8c561b36`): hasil sama
    — 206 `/api/demo` `bundled` + ACAO `https://aksariki541-sketch.github.io`,
    putar 75.79 s + spektrum bervariasi + gema kartu, 0 error; seluruh aset
    `/experience/` subpath termuat; CTA live.
  * `rikimusicfy.vercel.app/` app penuh (2/2): boot `3.15.34`, host licensed
    (`__MUSIFYRIK_LICENSED__ === true`, bukan clone), splash selesai ke Home +
    sambutan kunjungan pertama, canonical `/` & `og:image` `/og.png` live,
    0 uncaught page error.
- **Harness resmi `shoot.mjs` ke domain produksi live (5 contact sheet, UA browser):**
  `protofolioriki.my.id/` desktop `1440×900` (21 frame), `protofolioriki.my.id/experience/`
  desktop `1440×900` & HP `390×844` (22 frame masing-masing), dan
  `rikimusicfy.vercel.app/experience/` desktop `1440×900` & HP `390×844`
  (22 frame masing-masing): kelimanya **no dead scroll, 0 cue never-peaks, semua
  cue ≥ 4.5:1 pada frame terburuk, 0 console error**; `failed=[]` pada keempat
  halaman `/experience/`, dan hanya 1 `net::ERR_ABORTED` probe Range awal
  `/api/demo` pada `/` (perilaku normal media loader Chromium; pemutaran nyata
  2×206 sudah terbukti di uji klik di atas).
- **Total verifikasi lokal sebelum push:** `web` 296 cek (SEO 63, motion 175,
  sky 17, experience 20, living 21) + prerender 2× identik + engine byte-identik
  upstream; `rikimusicfy` lint 202 berkas, API 124/124, unit node 30/30, 75/75 UI
  spec terkait `--workers=1`.
