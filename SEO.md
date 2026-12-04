# Panduan SEO — protofolioriki.my.id

Dokumen ini menjelaskan apa yang sudah dipasang agar situs muncul di Google,
dan **satu langkah wajib yang hanya bisa Anda lakukan sendiri**: mendaftarkan
situs ke Google Search Console.

---

## 1. Masalah terbesar yang sudah diperbaiki

Sebelum perubahan, HTML yang dikirim server hanya **3,4 KB dan tidak berisi
teks apa pun**:

```html
<main class="wrap stack" id="home"></main>   <!-- kosong -->
```

Semua konten baru dibuat oleh `teks.js` + `script.js` di browser. Googlebot
memang bisa menjalankan JavaScript, tetapi:

- perayapan jadi lambat dan tidak selalu berhasil (render queue),
- Bing, DuckDuckGo, Yandex, dan sebagian besar bot media sosial **tidak**
  menjalankan JS → situs Anda terlihat sebagai halaman kosong,
- tidak ada `<h1>`, tidak ada tautan internal, tidak ada teks untuk dicocokkan
  dengan kata kunci.

**Solusi: prerender.** `tools/prerender.mjs` menjalankan situs di DOM virtual
lalu menulis hasil render-nya kembali ke `index.html`. Sekarang HTML berisi
**±605 kata, 1 `<h1>`, 7 `<h2>`, 27 tautan, 7 gambar ber-`alt`** — terbaca
tanpa JavaScript, dan tampilan di browser **tidak berubah sama sekali** (sudah
diverifikasi: DOM hasil render identik byte-per-byte).

### Cara memakainya

```bash
npm run seo:setup     # sekali saja: pasang jsdom di tools/
npm run build:seo     # jalankan SETELAH mengubah teks.js / script.js / style.css
npm run check:seo     # audit 40 poin, keluar dengan kode 1 kalau ada yang gagal
```

`build:seo` bersifat **idempoten** — dijalankan berkali-kali hasilnya sama.
Skrip ini juga otomatis:

- memperbarui `?v=<hash>` pada `teks.js`, `script.js`, `style.css`
  (wajib, karena `vercel.json` memberi header cache `immutable` 1 tahun),
- menyegarkan `<lastmod>` di `sitemap.xml` ke tanggal hari ini.

> **Penting:** setiap kali Anda mengubah isi `teks.js`, jalankan
> `npm run build:seo` sebelum commit. Kalau lupa, HTML statis akan basi
> (tidak merusak situs, tapi Google membaca versi lama).

---

## 2. Yang ditambahkan

| Berkas | Perubahan |
|---|---|
| `index.html` | Konten prerender penuh; `<title>` + meta description baru; `meta robots`; `meta author`; geo tag; **JSON-LD** (Person, WebSite, ProfilePage, ItemList); Twitter image alt; fallback `<noscript>` |
| `teks.js` | `meta.title` & `meta.description` disamakan; paragraf About, kartu fakta, dan footer diperkaya kata kunci + istilah *vibe coding* |
| `favicon.ico`, `assets/favicon.png`, `icon-192/512.png`, `apple-touch-icon.png` | **Semua ikon eksternal kini memakai foto Riki** (sebelumnya huruf "RA") — inilah yang tampil di tab browser, hasil pencarian Google, bookmark, dan home screen |
| `google99eb63dd21cce203.html` | **Berkas verifikasi Google Search Console** (isi tidak boleh diubah) |
| `robots.txt` | Izin eksplisit untuk Googlebot, Bingbot, DuckDuckBot + bot media sosial |
| `sitemap.xml` | `lastmod` baru + **image sitemap** (7 gambar → peluang muncul di Google Images) |
| `404.html` | Baru. Halaman error bermerek, `noindex` |
| `vercel.json` | `cleanUrls` dimatikan (agar berkas verifikasi `.html` menjawab 200, bukan 308); redirect `/index.html` → `/`; cache pendek untuk robots.txt/sitemap/manifest/ico; `trailingSlash: false` |
| `site.webmanifest` | Deskripsi, `id`, `categories`, `dir` |
| `package.json` | Skrip `build:seo`, `check:seo`, `seo:setup` |
| `tools/` | `prerender.mjs` (generator HTML statis) dan `audit.mjs` (pemeriksa 48 poin) |

### Judul & deskripsi baru

```
Title       : Riki Aksa — Portfolio Web Developer & Bot WhatsApp   (50 karakter)
Description : Riki adalah seorang vibe coder dengan beberapa proyek
              website & bot WhatsApp hasil vibe coding. Terbuka untuk
              kolaborasi dan proyek baru.                (139 karakter)
```

Judul dijaga di bawah 60 karakter dan deskripsi di bawah 160 karakter supaya
tidak dipotong Google di halaman hasil pencarian. Deskripsi yang sama dipakai
di `og:description`, `twitter:description`, `site.webmanifest`, dan
`Person.description` pada JSON-LD.

---

### Target pencarian nama: `riki`, `rikiaksa`, `rik`, `iki`, `riki anak smp 4 sigi`

> **Catatan riwayat.** Versi awal memakai bagian tanya-jawab "SEPUTAR RIKI
> AKSA" (8 pertanyaan). Atas permintaan, bagian itu **sudah dihapus dari
> situs**. Cakupan kata kunci dipindahkan ke paragraf *About Me* supaya tetap
> ada tanpa menambah blok baru di halaman.

Yang kini menanggung varian-varian tersebut:

**a. Paragraf "About Me"** memuat: panggilan (*Riki atau Iki*), istilah
*vibe coder* dan *vibe coding*, serta nama pengguna *rikiaksa* dan
*@aksariki541-sketch*.

**b. `Person.alternateName`** memuat semua varian:
`Riki`, `Riki Aksa`, `Iki`, `Rik`, `rikiaksa`, `aksariki541-sketch`.
Inilah yang dipakai Google untuk menyatukan varian nama menjadi satu entitas.

**c. Dua kartu fakta**: *Panggilan* → `Riki / Iki`, *Asal* → `Dolo, Kab. Sigi`.

**d. Footer** berbunyi "Pelajar SMP Negeri 4 Sigi · Dolo, Kabupaten Sigi,
Sulawesi Tengah".

Cakupan tiap frasa pada konten yang terlihat diperiksa otomatis oleh
`npm run check:seo` (bagian *Kata kunci target*).

> **Permintaan pemilik (terakhir):** seluruh sebutan sekolah dan lokasi —
> *pelajar/siswa SMP (Negeri) 4 Sigi, SMPN 4 Sigi, Dolo, Kabupaten Sigi,
> Sulawesi Tengah* — **dihapus** dari deskripsi, About, fakta, footer,
> hero, geo tag, JSON-LD Person, sitemap, dan kartu og-image.
> `check:seo` kini juga **memastikan** frasa-frasa itu tidak muncul kembali
> di luar kartu proyek (kartu proyek tetap menyebut nama sekolah karena itu
> nama produk yang sudah tayang; hapus lewat `teks.js > projects` bila
> diinginkan).

> **Ekspektasi yang jujur.** `riki`, `rik`, dan `iki` adalah kata pendek yang
> sangat umum — tidak mungkin memuncaki Google untuk kata itu sendirian, dan
> tidak ada teknik on-page yang sanggup. Yang realistis dicapai: situs ini
> muncul untuk **`riki aksa`**, **`rikiaksa`**, **`riki anak smp 4 sigi`**,
> **`riki smpn 4 sigi`**, dan kombinasi nama + sekolah/daerah lainnya.
> `alternateName` membantu Google memahami bahwa "Iki" dan "Rik" adalah orang
> yang sama, tetapi butuh waktu dan dukungan profil lain (GitHub, Instagram,
> TikTok) yang juga menyebut nama-nama itu.
>
> Satu hal yang paling cepat berdampak dan gratis: tulis **"Riki Aksa"**
> (bukan hanya "Riki") di bio GitHub, Instagram, dan TikTok Anda, lalu
> cantumkan `protofolioriki.my.id`. Profil-profil itu sudah punya otoritas di
> mata Google dan akan menarik situs ini ikut terindeks.

---

## 3. Verifikasi Google Search Console — berkasnya SUDAH terpasang ✅

Berkas verifikasi yang Anda kirim sudah ada di root repo dan sudah live:

```
https://protofolioriki.my.id/google99eb63dd21cce203.html
```

Isinya (`google-site-verification: google99eb63dd21cce203.html`) **tidak diubah
satu karakter pun** — itu syarat mutlak dari Google.

Sisa langkahnya hanya beberapa klik di akun Google Anda:

1. Buka <https://search.google.com/search-console>
2. **Tambahkan properti** → pilih jenis **Awalan URL** (URL prefix)
3. Isi: `https://protofolioriki.my.id/`
4. Pilih metode **Berkas HTML** (*HTML file*). Google akan menyebut nama
   berkas `google99eb63dd21cce203.html` — **tidak perlu unggah apa pun**,
   berkasnya sudah di tempat. Langsung klik **VERIFIKASI**.
5. Menu **Sitemap** → isi `sitemap.xml` → **KIRIM**
6. Menu **Inspeksi URL** → tempel `https://protofolioriki.my.id/` →
   klik **Minta Pengindeksan** (*Request Indexing*)
7. Ulangi langkah 6 untuk beberapa URL penting lain kalau mau.

> **Kalau Google menolak verifikasi**, berarti berkas itu diterbitkan untuk
> properti lain (kemungkinan `smpnegeri4sigi.my.id`) dan tidak berlaku di
> sini. Solusinya: di Search Console pilih metode **Berkas HTML**, unduh
> berkas yang Google berikan untuk `protofolioriki.my.id`, taruh di root repo
> (sejajar `index.html`), lalu `npm run build:seo` dan push.
>
> Alternatif: metode **Tag HTML**. Tempel
> `<meta name="google-site-verification" content="...">` ke `index.html` pada
> komentar `VERIFIKASI GOOGLE SEARCH CONSOLE` yang sudah disiapkan, lalu
> jalankan `npm run build:seo` dan push.

### Catatan teknis: `cleanUrls` sengaja dimatikan

`vercel.json` sebelumnya memakai `"cleanUrls": true`. Efeknya, setiap URL
berakhiran `.html` di-redirect **308** (misalnya `/404.html` → `/404`).
Google meminta berkas verifikasi bisa diakses pada **URL persis** tanpa
redirect, jadi:

- `cleanUrls` dimatikan → `/google99eb63dd21cce203.html` kini menjawab `200`,
- diganti satu redirect eksplisit `/index.html` → `/` supaya konten duplikat
  tetap rapi,
- `<link rel="canonical">` di `index.html` tetap menunjuk `https://protofolioriki.my.id/`.

Tidak ada tautan internal yang berubah, karena navigasi situs ini memakai
anchor (`#about`, `#projects`, dst.), bukan URL `.html`.

### Bing (opsional, tapi gratis dan cepat)

<https://www.bing.com/webmasters> → **Import dari Google Search Console**
(otomatis setelah langkah di atas selesai) → kirim sitemap yang sama.
Bing juga memasok hasil pencarian untuk ChatGPT search, DuckDuckGo, dan Yahoo.

---

## 4. Berapa lama sampai muncul di Google?

| Tahap | Perkiraan |
|---|---|
| Terverifikasi di Search Console | langsung |
| Google merayapi ulang | 1–7 hari setelah "Minta Pengindeksan" |
| Muncul untuk pencarian `"Riki Aksa"` / nama situs | biasanya 3–14 hari |
| Muncul untuk kata kunci umum (`web developer sigi`, dll.) | berminggu–berbulan, butuh backlink & konten |

Cek manual: buka Google lalu cari `site:protofolioriki.my.id`.
Kalau ada hasilnya, situs Anda sudah terindeks.

Cara mempercepat: bagikan tautannya di profil GitHub, Instagram, TikTok, dan
saluran WhatsApp Anda. Tautan dari profil yang sudah punya otoritas membantu
Google menemukan situs lebih cepat.

---

## 5. Sisa peluang perbaikan (opsional)

Diurutkan dari yang paling berdampak.

1. **Splash screen menunda LCP.** Layar loading `#site-splash` menutupi konten
   selama ±1,5–2,2 detik. Karena konten sekarang sudah ada di HTML sebelum JS
   jalan, splash tidak lagi dibutuhkan untuk menyembunyikan proses render.
   Menghapus/mempersingkatnya akan menaikkan skor Core Web Vitals — dan itu
   sinyal peringkat Google. Kalau ingin dicoba: hapus blok splash di
   `index.html` + bagian awal `script.js`, lalu `npm run build:seo`.
   (Saya **tidak** mengubahnya karena itu keputusan desain Anda.)

2. **`<h1>` saat ini berbunyi "PORTFOLIO"**, tanpa nama Anda. Idealnya H1
   memuat "Riki Aksa". Mengubahnya aman secara SEO tapi **mengubah tampilan**
   (`.hero h1` memakai gradien `background-clip: text`), jadi saya biarkan.
   Kalau mau, ubah `hero.title` di `teks.js` menjadi misalnya
   `"RIKI AKSA"` dan pindahkan kata "PORTFOLIO" ke `hero.mark`.

3. **Tambah halaman terpisah.** Situs satu halaman hanya punya 1 URL untuk
   diindeks. Halaman seperti `/christy-md` (dokumentasi bot) atau
   `/proyek` akan memberi Google jauh lebih banyak permukaan untuk peringkat.
   Ini perubahan arsitektur — bilang saja kalau mau saya kerjakan.

4. **Backlink.** Tulis satu artikel di blog/LinkedIn/Medium tentang Christy MD
   dan tautkan ke situs ini. Untuk kata kunci kompetitif, ini faktor terbesar.

5. **Google Business Profile** — tidak relevan untuk portfolio pribadi, tapi
   wajib untuk situs `smpnegeri4sigi.my.id`.

---

## 6. Pemeriksaan cepat setelah deploy

```bash
curl -s https://protofolioriki.my.id/robots.txt
curl -s https://protofolioriki.my.id/sitemap.xml | head -20
curl -s https://protofolioriki.my.id/ | grep -o "<title>[^<]*</title>"
curl -s https://protofolioriki.my.id/ | grep -c "Riki Aksa"   # harus > 10
curl -s https://protofolioriki.my.id/ | grep -c "vibe cod"     # deskripsi baru (harus >= 2)

# Berkas verifikasi Google HARUS menjawab 200, bukan 308/404
curl -s -o /dev/null -w "%{http_code}\n" https://protofolioriki.my.id/google99eb63dd21cce203.html
curl -s https://protofolioriki.my.id/google99eb63dd21cce203.html
```

Alat online:

- Rich Result Test (JSON-LD) — <https://search.google.com/test/rich-results>
- PageSpeed Insights — <https://pagespeed.web.dev/>
- Uji Mobile Friendly — <https://search.google.com/test/mobile-friendly>
- Pratinjau Open Graph — <https://www.opengraph.xyz/>
