# BRIEF.md — Living Refresh 2026-12-11 · `web` & `rikimusicfy` v3.15.38

> **Self-authored under explicit creative delegation.**
> Permintaan pengguna (verbatim): *"cari repo web dan rikimusicfy https://github.com/nateherkai/scroll-craft.git — pakai kan repo github di atas supaya web di atas makin hidup … cek hasil nya di [Vercel]"*.
> Ini adalah iterasi polesan ketiga pada dua situs yang sudah memakai engine `nateherkai/scroll-craft` (setelah `living-refresh-2026-12-10` v3.15.35 dan hotfix audio race v3.15.36). Engine (`scrollcraft.js` / `scrollcraft.css`, md5 `712aa96e…` / `d8f7ce99…`) tetap **byte-identik** upstream. Tidak ada wawancara tambahan yang dipaksakan; tidak ada statistik, testimoni, tanggal rilis, atau kutipan pengguna yang direka.

## Bukti dari kode & browser headless (sebelum menyentuh apa pun)

Seluruh tes baseline lulus sebelum perubahan (`web`: SEO 63/63, motion 193/193, sky 20/20, experience 24/24, living 21/21; `rikimusicfy`: lint 204 berkas, API 124/124). Audit kode + tangkapan layar `1440×900` & `390×844` menemukan empat celah nyata yang membuat kedua situs belum sepenuhnya "hidup":

1. **Ruang dengar `/experience/` beranimasi seperti GIF saat hening, tapi piringan diam saat musik benar-benar berbunyi.**
   - `.hero__chip-eq i` (`theme.css:619`) dan `.flow-figure__eq i` (`theme.css:658`) menjalankan `animation: exp-chip-eq … infinite alternate` terus-menerus walau Suara mati. `.track.is-stage-center .track__wave i` (`theme.css:242`) juga berdenyut tanpa henti.
   - Sebaliknya, saat pengunjung menekan **Suara** dan `room-demo.mp3` benar-benar berbunyi, `.hero__disc`, `.hero__chip-disc`, `.flow-figure__groove`, dan `.close__vinyl-label` **tidak berputar** (`--exp-play-rot` hanya diperbarui saat *play-walk* transport, bukan saat audio ruang mengalun).
   - `--room-high` (energi treble dari `AnalyserNode` FFT nyata di `room-living.js:308`) dihitung tiap frame tetapi **0 pemakaian** di `theme.css`.
   - Menggosok piringan Act 4 (`is-scratching`) mengubah posisi halaman tetapi tidak memberi umpan balik taktil pada pembacaan RPM (`#peakRpm` tetap `"33⅓ rpm"`).
2. **Timeline "Perjalanan Belajar" (`web/#timeline`) redundan di desktop dan pasif di HP.**
   - Kartu sticky `.tl-companion` di kanan mengulang **kalimat yang persis sama** dengan butir `.tl-item` yang sedang disorot di sebelah kiri (`script.js:354–382`, `scrollcraft-living.js:2133`).
   - Pengunjung tidak bisa memilih tonggak mana pun (klik, sentuh, atau keyboard tidak melakukan apa-apa), dan di layar `< 900px` `.tl-companion` disembunyikan (`scrollcraft-page.css:1336`) sehingga HP hanya melihat daftar teks statis.
3. **Aplikasi utama MusifyRik (`rikimusicfy/public/`):**
   - `.scroll-sound-field` (`styles/scrollcraft-motion.css`) memakai `opacity: calc(.2 + var(--mr-energy) * .48)` sehingga **5 titik hijau kecil selalu tampil di tepi kanan layar** walau `--mr-energy: 0.000` (terverifikasi via `getComputedStyle`), dan tetap `.24` pada `prefers-reduced-motion`.
   - Kartu Playlist (`#home-scroll`) dan Artis (`#home-artists`) dirender sebagai `<div onclick="…">` (`home.js:711,718,726`) tanpa `tabindex`/peran tombol: tidak bisa dijangkau Tab, tidak punya `:focus-visible`, dan tidak punya navigasi panah keyboard (`approved-collection.md §6`).
4. **Sinyal gulir menganggur di `web`:**
   - `--ra-proj-p` dihitung di `paintDepth()` (`scrollcraft-living.js:2312`) tetapi **0 pemakaian** di `scrollcraft-page.css`.
   - Di perangkat sentuh (`hover: none`), `--ra-hero-mx/my` bernilai 0 sehingga bidang hero hanya membesar tipis; belum ada separasi kedalaman antar-bidang (kontur jauh vs tipografi hantu vs kartu lanyard) saat hero meninggalkan layar HP.

## Delapan topik (terdelegasi, iterasi polesan)

1. **Vibe:** Portfolio editorial monokrom-membumi dengan benang ketinggian 0 → 2.023 mdpl; ruang dengar analog hangat yang jujur pada keadaan suara (tenang saat hening, berputar saat mengalun); pemutar MusifyRik yang tenang saat diam dan responsif pada sentuhan/keyboard.
2. **Urutan perjalanan:** Tidak menambah babak pengisi.
   - Portfolio: Hero → About → Proyek → Christy MD → Minat & Pendakian → Timeline (kini bisa dijelajahi) → Puncak `#ascent` → Basecamp `#contact`.
   - Ruang dengar: Intro → Sisi A → Daftar Lagu → Jarum Turun → Pustaka.
   - MusifyRik: Beranda (Bento → Pilihan harian → Playlist → Artis) & layar lain tetap sama.
3. **Kurva energi:** Tenang dan terbaca saat diam → hidup ketika disentuh/dipilih/dinyalakan → puncak sinematik → resolusi hangat.
4. **Kurva rasa (satu kata per babak):**
   - Portfolio: *dikenali → akrab → yakin → penasaran → lega → terlibat (memilih jejak) → kagum (PUNCAK `#ascent`) → diingat (Basecamp)*.
   - `/experience/`: *dikenali → dipahami → penasaran → deg-degan & taktil (PUNCAK Jarum Turun) → siap*.
   - MusifyRik: *disambut → mengalir → memilih mood → menjelajah rel*.
5. **Signature move:** Dipertahankan (bukan diganti): scrubber pendakian 2.023 mdpl di `web` dan transport halaman-sebagai-lagu 03:48 di `/experience/`. Pendalaman embodiment kali ini (`feel.md §4`, tetap maksimal 1–2 teknik per permukaan):
   - **Portfolio:** *Agency tied to the offer* (`approved-collection.md §5`) — **Buku Besar Perjalanan interaktif**: pengunjung dapat memilih tonggak (klik/sentuh/hover halus/panah keyboard); kartu Catatan Perjalanan menampilkan **artefak nyata + tautan langsung** (bukan mengulang kalimat) dari `TEKS`, dan di HP terbuka sebagai panel sebaris di dalam butir tonggak. Pilihan manual dilepas otomatis begitu pengunjung menggulir lagi (>80px (setelah masa tenggang 350ms)), plus pemisahan bidang hero saat digulir di layar sentuh.
   - **Ruang dengar `/experience/`:** *Sound-driven physical world* — piringan benar-benar berputar 33⅓ rpm **hanya saat audio ruang terdengar** (`--room-spin`), bar EQ di seluruh ruang menari mengikuti FFT bass/mid/treble nyata (dan diam/beriak mengikuti gulir saat hening), LED jarum & berkas lampu menangkap treble (`--room-high`), serta pembacaan RPM Act 4 merespons arah/kecepatan gosokan piringan.
   - **MusifyRik utama:** *Calm at rest, alive on intent* — tepi layar bersih saat diam (sound-field hanya muncul saat energi gulir/putar nyata), rel Playlist & Artis menjadi `<button>` semantik penuh dengan fokus bercahaya dan navigasi `←`/`→`.
6. **Jarak dari premium-minimal:** Editorial / tactile secukupnya; tanpa gradien teks, tanpa counter `01 / 06`, tanpa em dash pada salinan baru, tanpa autoplay audio, tanpa loop animasi idle yang tidak membaca input nyata.
7. **Dunia:** Babak-babak berbeda (*chaptered editorial* & *rhythmic cutlist*), bukan worldflight.
8. **Aset:** 100% aset lokal & data `TEKS` yang sudah ada di repo. Nol aset berbayar/generasi baru; `KIE_AI_API_KEY` tidak diperlukan.

## Puncak & keheningan yang disengaja

- **Portfolio:** Puncak tetap `#ascent` (span 2.8, satu-satunya pin panjang). Keheningan emosional tetap pada jeda reflektif `#timeline` (kini bisa dijelajahi tanpa menambah tinggi scroll) sebelum pendakian.
- **Ruang dengar:** Puncak tetap Act 4 `Jarum Turun` (span 2.8, 32 frame WebP). Keadaan hening (Suara OFF) kini benar-benar tenang secara visual — kontras yang membuat menyalakan Suara terasa seperti menghidupkan ruangan.

## Fallback & aksesibilitas

- **Tanpa JS:** `index.html` portfolio sudah di-prerender berisi seluruh teks tonggak, chip stack, dan tautan artefak tonggak pertama; `.tl-item-btn` tetap menampilkan teks lengkap sebagai teks biasa bila JS mati (tombol hanya meningkatkan, tidak menyembunyikan).
- **`prefers-reduced-motion` / Super Ringan (lite):** rotasi piringan audio, separasi bidang hero sentuh, transisi buku besar, dan denyut EQ non-scroll dimatikan; rotasi/FFT diganti nilai statis yang jujur, sedangkan pemilihan tonggak timeline, tautan artefak, fokus keyboard rel MusifyRik, dan label RPM gosok tetap berfungsi sebagai fitur semantik.
- **Anti-ban SEO:** nama sekolah tidak pernah ditulis di luar `#projects` (dijaga `tools/audit.mjs`); versi `?v=` portfolio diperbarui otomatis oleh `tools/prerender.mjs`, dan `?v=20261211a` pada mirror `web/experience/`.
