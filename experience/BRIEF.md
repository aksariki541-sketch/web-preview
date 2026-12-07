# BRIEF.md — rikimusicfy · scroll experience

> **Self-authored under explicit creative delegation.** The request was "pakai repo
> github di atas supaya web di atas makin hidup" — use the skill and make the site
> feel alive, with no further art direction. No interview was forced. Everything
> below is either read from the deployed site (evidence) or authored here
> (decision). No user quotations or statistics were invented.

## Evidence, not assumptions

Read from the live app at `https://musicfyrik.web.id/` (redirects to
`https://rikimusicfyv2.vercel.app/`) and its own stylesheet / boot script:

- Name: **rikimusicfy**. Tagline on the boot screen: "RUANG UNTUK MUSIKMU".
- Headline: "Tekan putar. Temukan rasa."
- Lede: "Lagu favorit, lirik yang dekat, dan cerita yang terus berputar."
- Trust line: "Akun dilindungi Firebase & Cloudflare".
- Meta description: pencarian, lirik tersinkron, halaman artis, chart, pustaka offline.
- Typeface: **Inter**, self-hosted. Ground `#191622`, lavender `#d3b6dd`,
  accent purple `#7451dd`, warm gold dot `#d6b98c`.
- Production CSP forbids inline JS (`script-src 'self'`, `script-src-attr 'none'`),
  allows inline styles. There is a domain lock (`guard-lock.js`), so the
  experience must stay on the same origin.
- The Android wrapper (`musifyrik-apk`) points at the repo `rikimusicfy` as the
  web source; the local workspace clone `web` points at a private `web` repo.

## The eight topics

1. **Vibe (3–5 words):** hangat, gelap, analog, dekat, berdenyut. References:
   a late-night listening room, a vinyl sleeve photographed under one lamp, a
   turntable's tonearm, not a competitor's website.
2. **Journey, in order:** the room and the promise → what the app actually
   accompanies → a tracklist of four habits → the needle drop → the invitation
   back into the real player.
3. **Energy curve:** quiet / quiet-rising / rhythmic / **loudest** / hush.
4. **Feeling curve (written before the acts existed):**
   - Act 1 — *dikenali*: a lamp and a record already turning, so the room feels
     like it was waiting for you.
   - Act 2 — *dipahami*: plain sentences about lyrics and offline library, so
     the product stops being abstract.
   - Act 3 — *penasaran*: the page slides sideways into a tracklist, so the
     hand wants to keep going.
   - Act 4 — **deg-degan**: the needle lowers and the waveform assembles under
     your own scroll, so you feel you are causing the sound.
   - Act 5 — *siap*: one sentence and one button, so leaving is effortless.
5. **The one thing no other site does:** a transport bar that treats the whole
   page as a 3:48 track — the playhead follows scroll, dragging the bar seeks
   the page, and pressing play walks the entire timeline.
6. **Distance from premium-minimal:** editorial, one notch toward dense. One
   accent, no gradients-as-decoration, no card grid, no `01 / 06` counters.
7. **One unbroken world or distinct scenes?** Distinct scenes / rhythmic
   cutlist. Each act uses a different device; the cut is the beat.
8. **Assets on hand:** the app's real Inter files and real brand mark, plus one
   generated photographic plate. A 32-frame record sequence was rendered
   locally (no paid asset generation, no video encode).

## The peak

Act 4, the needle drop. *"Di situs itu, waktu aku scroll, jarum turun dan
piringannya ikut berputar — kayak aku yang muter lagunya."* It gets the asset
budget (32 frames), the silence in front of it (the quiet editorial act), and
the most scroll room of any single moment.

## The completed tell-someone sentence

> "It's the site where the whole page is one song — you can drag the seek bar
> and the record, the lyrics and the page all jump to that moment."

## Authored silence (diperbarui untuk 3.15.27)

Tidak ada lagi ekor gelap kosong yang disengaja di Act 1 maupun Act 4, dan tidak
ada lagi crossfade tumpang-tindih antar-copy:
- Act 1 memakai *typographic cut* searah: Beat 1 keluar naik pada `0.328–0.42`,
  lalu Beat 2 masuk dari bawah dengan rakitan baris kinetik pada `0.42–0.51`.
  Kedua blok copy tidak pernah sama-sama terlihat (`min(op1, op2) < 0.12` diuji
  pada 21 perhentian scroll), sementara foto ruang, berkas lampu, groove, dan
  piringan terus bergerak mengisi perpindahan. Beat 2 & chip menutup pada
  `0.94–0.97` sebelum tahap lepas pin.
- Act 4 desktop mengangkat copy ke zona aman di atas transport
  (`bottom: clamp(7.4rem, 18vh, 11.5rem)`) dan menutup copy pada `0.97`; di HP,
  copy tetap di zona atas dengan kanvas tajam + backdrop blur di bawahnya.
- Keheningan emosional (*hush*) berada pada komposisi Act 5 yang lapang setelah
  reveal singkat (`320ms`, stagger `55ms`), bukan pada panggung kosong. Menekan
  ▶ transport juga memutar piringan Act 1 lewat `--exp-play-rot`.

### Arsip 3.15.25

Tidak ada lagi ekor gelap kosong yang disengaja di Act 1 maupun Act 4: Act 1
memakai dua beat narasi yang tumpang-tindih, sedangkan Act 4 mempertahankan copy
sampai mendekati akhir pin (`0 1 0 0.08`) dan memakai bidang blur dari frame
WebP yang sama selama slide masuk/keluar di HP. Keheningan emosional (*hush*)
berada pada komposisi Act 5 yang sengaja lapang setelah reveal singkat (460ms),
bukan pada panggung kosong. Setiap posisi scroll lain tetap mengubah drift,
parallax, rail, frame, fase alur, RPM, atau playhead.
