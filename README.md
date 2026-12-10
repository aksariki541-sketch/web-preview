# web-preview

Mirror pratinjau publik GitHub Pages untuk portfolio **Riki Aksa** dan ruang dengar
**MusicfyRik**, disinkronkan ke `web` `12a440d` + `rikimusicfy` **v3.15.34**
(10 Desember 2026).

> **Produksi utama kini aktif di Vercel** (blokir fair-use lama sudah pulih; domain
> lama `musicfyrik.web.id` digantikan `rikimusicfy.vercel.app` karena membalas
> `402 DEPLOYMENT_DISABLED`). Repo ini menjaga salinan pratinjau statis tetap
> segar sebagai cadangan/bukti publik.

- Portfolio produksi (Vercel `mywebriki`): https://protofolioriki.my.id/
- Mirror portfolio (GitHub Pages): https://aksariki541-sketch.github.io/web-preview/
- Ruang dengar `/experience/` produksi: https://protofolioriki.my.id/experience
- Ruang dengar mirror (GitHub Pages, `noindex` + canonical ke produksi):
  https://aksariki541-sketch.github.io/web-preview/experience/
- Aplikasi penuh MusifyRik v3.15.34 (Vercel Express `rikimusicfy`):
  https://rikimusicfy.vercel.app/

## Delta mirror terhadap `aksariki541-sketch/web`

1. `.nojekyll` agar GitHub Pages tidak melewati Jekyll terhadap berkas/aset.
2. `index.html` & `404.html`: ikon `/favicon.ico` & `/assets/favicon.png` dan
   tautan beranda `/` di `404.html` dibuat relatif untuk subpath `/web-preview/`.
3. `site.webmanifest`: `id`, `start_url`, & `scope` `./` bila sebelumnya `/`.
4. `experience/index.html`: `<base href="/web-preview/experience/">`, canonical
   tetap `https://protofolioriki.my.id/experience`, dan `robots` `noindex, follow`
   agar tidak menduplikasi indeks produksi.
5. Seluruh CTA pemutar di `/experience/` mengarah ke aplikasi hidup
   `https://rikimusicfy.vercel.app/`; mini-player memakai
   `https://rikimusicfy.vercel.app/api/demo` (CORS `/api/demo` mengizinkan
   `https://aksariki541-sketch.github.io` tanpa kredensial) dengan fallback MP3
   lokal otomatis bila jaringan/endpoint gagal.

Sumber kebenaran: repo privat `aksariki541-sketch/web` (branch `main`). Jangan
menyunting mirror ini langsung — jalankan `npm run build:seo` + suite verifikasi
di `web`, lalu salin ulang berkas terlacak dan terapkan delta di atas.
