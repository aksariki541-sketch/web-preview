# web-preview

Mirror pratinjau publik GitHub Pages untuk portfolio **Riki Aksa** dan ruang dengar
**MusicfyRik**, disinkronkan ke `web` `df4878ad` + `rikimusicfy` **v3.15.34**
(10 Desember 2026).

> **Produksi utama aktif di Vercel** (`mywebriki` → `protofolioriki.my.id` dan
> Express `rikimusicfy` → `rikimusicfy.vercel.app`, v3.15.34). Domain lama
> `musicfyrik.web.id` pensiun karena `402 DEPLOYMENT_DISABLED`; mirror ini
> menjaga pratinjau statis GitHub Pages tetap segar sebagai cadangan.

- Portfolio produksi: https://protofolioriki.my.id/
- Mirror portfolio (GitHub Pages): https://aksariki541-sketch.github.io/web-preview/
- Ruang dengar produksi: https://protofolioriki.my.id/experience
- Ruang dengar mirror (`noindex`, canonical ke produksi):
  https://aksariki541-sketch.github.io/web-preview/experience/
- Aplikasi penuh MusifyRik v3.15.34: https://rikimusicfy.vercel.app/

## Delta mirror terhadap `aksariki541-sketch/web`

1. `.nojekyll` agar GitHub Pages tidak melewati Jekyll terhadap berkas/aset.
2. `index.html` & `404.html`: ikon `/favicon.ico` & `/assets/favicon.png` dan
   tautan beranda `/` di `404.html` relatif untuk subpath `/web-preview/`.
3. `site.webmanifest`: `id`, `start_url`, & `scope` `./` bila sebelumnya `/`.
4. `experience/index.html`: `<base href="/web-preview/experience/">`, canonical
   tetap `https://protofolioriki.my.id/experience`, `robots` `noindex, follow`.
5. Seluruh CTA pemutar `/experience/` → `https://rikimusicfy.vercel.app/`;
   mini-player memutar `https://rikimusicfy.vercel.app/api/demo` (CORS `/api/demo`
   mengizinkan `https://aksariki541-sketch.github.io` tanpa kredensial) dengan
   fallback MP3 lokal otomatis bila endpoint/gagal jaringan.

Sumber kebenaran: repo privat `aksariki541-sketch/web` (`main`). Jalankan
`npm run build:seo` + suite verifikasi di `web`, lalu salin berkas terlacak dan
terapkan delta di atas — jangan sunting mirror langsung.
