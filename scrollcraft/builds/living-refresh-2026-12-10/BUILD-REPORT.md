# BUILD-REPORT.md — Living Refresh 2026-12-10 · `web` & `rikimusicfy` v3.15.35

> **Self-authored under explicit creative delegation** (lihat `BRIEF.md`).
> Iterasi polesan pada dua situs Scrollcraft yang sudah ada; engine upstream
> `scrollcraft.js` (`md5 712aa96e…`) dan `scrollcraft.css` (`md5 d8f7ce99…`)
> **byte-identik** di `web/`, `web/experience/`, dan `rikimusicfy/public/experience/`.

## 1. Grammar & mengapa tujuh grammar lain tidak dipakai

Kedua situs mempertahankan grammar yang sudah terbangun dan teruji:
- **`web` · Chaptered editorial** (7 babak alur → 1 puncak pin `#ascent` span 2.8 → Basecamp `#contact`). Mengganti grammar pada iterasi *living refresh* akan membuang struktur konten, prerender SEO, dan identitas visual yang sudah disetujui pengguna.
- **`rikimusicfy/public/experience/` · Rhythmic cutlist** (5 babak: pin → flow → pan → scrub → pin, disatukan oleh signature move *transport halaman-sebagai-lagu 03:48*). Bukan filmic one-shot (tidak ada satu kamera terus-menerus), bukan worldflight (tidak ada video chain berat), bukan live surface (halaman pemasaran pendamping, bukan pemutar itu sendiri), bukan typographic poster / gallery / split stage (tiap babak memakai perangkat berbeda sesuai kurva rasa).

## 2. Signature move (dipertahankan, diperdalam)

1. **`web` · Pendakian 2.023 mdpl (`#ascent`) + Jejak Kunjungan ke Basecamp:**
   - **Dwell-triggered field note (`feel.md §4`):** setelah pengunjung berhenti menggulir ~850 ms di dalam `#ascent`, catatan kecil muncul di bawah nama camp pada HUD (`+670 mdpl dari Bulu Lolo · 1.390 mdpl`, `Puncak tertinggi · 2.023 mdpl`, dst.) — dihitung murni dari selisih `TEKS.hiking.peaks` asli. Langsung menyingkir pada event `scroll` pertama (sebelum rAF), tanpa loop idle (satu `setTimeout`, dibatalkan saat hidden/unmount/reduced-motion).
   - **A trace of where they have been → CTA (`approved-collection.md §5` + `feel.md §4`):** blok `.cs-trace` di kartu Basecamp (`#contact`) menampilkan maksimal 3 chip dari tindakan nyata pengunjung: puncak yang disorot / ketinggian tertinggi yang dicapai, filter karya, command Christy MD yang diklik/di-Enter (bukan auto-demo), dan pemutaran contoh MusicfyRik. Pilihan itu **dibawa ke pesan CTA WhatsApp** (`wa.me/6282320532450?text=…`) dan sublabel CTA (`Diskusi bot WhatsApp · balasan paling cepat`, dll.), bukan direset ke pesan generik.
2. **`rikimusicfy/public/experience/` (disalin byte-identik JS ke `web/experience/`) · Transport 03:48 + Rel Presisi + Jejak Babak:**
   - **Perbaikan pendaratan rel Act 3 (`devices.md §3` — *measure the overflow, do not assume it*):** pengukuran manual menemukan `data-sc-pan="0.14"` menambah overshoot `+188px` di HP `390px` sehingga kartu terakhir **B2** terdorong ke `center = 7px` (`left = -149px`, 75% keluar layar kiri) pada `p=1`. Kini `data-sc-pan="0"` + `padding-right: calc(48vw - 0.5 * lebar-kartu)` (`clamp(7.5rem,12.5vw,10.5rem)` di desktop, `min(40vw,10rem)` di HP; termasuk memperbaiki override `.rail` di blok media kedua `theme.css`). Hasil terukur: B2 berhenti **tepat di `52vw` (`±0.1px`) pada `p=1`** di `1440×900`, `390×844`, `360×640`, dan `320×568`. Judul kartu dipangkas menjadi 2–3 kata (`Ketik. Ketemu.`, `Ikut bernyanyi.`, `Sedang ramai.`, `Bawa pergi.`) agar tidak terbaca sebagai pecahan kata `RE EVALUATE` saat melintasi tepi.
   - **Dwell-triggered liner note Act 4 (`#peakDwellNote`):** muncul setelah diam ~900 ms pada frame 32-langkah setelah jarum turun (`p=0.12..0.96`), membaca waktu halaman nyata (`02:02 / 03:48`) dan status audio ruang yang jujur (`seret piringan untuk menggosok` / `tekan ▶ untuk memutar lagi` / `suara ruang mengalun` lewat event `roomaudio:state` dari `room-living.js`). Di HP, `margin` `<p>` bawaan (10px) dinolkan dan kontrak tinggi stamp (`+.25rem`, 16.2px) + jeda 10.4px + note (`+1.6rem`, 13px) menjamin **nol sentuhan dengan stamp maupun pil transport** pada `390×844`, `360×640`, dan `320×568`.
   - **Jejak babak (`is-heard`) & resolusi Act 5 (`#closeTrace`):** pin cue `I A L J P` menampilkan titik emas pada babak yang sudah dilewati; saat ≥3 babak dilewati, Act 5 menampilkan rangkuman perjalanan nyata (`5 dari 5 babak… · 4 dari 4 sisi sudah disorot`) sehingga akhir halaman terasa sebagai kedatangan dengan catatan, bukan footer kosong.
   - **Aksesibilitas rel reduced-motion:** klik dot A1..B2 / panah keyboard kini menggeser `scrollLeft` wilayah `overflow-x: auto` native (sebelumnya menggulir halaman vertikal sehingga rel tidak bergerak sama sekali pada reduced-motion).
3. **SPA `rikimusicfy` v3.15.35 · Kedalaman Charts (`screen-motion.js` + `styles/scrollcraft-motion.css`):**
   - `.kw-leader` & `.kw-snapshot` ikut reveal-on-scroll dan pointer spotlight (alpha `.14` agar kontras teks tetap tinggi). Watermark rank raksasa (`.kw-leader-watermark`) dan copy (`.kw-leader-copy`) bergerak pada laju berbeda (`-14px` vs `+5px`) memakai properti individual `translate` sehingga `transform: rotate(-12deg)` milik watermark tetap utuh. Nonaktif pada reduced-motion & mode Super Ringan.

## 3. Perbaikan kebenaran lintas-repo (`web` ↔ `rikimusicfy`)

- `MUSIC_DEMO.streams` disambungkan ke `["https://rikimusicfy.vercel.app/api/demo"]` (v3.15.34 sudah memperbaiki Express 5 + bundled m4a HTTP 206 Range + CORS `https://protofolioriki.my.id` & loopback). Diverifikasi di browser nyata dari origin `https://protofolioriki.my.id` maupun `http://127.0.0.1`: `loadedmetadata` menghasilkan `duration = 75.789s`, `ACAO` sesuai origin. Fallback otomatis ke `assets/audio/musicfyrik-demo.mp3` tetap aktif bila endpoint menolak (403/jaringan).
- `MUSIC_DEMO.app`, kartu proyek #04, dan JSON-LD `ItemList` kini mengarah ke `https://rikimusicfy.vercel.app` (HTTP 200), bukan `musicfyrik.web.id` (HTTP 402).
- Kartu #03 (`smpnegeri4sigi.my.id`) dan #05 (`protofolioriki.my.id`) diaktifkan `live: true` setelah diverifikasi HTTP 200 — kini seluruh 5 kartu proyek memakai lencana LIVE secara jujur.
- `web/experience/` disinkronkan penuh ke v3.15.34 + v3.15.35 (chip Act 1 bebas konflik `data-sc-parallax` + cue `0.45 1.04 0.16 0.01`; copy Act 4 `0 1.04 0.095 0.01` tahan sampai unpin; keempat CTA ke `https://rikimusicfy.vercel.app/`; tetap mempertahankan `<base>`, canonical, `?v=20261210d`, dan tautan `← Portfolio Riki`).

## 4. Kurva rasa & feel-check (cold scroll terhadap contact sheet)

| Babak | Rasa yang direncanakan | Rasa saat cold scroll (sheet 29 & 32 frame) | Tindakan |
|---|---|---|---|
| Portfolio Hero → About | dikenali → akrab | langsung mengenali "PORTFOLIO" + lanyard 3D, lalu foto B&W & fakta diri | dipertahankan |
| Portfolio Proyek → Christy | yakin → penasaran | 5 lencana LIVE + mini-player streaming hidup + terminal command interaktif | dipertahankan, stream diperbarui ke host hidup |
| Portfolio Minat → Timeline | lega → reflektif | dua kartu tenang, lalu jurnal yang menyala sebelum keheningan pita senja | dipertahankan |
| **Portfolio `#ascent` (PUNCAK)** | **kagum / momentum** | langit malam → fajar, angka mdpl naik, dan saat berhenti sejenak catatan lapangan muncul tanpa mengganggu bacaan | **ditambah dwell field note** |
| Portfolio Basecamp `#contact` | diingat / keteguhan | kartu Basecamp mengingat puncak yang dicapai & minat yang dipilih, CTA WhatsApp membawa konteksnya | **ditambah visitor trace → CTA** |
| Ruang dengar Intro → Sisi A → Rel | dikenali → dipahami → penasaran | Beat 1→2 mulus; rel HP kini mendarat utuh per kartu tanpa overshoot B2 di ujung | **diperbaiki pendaratan rel & judul pendek** |
| **Ruang dengar Jarum Turun (PUNCAK)** | **deg-degan** | 32 frame jarum turun tahan terbaca sampai unpin; berhenti sejenak memunculkan liner note | **ditambah dwell liner note + perbaikan jarak HP** |
| Ruang dengar Pustaka `#mulai` | siap | CTA utuh di atas transport + jejak babak yang telah dilewati | **ditambah resolusi jejak perjalanan** |

Tidak ada dua babak berurutan yang menghasilkan rasa sama; tidak ada babak pengisi yang ditambahkan.

## 5. Verifikasi yang dijalankan (semua lulus)

- **`web`:**
  - `npm run build:seo` 2× (idempoten, cache-bust `v=bf0b426deb`, sinkron otomatis URL ItemList JSON-LD dari `TEKS.projects.items`) & `npm run check:seo`: **63 lulus · 0 peringatan · 0 gagal**.
  - `npm run test:motion`: **193/193 lulus** (mock `/api/demo` memakai irisan HTTP 206 Range asli + cek label fallback 403) (320/390/768/1440px, reduced-motion, no-JS, stream hidup termocked MP3 asli + fallback 403, visitor trace → CTA WhatsApp, dwell note 1.390 & 2.023 mdpl).
  - `npm run test:experience`: **24/24 lulus** (termasuk keselarasan baseline liner note + stamp desktop dengan jarak ≥24px di atas transport) (termasuk CTA host hidup, chip tanpa konflik paralaks, Act 4 late-pin ≥0.95, B2 di 52vw pada `p=1`).
  - `npm run test:sky`: **17/17 lulus** (menunggu luminansi header deterministik, bukan sleep 550ms).
  - `npm run test:living`: **21/21 lulus** (termasuk polling fokus keyboard sheen).
  - `shoot.mjs` resmi (`1440×900`, 29 frame): **no dead scroll**, **0 cue never-peak**, kontras minimum **4.83:1**, **0 console error** (`ERR_ABORTED` pada `/api/demo` adalah pembatalan unduhan sisa oleh Chromium setelah atom `moov` terbaca pada `preload="metadata"`; `loadedmetadata` terverifikasi 75.79s).
- **`rikimusicfy` v3.15.35:**
  - `npm run lint`: **203 berkas JS valid**.
  - `npm run build:release`: sukses (`styles/scrollcraft-motion.css` → `public/scrollcraft-motion.css` 28.2 KB).
  - `npm run test:api`: **124/124 lulus**; `node --test tests/*.unit.test.js`: **30/30 lulus**.
  - Playwright (`--workers=1`, dijalankan per-batch pada sandbox 1-core): **94/94 lulus** mencakup `audio-pulse` (2), `charts` (8), `experience-living` (11), `experience-room` (3), `experience-seams` (6), `home-depth` (3), `player-34` (9), `scrollcraft-deck` (5), `scrollcraft-fullplayer` (4), `scrollcraft-liveness` (10), `scrollcraft-living-v1533` (6), **`scrollcraft-living-v1535` (10, baru)**, `scrollcraft-motion` (3), `scrollcraft-screens` (8), `scrollcraft-upright` (4), `update-reminder` (2).
  - `shoot.mjs` resmi `/experience/`:
    * `1440×900` (32 frame): **no dead scroll**, **0 cue never-peak**, kontras minimum **5.74:1**, **0 console error / failed request**.
    * `390×844` (32 frame): **no dead scroll**, **0 cue never-peak**, kontras minimum **11.98:1**, **0 console error / failed request**.
  - Inspeksi visual manual: screenshot dwell Act 4 (`1440×900`, `390×844`), handoff rel Act 3 (`p=0.17` di `390×844`), SPA Charts leader (`1440×900`), HUD dwell `#ascent` (`1440×900`, `390×844`, `320×568`), dan Basecamp dengan trace (`1440×900`, `390×844`, `320×568`).

## 6. Yang tidak dapat dibuktikan headless

- Decoder iOS / Low Power Mode / sentuhan iPhone fisik (halaman memakai 32 WebP canvas, bukan video h264; tetap disarankan satu kali cek di perangkat nyata).
- Mode `DEMO_SOURCE=youtube` dari IP datacenter (mode bawaan produksi `bundled` deterministik dan sudah diuji byte 206/416/HEAD).
- Status `READY`/`PROMOTED` Vercel dan cek produksi live dicatat setelah push ke `main`.
## 7. Deployment Vercel, Pages & verifikasi produksi live (2026-12-10)

- **`rikimusicfy`**: `dpl_FTX4PEJArySpZ6MCaaynh5TcH7zA` (`d045a2c`) **READY + PROMOTED**
  ke `https://rikimusicfy.vercel.app` (`aliasError: null`); mirror `rikimusicfy-or9y`
  `dpl_695W9WcURtsc3eUvbtiNbGTfoUKg` (`d045a2c`) juga **READY + PROMOTED**.
- **`web` (`mywebriki`)**: `dpl_3m4FVzUjfqAKbs3RxqrfYHTWawhp` (`ef2d6e5`) **READY + PROMOTED**
  ke `https://protofolioriki.my.id` (`aliasError: null`), memuat bundle `v=bf0b426deb`
  dan `/experience/` `?v=20261210d`.
- **`web-preview` (GitHub Pages)**: disinkronkan ke `web` `ef2d6e5` + v3.15.35 (`ee5e2c91`).
- **Hasil uji browser live produksi (Python Playwright + Chrome, UA non-headless):**
  - `https://protofolioriki.my.id/`: mini-player **streaming lintas-origin nyata** dari
    `https://rikimusicfy.vercel.app/api/demo` (`source: "stream"`, `duration = 75.79s`,
    tanpa autoplay); klik putar menggerakkan spektrum Web Audio CORS-clean pada mini-player
    & gema equalizer kartu MusicfyRik; **5/5 lencana LIVE** tampil; dwell `#ascent` di
    1.390 mdpl menampilkan `+670 mdpl dari Bulu Lolo · 1.390 mdpl`; Basecamp menampilkan
    3 chip `.cs-trace` (`Puncak Telaga Angin · 2.023 mdpl`, `Bot WhatsApp`, `.ai <prompt>`)
    dan CTA `wa.me` memuat `bot WhatsApp (Christy MD)` + `2.023 mdpl`; **0 console error / failed request**.
  - `https://protofolioriki.my.id/experience/` & `https://rikimusicfy.vercel.app/experience/`
    (`1440×900`, `390×844`, `320×568`): kartu B2 mendarat di `52vw` (`748.8px`, `203.0px`,
    `166.7px`) utuh di dalam layar; liner note dwell Act 4 desktop sejajar baseline stamp
    (`778.1px`, **45.6px di atas transport**), di HP berjarak **5.4px dari stamp** dan
    **10.4–101.7px di atas transport**; Act 5 merangkum jejak perjalanan; **0 page error**.
  - `https://rikimusicfy.vercel.app/`: `window.MUSIFYRIK_VERSION === '3.15.35'`; Charts
    leader depth terverifikasi dengan fixture lokal (upstream Kworb eksternal tidak
    diandalkan dari IP datacenter).

## 8. Hotfix v3.15.36 — race `audio.play()` ↔ `pause()` Suara ruang dengar (2026-12-10)

- **Repro pengguna (delay 3s `room-demo.mp3` → klik Suara → scroll pause → diam di Act 4):**
  `.catch()` `el.play()` lama menganggap `AbortError` dari `pause()` sebagai kegagalan fatal
  dan mematikan `soundArmed` (`true → false`), tombol Suara ikut OFF, dan liner note berubah
  menjadi `"seret piringan untuk menggosok"`.
- **Perbaikan (`room-living.js` + `experience.js`, disalin byte-identik ke `web/experience/`, `?v=20261210e`):**
  generation `playToken` mengabaikan promise play lama; `isInterruptedPlay()` mempertahankan
  `soundArmed` pada `AbortError` tanpa `audio.error`; `syncSoundUi()` menyatukan atribut ARIA
  tombol; `audioPlaying()` mensyaratkan `readyState >= 2`; `resetPeakDwell()` memastikan
  micro-scroll dalam frame 32-langkah yang sama tetap memicu dwell baru setelah 900 ms.
- **Verifikasi lokal:** `experience-audio-race.spec.js` **8/8**, `experience-room` **3/3**,
  `experience-living` **11/11**, `experience-seams` **6/6**, `scrollcraft-living-v1535` **10/10**,
  `scrollcraft-upright` **4/4** (v3.15.36); `web` `check:seo` **63/63**, `test:experience` **24/24**,
  `test:sky` **20/20** (+3 regresi race). Laporan: `rikimusicfy/docs/verification/SCROLLCRAFT-2026-12-10-v31536.md`.

- **`rikimusicfy` v3.15.36**: `dpl_7QKkKSiBXwhDUprt1jrvJG57Lmus` (`09cc5a7`) **READY + PROMOTED**
  ke `https://rikimusicfy.vercel.app` (`window.MUSIFYRIK_VERSION === '3.15.36'`).
- **`web` (`mywebriki`)**: `dpl_6SiMBSDSHtavGkxFyxEQ9qgWtybW` (`0dea9e8`) **READY + PROMOTED**
  ke `https://protofolioriki.my.id`, `/experience/` memuat `?v=20261210e`.
- **Uji browser live produksi (Python/Node Playwright + Chrome, UA non-headless):**
  - **Repro persis pengguna (delay 3.000 ms `room-demo.mp3` → klik Suara → langsung
    `mouse.wheel` pause → tunggu 3,4 s → diam di Act 4)** pada
    `https://protofolioriki.my.id/experience/` dan `https://rikimusicfy.vercel.app/experience/`
    (`1440×900` & `390×844`): `soundArmed` tetap **`true`**, `aria-pressed` **`"true"`**,
    `aria-label` `"Matikan musik ruang dengar"`, dan liner note **`"01:51 / 03:48 · tekan ▶ untuk memutar lagi"`**
    (sebelumnya `false` / `"false"` / `"seret piringan untuk menggosok"`).
  - **Resume ▶ → audio tertunda benar-benar berbunyi** (`audioPlaying === true` setelah
    `readyState >= 2`) → scroll pause kedua tetap mempertahankan arm, **0 page error**.
  - **Stress test live tanpa delay: 12/12 siklus cepat** Suara ON → scroll pause → dwell
    mempertahankan `soundArmed === true` dan liner note `"tekan ▶ untuk memutar lagi"`.
