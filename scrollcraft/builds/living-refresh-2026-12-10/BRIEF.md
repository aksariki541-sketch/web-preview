# BRIEF.md — Living Refresh 2026-12-10 · Portfolio `web` & ruang dengar `rikimusicfy`

> **Self-authored under explicit creative delegation.**
> Permintaan pengguna (verbatim): *"cari repo web dan rikimusicfy https://github.com/nateherkai/scroll-craft.git — pakai kan repo github di atas supaya web di atas makin hidup … cek hasil nya di [Vercel]"*.
> Ini adalah iterasi polesan (*living refresh*) pada dua situs yang sudah memakai engine `nateherkai/scroll-craft`, bukan halaman baru. Engine (`scrollcraft.js` / `scrollcraft.css`) tetap **byte-identik** upstream. Tidak ada wawancara tambahan yang dipaksakan; tidak ada statistik, testimoni, atau kutipan pengguna yang direka.

## Bukti dari situs live & kode (sebelum menyentuh apa pun)

1. **`web` (`https://protofolioriki.my.id/`, HTTP 200):**
   - Kartu proyek #04 MusicfyRik masih mengarah ke `https://musicfyrik.web.id` yang membalas **HTTP 402 `DEPLOYMENT_DISABLED`**. Host hidupnya adalah `https://rikimusicfy.vercel.app` (HTTP 200).
   - Komentar di `scrollcraft-living.js` menulis: *"Setelah deployment tersebut diperbarui ke >= 3.15.30, isi kembali: […/api/demo]"*. Pagi ini `rikimusicfy` sudah merilis v3.15.34 (`/api/demo` Express 5 + bundled m4a): diverifikasi `GET /api/demo` dengan `Origin: https://protofolioriki.my.id` membalas **HTTP 206**, `Accept-Ranges: bytes`, `Access-Control-Allow-Origin: https://protofolioriki.my.id`, `X-Demo-Source: bundled`. Namun `MUSIC_DEMO.streams` di `web` masih `[]`.
   - Kartu #03 (`smpnegeri4sigi.my.id`) dan #05 (`protofolioriki.my.id`) masih `live: false` ("ubah ke true begitu Vercel aktif lagi"), padahal keduanya kini **HTTP 200**.
   - JSON-LD `ItemList` di `<head>` masih memuat URL mati `musicfyrik.web.id`.
   - `web/experience/` tertinggal dari `rikimusicfy/public/experience/` v3.15.34:
     * `.hero__chip` masih memadukan `data-sc-cue="0.47 0.94 0.18 0.12"` + `data-sc-parallax="0.12"` (konflik `style.transform`, padam sebelum unpin).
     * `.peak__copy` masih `0 1 0.10 0.04` (memudar pada `p=0.96..1` sehingga menyisakan piringan gelap kosong saat unpin).
     * Keempat tautan "Buka pemutar" masih ke `https://musicfyrik.web.id/`.
2. **Pengukuran manual Act 3 (`pan`) `/experience/` pada `rikimusicfy` (sesuai `devices.md §3` "Measure the overflow, do not assume it"):**
   - `data-sc-pan="0.14"` menambah *overshoot* 14% dari overflow. Di HP `390×844`, overflow `1.344px` → overshoot `+188px`, sehingga pada `p=1` kartu terakhir **B2** terdorong ke `center = 7px` (`left = -149px`, 75% keluar layar kiri) sebelum pin berakhir.
   - Pada `p=0.3, 0.5, 0.7` di `390×844`, panel pembuka sudah larut (`opacity: 0` sejak `p=0.17`) sementara kartu di tengah teriris tepi kiri (`left < 0`) dan kartu berikutnya masih di luar tepi kanan — persis jebakan `RE EVALUATE` di `devices.md §3` karena judul kartu berupa kalimat panjang 5–6 kata.
3. **Pilihan pengunjung belum terbawa ke penutup (`approved-collection.md §5` & `feel.md §4`):**
   - Filter proyek, command Christy MD yang dicoba, audio MusicfyRik yang diputar, dan ketinggian yang dicapai di `#ascent` semuanya direset begitu tiba di Basecamp (`#contact`); CTA WhatsApp selalu memakai pesan generik yang sama.
   - Di `/experience/`, tombol cue `I A L J P` hanya menandai babak aktif, tanpa jejak babak yang sudah dilewati, dan tidak ada detail *dwell* saat pengunjung berhenti sejenak.

## Delapan topik (terdelegasi, iterasi polesan)

1. **Vibe:** Portfolio editorial monokrom-membumi dengan benang ketinggian 0 → 2.023 mdpl; ruang dengar hangat, analog, gelap, akrab (piringan hitam, lampu, emas `#d6b98c`).
2. **Urutan perjalanan:** Tetap seperti situs aslinya — tidak menambah babak pengisi. Portfolio: Hero → About → Proyek (live + streaming demo) → Christy MD → Minat & Pendakian → Timeline → Puncak `#ascent` → Basecamp `#contact`. Ruang dengar: Intro → Sisi A → Daftar Lagu (rel) → Jarum Turun → Pustaka.
3. **Kurva energi:** Ringan → substantif → interaktif → reflektif → puncak sinematik → resolusi hangat yang mengingat perjalanan pengunjung.
4. **Kurva rasa (satu kata per babak, sebelum mengode):**
   - Portfolio: *dikenali → akrab → yakin → penasaran → lega → reflektif → kagum (PUNCAK) → diingat (Basecamp)*.
   - `/experience/`: *dikenali → dipahami → penasaran → deg-degan (PUNCAK) → siap*.
5. **Signature move:** Dipertahankan (bukan diganti): scrubber pendakian 2.023 mdpl di `web`, dan transport halaman-sebagai-lagu 03:48 di `rikimusicfy`. Polesan ini memperdalam *embodiment* (`feel.md §4`, maksimal 2 teknik per halaman):
   - **Portfolio:** (a) *A trace of where they have been* — jejak nyata pengunjung (puncak/altitude, filter karya, command Christy MD, audio demo) tampil di kartu Basecamp dan **terbawa ke pesan CTA WhatsApp**; (b) *Dwell-triggered detail* — catatan lapangan kecil muncul di HUD `#ascent` setelah pengunjung berhenti menggulir ~850 ms, dihitung murni dari selisih ketinggian `TEKS.hiking.peaks` asli.
   - **Ruang dengar `/experience/`:** (a) Rel Act 3 yang mendarat presisi di tengah (`52vw`) sampai kartu terakhir pada `p=1` tanpa *overshoot*, dengan judul kartu 2–3 kata agar tidak terbaca sebagai pecahan kata saat teriris tepi; (b) *Trace of where they have been* (titik emas pada cue babak yang sudah dilewati + ringkasan di Act 5) dan *Dwell-triggered detail* (liner note halus di Act 4 saat jarum diam di alur).
6. **Jarak dari premium-minimal:** Editorial / editorial-dense secukupnya; tanpa gradien teks, tanpa counter `01 / 06`, tanpa em dash pada salinan baru, tanpa autoplay audio.
7. **Dunia:** Babak-babak berbeda (*chaptered scenes* / *rhythmic cutlist*), bukan worldflight.
8. **Aset:** 100% aset lokal yang sudah ada di repo (foto, WebP frames, Inter/Manrope, m4a/mp3 lokal). Nol pembelian/generasi berbayar; `KIE_AI_API_KEY` tidak diperlukan.

## Puncak & keheningan yang disengaja

- **Portfolio:** Puncak tetap `#ascent` (span 2.8, satu-satunya pin panjang). Keheningan emosional berada pada jeda reflektif `#timeline` sebelum pendakian dan ruang lapang Basecamp sesudahnya.
- **Ruang dengar:** Puncak tetap Act 4 `Jarum Turun` (span 2.8, 32 frame WebP). Tidak ada *authored silence* berupa panggung kosong; semua copy aktif tahan sampai unpin (`to=1.04`) dan disapu bersih oleh babak berikutnya.

## Fallback & aksesibilitas

- Tanpa JS / engine gagal: seluruh konten tetap terbaca; `.cs-trace` tersembunyi rapi sampai ada interaksi nyata; CTA WhatsApp tetap memakai tautan asli.
- `prefers-reduced-motion` & mode Super Ringan (lite): engine tidak dipasang; tidak ada animasi dwell/motes; jejak pengunjung & CTA kontekstual tetap berfungsi sebagai fitur semantik (bukan gerak); rel Act 3 menjadi wilayah `overflow-x: auto` native dengan `scroll-snap` dan `scroll-padding-inline` yang sesuai.
- Semua perubahan DOM dari interaksi memakai `<button>`/`<a>`/`<li>` semantik, fokus keyboard utuh, dan `aria-live` seperlunya tanpa ceramah screen-reader.
