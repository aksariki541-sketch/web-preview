# BUILD-REPORT.md — Living Refresh 2026-12-11 · `web` & `rikimusicfy` v3.15.38

> **Self-authored under explicit creative delegation** (lihat `BRIEF.md`).
> Iterasi polesan ketiga pada dua situs Scrollcraft yang sudah ada. Engine upstream
> `scrollcraft.js` (`md5 712aa96e…`) dan `scrollcraft.css` (`md5 d8f7ce99…`)
> **byte-identik** di `web/`, `web/experience/`, dan `rikimusicfy/public/experience/`.

## 1. Grammar & fingerprint

Kedua situs mempertahankan grammar yang sudah disetujui (`FINGERPRINTS.md`):
- **`web` · Chaptered editorial** (7 babak alur → puncak pin `#ascent` span 2.8 → Basecamp `#contact`).
- **`/experience/` · Rhythmic cutlist** (5 babak: pin → flow → pan → scrub → pin, disatukan transport halaman-sebagai-lagu 03:48).

Iterasi ini **tidak menambah babak, pin, atau tinggi halaman baru**; ia memperdalam *embodiment* (`feel.md §4`) dan *agency* (`approved-collection.md §5–6`) pada elemen yang sudah ada, sekaligus membereskan sinyal JS yang sebelumnya menganggur dan animasi idle yang tidak membaca input nyata.

## 2. Yang berubah & alasannya

### A. Ruang dengar `/experience/` (`rikimusicfy/public/experience/` → mirror `web/experience/`)
1. **Tenang saat hening, berputar saat mengalun (sound-driven physical world):**
   - Menghapus loop CSS tak berujung `exp-chip-eq` (`.hero__chip-eq`, `.flow-figure__eq`) dan `exp-wave-pulse` (`.track.is-stage-center .track__wave`) yang sebelumnya berdenyut terus walau Suara mati.
   - `room-living.js` kini mengakumulasi `--room-spin` dari `dt` nyata (**33⅓ rpm = 200°/detik**, sedikit bernapas mengikuti bass) **hanya saat `audioPlaying()`**, di dalam loop `spectrumTick` yang sudah ada (tanpa rAF tambahan). Saat scroll-pause, tab hidden, mute, atau reduced-motion, piringan berhenti tepat di sudutnya (`degHeld: true`) dan melanjutkan tanpa lompat.
   - `.hero__disc`, `.hero__chip-disc`, `.flow-figure__groove`, dan `.close__vinyl-label` memakai properti individual `rotate` (`calc(... + var(--room-spin, 0deg))`) sehingga tidak pernah menimpa `transform` cue engine.
2. **Menghidupkan sinyal FFT yang sebelumnya menganggur:**
   - `--room-eq-a/b/c` (kanal rendah/tengah/tinggi dari bin `AnalyserNode` nyata) menggerakkan bar EQ di chip Act 1, figur Act 2, dan kartu tengah Act 3 (`scaleY` + transisi 120ms hanya saat `room-audio-on`).
   - `--room-high` (treble, sebelumnya 0 pemakaian di CSS) kini menyalakan kilau halus pada `.hero__beam` dan `.peak__led` saat jarum turun.
3. **Umpan balik taktil gosokan piringan Act 4:**
   - `room-living.js` mengukur laju gosokan instan (`scratchVel` → `scratchRpm` bertanda −45…+66 rpm, `scratchBend` −1…+1) dan memancarkan `roomscratch:state`.
   - `experience.js` tetap satu-satunya penulis `#peakRpm`: menampilkan `"GOSOK +42"` / `"GOSOK −18"` saat digosok, memutir `.peak__halo` via `--scratch-bend`, lalu kembali `"33⅓ rpm"` saat dilepas.
   - Pengaman `320×568` / `360×640`: `.peak__stamp` `white-space:nowrap`, `max-width`, dan rapat di `<380px` (terukur `right = 278px` dari `320px`, `scrollWidth = 320px`).
4. **Sinkronisasi mirror:** `experience.js` & `room-living.js` byte-identik di `web/experience/`; `theme.css` mirror mempertahankan satu baris khusus `.foot__portfolio`; `?v=20261211a`.

### B. Portfolio `web` (`protofolioriki.my.id`)
1. **Buku Besar Perjalanan interaktif (`#timeline`):**
   - Sebelumnya kartu sticky `.tl-companion` mengulang kalimat yang persis sama dengan butir di sebelah kiri, tidak bisa dipilih, dan hilang sama sekali di `< 900px`.
   - `teks.js`: setiap tonggak punya `artifact` nyata (label, catatan dari deskripsi proyek asli, chip stack, CTA, tautan, dan filter proyek opsional) — nol fakta rekaan, nol sebutan sekolah di luar `#projects`.
   - `script.js` + prerender: setiap `.tl-item` memuat `<button class="tl-item-btn" aria-pressed aria-controls>` berisi tanggal/judul/detail (HTML valid phrasing content, `.tl-detail` menggantikan `<p>` di dalam `<button>`), panel sebaris `.tl-inline-artifact` untuk HP, dan kartu pendamping berisi artefak + chip stack + tautan CTA.
   - `scrollcraft-living.js` (`setupTimelineExplorer` + `renderCompanion`):
     - Klik/sentuh/Enter/Spasi memilih tonggak; hover (pointer halus) & fokus mempratinjau tanpa mengunci; `ArrowUp/ArrowDown/Home/End` berpindah tonggak.
     - Tombol `"Ikuti gulir ↺"` atau menggulir `>80px (setelah masa tenggang 350ms)` melepas kunci manual secara otomatis.
     - CTA ber-`data-tl-filter` (mis. Jun 2026 → `bot`) mengaktifkan filter proyek yang sesuai saat menuju `#projects`.
     - Di HP (`<900px`), mengetuk tonggak membuka panel artefak sebaris (`grid-template-rows: 0fr → 1fr`) tanpa mengubah tinggi daftar saat gulir pasif.
2. **Menghidupkan sinyal `--ra-proj-p` & kedalaman hero layar sentuh:**
   - `--ra-proj-p` (sebelumnya 0 pemakaian di CSS) kini menggerakkan `translate` dermaga `.music-demo` secara halus saat seksi Proyek melintasi zona baca.
   - Di perangkat sentuh (`hover: none` / `pointer: coarse`, non-reduced), keluarnya hero memisahkan tiga bidang: tipografi hantu (`translateY` negatif terbesar, terjauh), kontur topografi (tengah), dan kartu lanyard (`translateY` positif + `rotate` −2°, subjek terdekat). Sintaks media query dipisah dengan benar per cabang agar reduced-motion selalu menang.

### C. Aplikasi utama MusifyRik (`rikimusicfy/public/`)
1. **Tepi layar bersih saat diam (`.scroll-sound-field`):**
   - `styles/scrollcraft-motion.css` (sumber `build:release`): opasitas dasar `0` (sebelumnya `0.2` permanen = 5 titik hijau di tepi kanan, dan `0.24` di reduced-motion).
   - `motion.js` menambah kelas `mr-energy-active` saat `energy > 0.035`; sound-field hanya tampil saat energi gulir nyata atau `body.mr-is-playing` / `body.mr-screen-playing`.
   - `decayEnergy()` diubah dari peluruhan per-frame (`* 0.9`) menjadi **berbasis waktu** (`Math.pow(.88, dt / 16.67)`) agar laju settle konsisten (~450ms) di layar 30Hz/60Hz/120Hz.
2. **Paritas keyboard rel Playlist & Artis (`#home-scroll`, `#home-artists`):**
   - `motion.js` (`enhanceRailKeyboard`) meningkatkan kartu ber-aksi menjadi `role="button"` + `tabindex="0"` tanpa mengubah struktur `<div>` yang dipakai selektor & tes lama.
   - `Enter`/`Spasi` mengaktifkan kartu; `ArrowLeft`/`ArrowRight`/`Home`/`End` memindahkan fokus sekaligus menggulir kartu tujuan ke viewport.
   - `:focus-visible` menyalakan outline aksen, border kartu, cahaya sorot `.sc-light-layer`, dan skala sampul (setara hover pointer).

## 3. Fallback & aksesibilitas

- **Tanpa JS:** `index.html` hasil prerender memuat kelima tonggak lengkap, nama artefak awal (`GitHub · @aksariki541-sketch`), chip stack, dan tautan GitHub asli.
- **Reduced motion / Super Ringan (lite):** rotasi `--room-spin`, separasi hero sentuh, transisi buku besar, dan denyut non-input dimatikan; pemilihan tonggak, tautan artefak, filter proyek, dan navigasi keyboard rel tetap berfungsi penuh.
- **Audio:** tetap 100% opt-in (klik Suara), tanpa autoplay; kontrak race `AbortError` v3.15.36 (`playToken`, `isInterruptedPlay`, `syncSoundUi`) tidak disentuh dan seluruh 8 tes race lulus.

## 4. Hasil verifikasi

Lihat tabel lengkap di `rikimusicfy/docs/verification/SCROLLCRAFT-2026-12-11-v31538.md` dan bukti visual di `scrollcraft/builds/living-refresh-2026-12-11/proof/` serta `test-results/journey-v37/`.
