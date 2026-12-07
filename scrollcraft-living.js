/* scrollcraft-living.js: lapisan "hidup" tambahan untuk portfolio Riki Aksa.
 * ---------------------------------------------------------------------------
 * Bespoke, sesuai aturan nateherkai/scroll-craft: engine (scrollcraft.js) tidak
 * diubah; perilaku khusus situs ditulis di sini dan hanya membaca scroll,
 * atribut data-* milik halaman, dan --sc-p yang dipublikasikan engine.
 *
 *   1. Ground hidup     latar halaman bergeser warna per seksi ([data-ground],
 *                       "terang gelap"), ikut tema terang/gelap/sistem.
 *   2. Jejak timeline   garis "Perjalanan Belajar" tergambar sampai garis baca
 *                       (62% tinggi layar), dan setiap titik menyala saat dilewati.
 *   3. Angka mdpl       ketinggian puncak tumbuh bersama bar elevasinya, dan
 *                       baris puncak menyala selaras dengan altimeter halaman.
 *   4. Kedalaman seksi  foto profil & pratinjau proyek bergerak lembut mengikuti
 *                       --sc-p; butir Minat & Fokus menyala bertahap.
 *   5. Pratinjau bot    baris command Christy MD bisa dipilih untuk melihat
 *                       simulasi balasan bot secara langsung.
 *
 * Tanpa JS atau saat gagal: halaman tetap tampil seperti aslinya.
 * prefers-reduced-motion: garis penuh, titik menyala, angka langsung final;
 * hanya warna latar & interaksi klik manual yang tetap aktif tanpa gerak paksa.
 * ------------------------------------------------------------------------- */
(() => {
  "use strict";

  const root = document.documentElement;
  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const fmt = new Intl.NumberFormat("id-ID");

  const CMD_REPLIES = {
    ".menu": "Christy MD siap: menampilkan daftar kategori grup, unduhan media, stiker, gim, dan asisten AI.",
    ".sticker": "Stiker WebP dibuat dari media kiriman lengkap dengan metadata pack Riki Aksa.",
    ".tiktok / .ig": "Tautan dikenali: mengunduh video bersih tanpa tanda air dan mengirimkannya ke ruang chat.",
    ".play <judul>": "Mencari judul lagu dan mengirim berkas audio siap putar langsung ke percakapan.",
    ".ai <prompt>": "Asisten AI membalas pertanyaan konteks percakapan secara ringkas dan cepat.",
    ".tebakgambar": "Sesi gim grup dimulai: jawaban benar menambah XP dan peringkat anggota.",
  };

  let grounds = [];
  let trail = null;
  let trailItems = [];
  let peaks = [];
  let focusItems = [];
  let twoColAct = null;
  let aboutSection = null;
  let projectsSection = null;
  let activeCommand = "";
  let previewBodyEl = null;
  let previewBoxEl = null;
  let typingVisualEl = null;
  let currentRowEl = null;
  let typeTimer = 0;
  let ambientGlowEl = null;
  let heroPointerBound = false;
  let projectCards = [];
  let cmdDemoTimer = 0;
  let cmdDemoIndex = 0;
  let cmdDemoVisible = false;
  let cmdUserHoldUntil = 0;
  let cmdDemoObserver = null;
  let cmdDemoActive = false;
  let chromeHeader = null;
  let chromeHeads = [];
  let ridgeWrap = null;
  let ridgeLine = null;
  let ridgePts = [];
  let ridgeHiker = null;
  let ridgeLen = 0;
  let ridgeProgress = 1;
  let hikerRatio = 0;
  let compEl = null;
  let compStamp = null;
  let compTitle = null;
  let compDetail = null;
  let compBars = [];
  let compData = [];
  let compIndex = -1;
  let contactSection = null;
  let summitCard = null;
  let atSummit = false;
  let heroSection = null;
  let ascentSection = null;
  let ascentStage = null;
  let ascentRoute = null;
  let ascentClimber = null;
  let ascentPts = [];
  let ascentTicks = [];
  let ascentNum = null;
  let ascentCamp = null;
  let ascentRail = null;
  let ascentPathSamples = [];
  let ascentXRange = [36, 1164];
  let ascentAlt = 2023;
  let ascentCampName = "";
  let ascentP = 1;
  let ascentGust = 0;
  let ascentDawn = 1;
  let ascentSwitchTimer = 0;
  let ascentCampTimer = 0;
  let trailLineEl = null;
  let raf = 0;
  let idleFrames = 0;
  let lastSignature = "";
  let flowValue = 0;
  let leanValue = 0;
  let selectedPeakIdx = -1;
  let previewPeakIdx = -1;
  let pillEl = null;
  let pillBar = null;
  let pillAnim = null;
  let navEl = null;
  let navGliderEl = null;
  let navGliderAnim = null;
  let activeNavHash = "";
  let musicDemoBox = null;
  let musicDemoAudio = null;

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

  function hex(value) {
    const m = /^#([0-9a-f]{6})$/i.exec(String(value || "").trim());
    if (!m) return null;
    const n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function mix(a, b, t) {
    const c = (i) => Math.round(a[i] + (b[i] - a[i]) * t);
    return `rgb(${c(0)}, ${c(1)}, ${c(2)})`;
  }

  function isDark() {
    const theme = root.getAttribute("data-theme");
    if (theme === "dark") return true;
    if (theme === "light") return false;
    return darkQuery.matches;
  }

  /* --------------------------------------------------------- bot preview -- */
  function setupCommandTerminal() {
    const box = document.querySelector("#christy .cmd-box");
    if (!box || box.dataset.livingCmd === "1") return;
    box.dataset.livingCmd = "1";

    const head = box.querySelector(".cmd-head");
    let livePill = head ? head.querySelector(".cmd-live-pill") : null;
    if (head && !livePill) {
      livePill = document.createElement("span");
      livePill.className = "cmd-live-pill";
      livePill.setAttribute("aria-hidden", "true");
      livePill.innerHTML = '<i></i><span class="cmd-live-label">ESM · Hot-Reload</span>';
      head.appendChild(livePill);
    }
    const liveLabel = livePill ? livePill.querySelector(".cmd-live-label") : null;
    const setDemoState = (on) => {
      cmdDemoActive = on;
      box.classList.toggle("is-auto-demo", on);
      if (liveLabel) liveLabel.textContent = on ? "LIVE DEMO" : "ESM · Hot-Reload";
    };

    const stopDemo = () => {
      clearTimeout(cmdDemoTimer);
      cmdDemoTimer = 0;
      setDemoState(false);
    };

    const scheduleDemo = (delay) => {
      clearTimeout(cmdDemoTimer);
      cmdDemoTimer = 0;
      if (!cmdDemoVisible || document.hidden || reduceQuery.matches) {
        setDemoState(false);
        return;
      }
      cmdDemoTimer = setTimeout(() => {
        cmdDemoTimer = 0;
        if (!cmdDemoVisible || document.hidden || reduceQuery.matches) {
          setDemoState(false);
          return;
        }
        if (Date.now() < cmdUserHoldUntil) {
          setDemoState(false);
          scheduleDemo(1400);
          return;
        }
        const demoKeys = [".menu", ".play <judul>", ".ai <prompt>", ".sticker"];
        let next = null;
        for (let step = 0; step < rows.length; step++) {
          const candidate = rows[(cmdDemoIndex + step) % rows.length];
          const key = candidate.querySelector(".cmd-key")?.textContent.trim() || "";
          if (demoKeys.includes(key)) {
            next = candidate;
            cmdDemoIndex = (cmdDemoIndex + step + 1) % rows.length;
            break;
          }
        }
        if (!next) next = rows[cmdDemoIndex++ % rows.length];
        setDemoState(true);
        selectRow(next);
        scheduleDemo(3200);
      }, delay);
    };

    const holdForUser = () => {
      cmdUserHoldUntil = Date.now() + 9000;
      stopDemo();
      if (cmdDemoVisible && !reduceQuery.matches) scheduleDemo(9000);
    };

    if (!cmdDemoObserver && "IntersectionObserver" in window) {
      cmdDemoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target !== box) return;
            cmdDemoVisible = entry.isIntersecting && entry.intersectionRatio >= 0.4;
            if (cmdDemoVisible) scheduleDemo(900);
            else stopDemo();
          });
        },
        { threshold: [0, 0.4, 0.75] }
      );
      cmdDemoObserver.observe(box);
    }

    const rows = Array.from(box.querySelectorAll(".cmd-row"));
    if (!rows.length) return;

    const preview = document.createElement("div");
    preview.className = "cmd-preview";
    preview.innerHTML = `
      <span class="cmd-preview-head" aria-hidden="true"><i class="cmd-preview-dot"></i><span class="cmd-preview-tag">Christy MD</span></span>
      <p class="cmd-preview-text"><span class="ra-sr" aria-live="polite"></span><span class="cmd-typing-visual" aria-hidden="true"></span></p>`;
    box.appendChild(preview);
    previewBoxEl = preview;
    previewBodyEl = preview.querySelector(".ra-sr");
    typingVisualEl = preview.querySelector(".cmd-typing-visual");

    const typeReply = (full) => {
      clearInterval(typeTimer);
      typeTimer = 0;
      if (!typingVisualEl || !previewBoxEl) return;
      if (reduceQuery.matches || full.length < 4) {
        typingVisualEl.textContent = full;
        typingVisualEl.classList.remove("is-typing");
        previewBoxEl.classList.remove("is-typing");
        return;
      }
      // Maksimal ~360 ms apa pun panjang balasannya: responsif, tidak lambat.
      const stepMs = Math.max(9, Math.min(16, Math.floor(360 / full.length)));
      let pos = 0;
      typingVisualEl.textContent = "";
      typingVisualEl.classList.add("is-typing");
      previewBoxEl.classList.add("is-typing");
      typeTimer = setInterval(() => {
        if (reduceQuery.matches) {
          clearInterval(typeTimer);
          typeTimer = 0;
          pos = full.length;
        } else {
          pos = Math.min(full.length, pos + 2);
        }
        typingVisualEl.textContent = full.slice(0, pos);
        if (pos >= full.length) {
          clearInterval(typeTimer);
          typeTimer = 0;
          typingVisualEl.classList.remove("is-typing");
          previewBoxEl.classList.remove("is-typing");
        }
      }, stepMs);
    };

    const selectRow = (row) => {
      if (row === currentRowEl) return;
      currentRowEl = row;
      const key = row.querySelector(".cmd-key")?.textContent.trim() || "";
      const fallback = row.querySelector(".cmd-val")?.textContent.trim() || "";
      rows.forEach((r) => {
        const current = r === row;
        r.classList.toggle("is-active", current);
        r.setAttribute("aria-pressed", String(current));
      });
      activeCommand = key;
      const reply = CMD_REPLIES[key] || fallback;
      // Pembaca layar & status modul langsung menerima kalimat penuh;
      // hanya salinan visual (aria-hidden) yang mengetik.
      if (previewBodyEl) previewBodyEl.textContent = reply;
      typeReply(reply);
    };

    rows.forEach((row) => {
      row.setAttribute("role", "button");
      row.setAttribute("tabindex", "0");
      row.setAttribute("aria-pressed", "false");
      row.addEventListener("click", () => {
        holdForUser();
        selectRow(row);
      });
      row.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") {
          holdForUser();
          selectRow(row);
        }
      });
      row.addEventListener("focus", holdForUser);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          holdForUser();
          selectRow(row);
        }
      });
    });

    selectRow(rows[0]);
    box._cmdSyncDemo = () => {
      if (reduceQuery.matches || document.hidden || !cmdDemoVisible) stopDemo();
      else scheduleDemo(600);
    };
  }

  /* ---------------------------------------------------- pita kecepatan -- */
  // Dua pita tipografi yang bergerak mengikuti KECEPATAN gulir (bukan posisi).
  // Saat pembaca berhenti, pita melayang pelan; saat roda diputar cepat, pita
  // memacu dan miring. Arah kedua pita berlawanan supaya tidak terasa seragam.
  const BAND_SPECS = [
    {
      after: "#projects",
      tone: "dark",
      dir: 1,
      words: ["Vibe Coding", "Web Development", "Bot WhatsApp", "UI Bersih", "Tipografi"],
    },
    {
      after: "#timeline",
      tone: "dusk",
      dir: -1,
      words: ["Belajar Terus", "Kode Terbuka", "Mendaki Gunung", "Kolaborasi", "Proyek Baru"],
    },
  ];

  let bands = [];
  let bandRaf = 0;
  let bandLast = 0;
  let bandVelo = 0;
  let bandLastScroll = 0;
  let bandObserver = null;

  function buildBand(spec) {
    const anchor = document.querySelector(spec.after);
    if (!anchor || !anchor.parentElement) return null;

    let el = anchor.nextElementSibling;
    if (!el || !el.classList.contains("velo-band")) {
      el = document.createElement("div");
      el.className = "velo-band";
      el.setAttribute("data-tone", spec.tone);
      el.setAttribute("aria-hidden", "true");

      const track = document.createElement("div");
      track.className = "velo-track";
      for (let copy = 0; copy < 2; copy++) {
        const run = document.createElement("div");
        run.className = "velo-run";
        spec.words.forEach((word, i) => {
          const span = document.createElement("span");
          span.className = i % 2 ? "velo-word is-outline" : "velo-word";
          span.textContent = word;
          const dot = document.createElement("i");
          dot.className = "velo-dot";
          run.append(span, dot);
        });
        track.append(run);
      }
      el.append(track);
      anchor.insertAdjacentElement("afterend", el);
    }

    const track = el.querySelector(".velo-track");
    if (!track) return null;
    return { el, track, dir: spec.dir, x: 0, runWidth: 0, visible: false };
  }

  function measureBands() {
    bands.forEach((band) => {
      const run = band.track.firstElementChild;
      band.runWidth = run ? run.getBoundingClientRect().width : 0;
    });
  }

  function observeBands() {
    if (!("IntersectionObserver" in window)) {
      bands.forEach((band) => { band.visible = true; });
      return;
    }
    if (!bandObserver) {
      bandObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const band = bands.find((item) => item.el === entry.target);
          if (band) band.visible = entry.isIntersecting;
        });
        ensureBandLoop();
      }, { rootMargin: "140px 0px" });
    } else {
      bandObserver.disconnect();
    }
    bands.forEach((band) => bandObserver.observe(band.el));
  }

  function setupBands() {
    bands = BAND_SPECS.map(buildBand).filter(Boolean);
    if (!bands.length) return;
    measureBands();
    observeBands();
    ensureBandLoop();
  }

  function bandTick(now) {
    bandRaf = 0;
    const dtMs = bandLast ? Math.min(64, now - bandLast) : 16.67;
    bandLast = now;
    const dt = dtMs / 16.67;

    bandVelo *= Math.pow(0.88, dt);
    if (Math.abs(bandVelo) < 0.05) bandVelo = 0;

    const reduced = reduceQuery.matches;
    let anyVisible = false;

    for (const band of bands) {
      if (!band.visible) continue;
      anyVisible = true;
      if (!band.runWidth) {
        const run = band.track.firstElementChild;
        band.runWidth = run ? run.getBoundingClientRect().width : 0;
      }
      if (!band.runWidth || reduced) continue;

      const boost = Math.min(16, Math.abs(bandVelo));
      band.x -= band.dir * (0.3 + boost * 0.16) * dt;

      const width = band.runWidth;
      let x = band.x % width;
      if (x > 0) x -= width;
      const skew = clamp(-bandVelo * band.dir * 0.055, -6, 6);
      band.track.style.transform =
        "translate3d(" + x.toFixed(2) + "px,0,0) skewX(" + skew.toFixed(2) + "deg)";
    }

    if (anyVisible && !document.hidden && !reduced) {
      bandRaf = requestAnimationFrame(bandTick);
    } else {
      bandLast = 0;
    }
  }

  function ensureBandLoop() {
    if (bandRaf || reduceQuery.matches || document.hidden) return;
    if (!bands.some((band) => band.visible)) return;
    bandLast = 0;
    bandRaf = requestAnimationFrame(bandTick);
  }

  function trackVelocity() {
    const y = window.scrollY || window.pageYOffset || 0;
    const delta = y - bandLastScroll;
    bandLastScroll = y;
    if (Math.abs(delta) < 0.5) return;
    bandVelo = clamp(bandVelo + delta, -90, 90);
    ensureBandLoop();
  }

  /* -------------------------------------------------- tanda proyek hidup -- */
  // Proyek yang tautannya benar-benar mengudara diberi lencana berdenyut,
  // supaya kartu tidak terbaca sebagai tangkapan layar mati.
  function decorateProjects() {
    document.querySelectorAll(".project-card").forEach((card) => {
      if (card.dataset.livePill === "1") return;
      // data-live="0" = situs proyek sedang mati (mis. 402 saat Vercel diblokir).
      // Jangan pasang lencana LIVE pada kartu yang belum benar-benar mengudara.
      if (card.dataset.live === "0") return;
      const href = card.getAttribute("href") || "";
      if (!/^https?:\/\//i.test(href)) return;
      const thumb = card.querySelector(".project-thumb");
      if (!thumb) return;
      const pill = document.createElement("span");
      pill.className = "live-pill";
      pill.setAttribute("aria-hidden", "true");
      const dot = document.createElement("i");
      pill.append(dot, document.createTextNode("Live"));
      thumb.appendChild(pill);
      card.dataset.livePill = "1";
    });
  }

  /* --------------------------------------------------------- jam WITA -- */
  let clockTimer = 0;

  function setupSummitClock() {
    const summit = document.querySelector(".contact-summit");
    if (!summit || summit.querySelector(".cs-clock")) return;
    const note = summit.querySelector(".cs-note");
    if (!note || !note.parentElement) return;

    const el = document.createElement("span");
    el.className = "cs-clock";
    el.setAttribute("aria-hidden", "true");

    // Catatan kaki basecamp: keterangan di kiri, stempel waktu hidup di kanan.
    const foot = document.createElement("div");
    foot.className = "cs-foot";
    note.parentElement.insertBefore(foot, note);
    foot.append(note, el);

    let format;
    try {
      format = new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Makassar",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
    } catch (_) {
      format = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" });
    }

    const paintClock = () => {
      el.textContent = "WITA " + format.format(new Date()).replace(/\./g, ":");
    };
    paintClock();
    if (!clockTimer) clockTimer = window.setInterval(paintClock, 1000);
  }

  /* ------------------------------------------------- mini-player audio -- */
  // Contoh audio dari proyek MusicfyRik. Pemutar tidak pernah autoplay:
  // suara hanya keluar setelah tombol ditekan, dan selalu bisa dihentikan.
  const MUSIC_DEMO = {
    // Sumber streaming contoh lagu (/api/demo di aplikasi MusicfyRik),
    // dicoba berurutan. Yang pertama hidup akan dipakai.
    streams: [
      "https://musicfyrik.web.id/api/demo",
    ],
    // Cadangan terakhir: cuplikan lokal di repo ini.
    fallback: "assets/audio/musicfyrik-demo.mp3",
    app: "https://musicfyrik.web.id",
    title: "Contoh lagu · MusicfyRik",
    sub: "Streaming dari server MusicfyRik",
    subFallback: "Cuplikan lokal · MusicfyRik",
    subError: "Audio tidak bisa diputar di perangkat ini",
  };

  const svgIcon = (d) =>
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + d + '"></path></svg>';

  // Label jujur: sebutkan host yang benar-benar mengalirkan audio.
  const labelSumber = (url) => {
    try {
      return "Streaming dari " + new URL(url, window.location.href).host;
    } catch (_) {
      return MUSIC_DEMO.sub;
    }
  };

  const clockLabel = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return m + ":" + String(s).padStart(2, "0");
  };

  function setupMusicPlayer() {
    const projects = document.getElementById("projects");
    if (!projects) return;
    if (projects.querySelector(".music-demo")) return;

    const filterBar = projects.querySelector(".filter-bar");
    const anchor = filterBar || projects.querySelector(".section-top");
    if (!anchor || !anchor.parentElement) return;

    const box = document.createElement("div");
    box.className = "music-demo";
    box.setAttribute("data-playing", "false");
    box.innerHTML =
      '<button class="md-btn" type="button" aria-pressed="false" aria-label="Putar contoh audio MusicfyRik">' +
        '<span class="md-icon md-icon-play">' + svgIcon("M8 5.5v13l11-6.5z") + "</span>" +
        '<span class="md-icon md-icon-pause">' + svgIcon("M7 5h3.5v14H7zM13.5 5H17v14h-3.5z") + "</span>" +
      "</button>" +
      '<div class="md-meta"><span class="md-title"></span><span class="md-sub"></span></div>' +
      '<div class="md-eq" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<input class="md-seek" type="range" min="0" max="1000" step="1" value="0" aria-label="Posisi audio contoh">' +
      '<span class="md-time" aria-hidden="true">0:00</span>' +
      '<a class="md-link" target="_blank" rel="noopener noreferrer">Buka app <span aria-hidden="true">↗</span></a>';

    const audio = document.createElement("audio");
    audio.preload = "none";
    audio.src = MUSIC_DEMO.streams[0];
    audio.dataset.source = "stream";
    box.append(audio);
    anchor.insertAdjacentElement("afterend", box);
    musicDemoBox = box;
    musicDemoAudio = audio;

    box.querySelector(".md-title").textContent = MUSIC_DEMO.title;
    box.querySelector(".md-sub").textContent = labelSumber(MUSIC_DEMO.streams[0]);
    const link = box.querySelector(".md-link");
    link.href = MUSIC_DEMO.app;

    const btn = box.querySelector(".md-btn");
    const seek = box.querySelector(".md-seek");
    const time = box.querySelector(".md-time");
    const subEl = box.querySelector(".md-sub");
    let failed = false;

    // Endpoint streaming bisa gagal (jaringan, blokir, atau belum tayang).
    // Urutannya: sumber streaming berikutnya → berkas lokal. Masing-masing
    // dicoba sekali, supaya pemutar tidak pernah berputar tanpa suara.
    let indeksSumber = 0;
    let pakaiBerkasLokal = false;

    const keCadangan = () => {
      if (indeksSumber + 1 < MUSIC_DEMO.streams.length) {
        indeksSumber += 1;
        audio.src = MUSIC_DEMO.streams[indeksSumber];
        audio.dataset.source = "stream";
        subEl.textContent = labelSumber(MUSIC_DEMO.streams[indeksSumber]);
        box.classList.remove("is-error");
        try { audio.load(); } catch (_) {}
        return true;
      }
      if (pakaiBerkasLokal) return false;
      pakaiBerkasLokal = true;
      audio.src = MUSIC_DEMO.fallback;
      audio.dataset.source = "fallback";
      subEl.textContent = MUSIC_DEMO.subFallback;
      box.classList.remove("is-error");
      try { audio.load(); } catch (_) {}
      return true;
    };

    const paintTime = () => {
      const total = Number.isFinite(audio.duration) ? audio.duration : 0;
      time.textContent = clockLabel(audio.currentTime) + " / " + clockLabel(total);
    };

    const paintProgress = () => {
      const total = Number.isFinite(audio.duration) ? audio.duration : 0;
      const ratio = total > 0 ? audio.currentTime / total : 0;
      seek.value = String(Math.round(ratio * 1000));
      seek.style.setProperty("--md-p", (ratio * 100).toFixed(2) + "%");
      paintTime();
    };

    const setPlaying = (on) => {
      box.setAttribute("data-playing", on ? "true" : "false");
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        on ? "Jeda contoh audio MusicfyRik" : "Putar contoh audio MusicfyRik"
      );
    };

    const gagalTotal = () => {
      failed = true;
      box.classList.add("is-error");
      subEl.textContent = MUSIC_DEMO.subError;
      setPlaying(false);
    };

    let playToken = 0;

    const putar = () => {
      const token = ++playToken;
      const started = audio.play();
      if (started && typeof started.catch === "function") {
        started.catch((err) => {
          // Percobaan lama yang sudah digantikan (mis. setelah pindah sumber)
          // tidak boleh menandai pemutar gagal.
          if (token !== playToken) return;
          if (err && err.name === "AbortError") return;
          // Sumber streaming ditolak → coba cuplikan lokal sebelum menyerah.
          if (keCadangan()) {
            putar();
            return;
          }
          gagalTotal();
        });
      }
    };

    btn.addEventListener("click", () => {
      if (failed) return;
      if (audio.paused) {
        audio.dataset.minta = "1";
        putar();
      } else {
        audio.dataset.minta = "0";
        audio.pause();
      }
    });

    audio.addEventListener("play", () => setPlaying(true));
    audio.addEventListener("pause", () => setPlaying(false));
    audio.addEventListener("timeupdate", paintProgress);
    audio.addEventListener("loadedmetadata", paintProgress);
    audio.addEventListener("ended", () => {
      setPlaying(false);
      audio.currentTime = 0;
      paintProgress();
    });
    audio.addEventListener("error", () => {
      // Gagal muat sumber streaming → pindah ke cuplikan lokal, sekali,
      // lalu lanjutkan pemutaran kalau pembaca memang sedang menekan putar.
      if (keCadangan()) {
        if (!audio.paused || audio.dataset.minta === "1") putar();
        return;
      }
      gagalTotal();
    });

    seek.addEventListener("input", () => {
      const total = Number.isFinite(audio.duration) ? audio.duration : 0;
      if (total > 0) {
        audio.currentTime = (Number(seek.value) / 1000) * total;
        paintProgress();
      }
    });

    // Muat metadata malas saat pemutar mendekati viewport: durasi asli langsung
    // tampil tanpa autoplay, dan bila endpoint streaming menolak (403/CORS)
    // handler error di atas otomatis beralih ke berkas lokal lalu memperbarui
    // durasi serta label sumber secara jujur sebelum tombol play ditekan.
    if ("IntersectionObserver" in window) {
      const metaObserver = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        metaObserver.disconnect();
        if (failed || audio.preload !== "none") return;
        audio.preload = "metadata";
        try { audio.load(); } catch (_) {}
      }, { rootMargin: "500px 0px" });
      metaObserver.observe(box);
    } else {
      audio.preload = "metadata";
    }

    // Kilau lembut mengikuti kursor (mouse saja, bukan touch/reduced-motion).
    box.addEventListener("pointermove", (event) => {
      if (reduceQuery.matches || event.pointerType === "touch") return;
      const r = box.getBoundingClientRect();
      if (r.width > 0) box.style.setProperty("--md-mx", ((event.clientX - r.left) / r.width).toFixed(3));
    }, { passive: true });
    box.addEventListener("pointerleave", () => box.style.setProperty("--md-mx", "0.5"), { passive: true });

    paintProgress();
  }

  /* ------------------------------------------------- pendakian 2.023 mdpl -- */
  // Babak puncak (#ascent): rute SVG dibangun dari 5 puncak asli di teks.js.
  // Posisi X pada rute sebanding dengan ketinggian, jadi kita mengambil sampel
  // titik sepanjang path sekali saja lalu memilih titik yang X-nya cocok dengan
  // ketinggian saat ini. Pendaki selalu menempel tepat di garis punggungan.
  function sampleAscentPath() {
    ascentPathSamples = [];
    if (!ascentRoute || typeof ascentRoute.getTotalLength !== "function") return;
    try {
      const total = ascentRoute.getTotalLength();
      if (!total) return;
      const count = 320;
      for (let i = 0; i <= count; i++) {
        const len = (i / count) * total;
        const pt = ascentRoute.getPointAtLength(len);
        ascentPathSamples.push({ x: pt.x, y: pt.y, r: i / count });
      }
      if (ascentPathSamples.length > 1) {
        ascentXRange = [ascentPathSamples[0].x, ascentPathSamples[ascentPathSamples.length - 1].x];
      }
    } catch (_) {
      ascentPathSamples = [];
    }
  }

  function pointOnAscent(ratio) {
    const samples = ascentPathSamples;
    if (!samples.length) return null;
    const [x0, x1] = ascentXRange;
    const targetX = x0 + clamp(ratio, 0, 1) * (x1 - x0);
    let lo = 0;
    let hi = samples.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].x < targetX) lo = mid + 1;
      else hi = mid;
    }
    const b = samples[lo];
    const a = samples[Math.max(0, lo - 1)];
    const span = b.x - a.x;
    const t = span > 0.0001 ? clamp((targetX - a.x) / span, 0, 1) : 0;
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
  }

  function invertDwell(target, L) {
    if (!L || target <= 0 || target >= 1) return clamp(target, 0, 1);
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 16; i++) {
      const mid = (lo + hi) * 0.5;
      const c = mid - 0.5;
      const val = (1 - L) * mid + L * (4 * c * c * c + 0.5);
      if (val < target) lo = mid;
      else hi = mid;
    }
    return (lo + hi) * 0.5;
  }

  function seekAscent(ratio) {
    if (!ascentSection || reduceQuery.matches || !root.classList.contains("sc-ready")) return;
    const clamped = clamp(ratio, 0, 1);
    const dwellL = clamp(parseFloat(ascentSection.getAttribute("data-sc-dwell")) || 0, 0, 1);
    const rawRatio = invertDwell(clamped, dwellL);
    const vh = window.innerHeight || 1;
    const travel = ascentSection.offsetHeight - vh;
    const top = ascentSection.getBoundingClientRect().top + window.scrollY;
    if (travel > 24) {
      window.scrollTo({ top: top + rawRatio * travel, behavior: "instant" });
      if (window.portfolioScroll && typeof window.portfolioScroll.read === "function") {
        window.portfolioScroll.read();
      }
    }
    kick();
  }

  function setupAscent() {
    if (!ascentSection || ascentSection.dataset.livingAscent === "1") return;
    ascentSection.dataset.livingAscent = "1";
    sampleAscentPath();

    if (!ascentRail) return;
    let dragging = false;
    const ratioFromEvent = (e) => {
      const r = ascentRail.getBoundingClientRect();
      return r.width > 0 ? (e.clientX - r.left) / r.width : 0;
    };
    ascentRail.addEventListener("pointerdown", (e) => {
      if (reduceQuery.matches) return;
      dragging = true;
      seekAscent(ratioFromEvent(e));
      e.preventDefault();
    });
    window.addEventListener("pointermove", (e) => {
      if (dragging) seekAscent(ratioFromEvent(e));
    }, { passive: true });
    const stopDrag = () => { dragging = false; };
    window.addEventListener("pointerup", stopDrag, { passive: true });
    window.addEventListener("pointercancel", stopDrag, { passive: true });

    // Klik langsung titik puncak di punggungan SVG atau tick di rel untuk
    // meloncat presisi ke ketinggian puncak tersebut.
    const jumpPeakMdpl = (mdpl) => {
      if (reduceQuery.matches || !mdpl) return;
      const summit = peaks.length ? peaks[peaks.length - 1].target : 2023;
      seekAscent(Math.min(1, (mdpl + 0.6) / Math.max(summit, 1)));
    };
    ascentPts.forEach((pt) => {
      pt.addEventListener("click", (e) => {
        e.stopPropagation();
        jumpPeakMdpl(Number(pt.getAttribute("data-mdpl")) || 0);
      });
    });
    ascentTicks.forEach((tick) => {
      tick.addEventListener("click", (e) => {
        e.stopPropagation();
        jumpPeakMdpl(Number(tick.getAttribute("data-mdpl")) || 0);
      });
    });

    ascentRail.addEventListener("keydown", (e) => {
      if (reduceQuery.matches) return;
      const summit = peaks.length ? peaks[peaks.length - 1].target : 2023;
      const current = ascentP;
      const step = e.shiftKey ? 0.12 : 0.05;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        seekAscent(current + step);
        e.preventDefault();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        seekAscent(current - step);
        e.preventDefault();
      } else if (e.key === "Home") {
        seekAscent(0);
        e.preventDefault();
      } else if (e.key === "End") {
        seekAscent(1);
        e.preventDefault();
      } else if (e.key >= "1" && e.key <= "5") {
        const idx = Number(e.key) - 1;
        if (peaks[idx]) seekAscent(peaks[idx].target / summit);
        e.preventDefault();
      }
    });
  }

  function paintAscent() {
    if (!ascentSection || !ascentStage) return;
    const settled = reduceQuery.matches || !root.classList.contains("sc-ready");
    const summit = peaks.length ? peaks[peaks.length - 1].target : 2023;
    let p = 1;
    if (!settled) {
      const raw = parseFloat(ascentSection.style.getPropertyValue("--sc-p"));
      p = Number.isFinite(raw) ? clamp(raw, 0, 1) : 0;
    }
    ascentP = p;
    const alt = settled ? summit : Math.round(p * summit);
    ascentAlt = alt;

    ascentStage.style.setProperty("--ra-ascent-p", p.toFixed(4));

    // Fajar di balik Telaga Angin menguat setelah melewati Toro Ngkilo Koloi
    // (~1.050 mdpl) menuju 2.023 mdpl; embusan angin kabut membaca kecepatan
    // gulir nyata (bandVelo) lalu meluruh halus begitu pembaca berhenti.
    ascentDawn = settled ? 1 : smooth(clamp((p - 0.48) / 0.44, 0, 1));
    const rawGust = settled ? 0 : clamp(Math.abs(bandVelo) / 26, 0, 1);
    ascentGust = rawGust > ascentGust ? rawGust : ascentGust * 0.86;
    if (ascentGust < 0.005) ascentGust = 0;
    ascentStage.style.setProperty("--ra-dawn", ascentDawn.toFixed(4));
    ascentStage.style.setProperty("--ra-gust", ascentGust.toFixed(3));

    // Tepikan kontrol melayang halaman (altimeter & back-top via body class)
    // begitu panggung #ascent memasuki zona baca bawah (78vh), bukan menunggu
    // pin penuh: HUD mobile naik dari tepi bawah sejak ~61vh; menunggu lebih
    // lama membuat pil menutupi angka 0 mdpl dan cincin back-top berdesakan
    // dengan Basecamp. Saat keluar, tunggu ekor panggung melewati 84vh agar
    // rail dan footer "5 PUNCAK · 2.023 MDPL" tetap bersih.
    const vh = window.innerHeight || 1;
    const aRect = ascentSection.getBoundingClientRect();
    const inAscent = !settled && aRect.top <= vh * 0.78 && aRect.bottom >= vh * 0.84;
    if (document.body.classList.contains("is-in-ascent") !== inAscent) {
      document.body.classList.toggle("is-in-ascent", inAscent);
    }

    const summitReached = !settled && alt >= summit - 8;
    if (ascentStage.classList.contains("is-summit-reached") !== summitReached) {
      ascentStage.classList.toggle("is-summit-reached", summitReached);
    }

    if (ascentNum) {
      const label = fmt.format(alt);
      if (ascentNum.textContent !== label) ascentNum.textContent = label;
    }

    let currentIdx = -1;
    peaks.forEach((peak, idx) => {
      if (alt >= peak.target) currentIdx = idx;
      const pt = ascentPts[idx];
      if (pt) {
        pt.classList.toggle("is-lit", settled || alt >= peak.target);
        pt.classList.toggle("is-current", !settled && idx === currentIdx);
      }
      const tick = ascentTicks[idx];
      if (tick) tick.classList.toggle("is-passed", settled || alt >= peak.target);
    });

    let campName = "Basecamp";
    if (currentIdx >= 0) {
      const isTop = currentIdx === peaks.length - 1 && (settled || alt >= summit - 8);
      const nameEl = ascentPts[currentIdx] ? ascentPts[currentIdx].querySelector(".ascent-pt-name") : null;
      const peakName = nameEl ? nameEl.textContent.trim() : peaks[currentIdx].row?.querySelector(".peak-name")?.textContent.trim() || "";
      campName = isTop ? "Puncak " + peakName : peakName;
    }
    const prevCamp = ascentCampName;
    ascentCampName = campName;
    if (ascentCamp && ascentCamp.textContent !== campName) {
      ascentCamp.textContent = campName;
      if (!settled && prevCamp && prevCamp !== campName) {
        ascentCamp.classList.remove("is-switching");
        void ascentCamp.offsetWidth;
        ascentCamp.classList.add("is-switching");
        clearTimeout(ascentCampTimer);
        ascentCampTimer = setTimeout(() => {
          if (ascentCamp) ascentCamp.classList.remove("is-switching");
          ascentCampTimer = 0;
        }, 280);
      }
    }

    if (ascentRail) {
      ascentRail.setAttribute("aria-valuenow", String(alt));
      const valueText = fmt.format(alt) + " mdpl, " + campName;
      if (ascentRail.getAttribute("aria-valuetext") !== valueText) {
        ascentRail.setAttribute("aria-valuetext", valueText);
      }
    }

    const climberRatio = settled ? 1 : p;
    const pos = pointOnAscent(climberRatio);
    if (ascentClimber && pos) {
      ascentClimber.setAttribute("transform", `translate(${pos.x.toFixed(2)} ${pos.y.toFixed(2)})`);
    }

    const verify = settled ? "final" : Math.round(p * 100) + ":" + alt + ":" + (currentIdx + 1);
    if (ascentSection.getAttribute("data-sc-verify-state") !== verify) {
      ascentSection.setAttribute("data-sc-verify-state", verify);
    }
  }

  /* --------------------------------------------------------- momentum -- */
  function paintFlow() {
    const still = reduceQuery.matches || !root.classList.contains("sc-ready") || document.hidden;
    const targetFlow = still ? 0 : clamp(Math.abs(bandVelo) / 55, 0, 1);
    const targetLean = still ? 0 : clamp(bandVelo / 55, -1, 1);
    flowValue += (targetFlow - flowValue) * (targetFlow > flowValue ? 0.55 : 0.3);
    leanValue += (targetLean - leanValue) * (Math.abs(targetLean) > Math.abs(leanValue) ? 0.5 : 0.28);
    if (flowValue < 0.004) flowValue = 0;
    if (Math.abs(leanValue) < 0.004) leanValue = 0;
    if (flowValue === 0 && leanValue === 0) {
      root.style.removeProperty("--ra-flow");
      root.style.removeProperty("--ra-lean");
    } else {
      root.style.setProperty("--ra-flow", flowValue.toFixed(3));
      root.style.setProperty("--ra-lean", leanValue.toFixed(3));
    }
  }

  /* -------------------------------------------------- penjelajah puncak -- */
  function selectPeak(idx, toggle) {
    const next = toggle && selectedPeakIdx === idx ? -1 : idx;
    selectedPeakIdx = next;
    peaks.forEach((pk, i) => {
      const on = i === next;
      if (pk.row) {
        pk.row.classList.toggle("is-selected", on);
        pk.row.setAttribute("aria-pressed", String(on));
      }
    });
    if (next >= 0 && window.PortfolioAltimeter) window.PortfolioAltimeter.pulse();
    kick();
  }

  function setPeakPreview(idx) {
    if (previewPeakIdx === idx) return;
    previewPeakIdx = idx;
    kick();
  }

  function setupRidgeInteraction() {
    const fmtMdpl = (v) => fmt.format(v);
    ridgePts.forEach((pt, idx) => {
      if (pt.dataset.livingBound) return;
      pt.dataset.livingBound = "1";
      const hit = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      hit.setAttribute("class", "ridge-hit");
      hit.setAttribute("r", "11");
      pt.prepend(hit);
      pt.addEventListener("click", () => selectPeak(idx, true));
      pt.addEventListener("pointerenter", () => setPeakPreview(idx));
      pt.addEventListener("pointerleave", () => setPeakPreview(-1));
      const name = peaks[idx]?.row?.querySelector(".peak-name")?.textContent.trim() || "";
      const mdpl = peaks[idx]?.target;
      if (name && mdpl && !pt.querySelector("title")) {
        const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
        title.textContent = `${name} (${fmtMdpl(mdpl)} mdpl)`;
        pt.appendChild(title);
      }
    });
  }

  /* ------------------------------------------------------ pil filter -- */
  function moveFilterPill(animate) {
    if (!pillEl || !pillBar) return;
    const active = pillBar.querySelector(".filter-btn.is-active");
    if (!active || !pillBar.getClientRects().length) {
      pillEl.style.opacity = "0";
      pillBar.classList.remove("pill-visible");
      return;
    }
    const bRect = pillBar.getBoundingClientRect();
    const r = active.getBoundingClientRect();
    const x = r.left - bRect.left + pillBar.scrollLeft;
    const y = r.top - bRect.top + pillBar.scrollTop;
    let prevX = pillEl._x ?? x;
    let prevY = pillEl._y ?? y;
    let prevW = pillEl._w || r.width;
    let prevH = pillEl._h || r.height;
    if (pillAnim) {
      // Interupsi mulus saat pengguna mengklik filter berulang dengan cepat:
      // baca posisi visual saat ini sebelum membatalkan animasi lama.
      const live = pillEl.getBoundingClientRect();
      prevX = live.left - bRect.left + pillBar.scrollLeft;
      prevY = live.top - bRect.top + pillBar.scrollTop;
      prevW = live.width;
      prevH = live.height;
      pillAnim.cancel();
      pillAnim = null;
    }
    pillEl.style.opacity = "1";
    pillBar.classList.add("pill-visible");
    pillEl.style.width = `${r.width}px`;
    pillEl.style.height = `${r.height}px`;
    pillEl.style.transform = `translate3d(${x}px,${y}px,0)`;
    const moved = Math.abs(prevX - x) > 0.5 || Math.abs(prevY - y) > 0.5 || Math.abs(prevW - r.width) > 0.5;
    if (animate && moved && pillEl.dataset.ready === "1" && !reduceQuery.matches && typeof pillEl.animate === "function") {
      const sx = prevW / Math.max(r.width, 1);
      const sy = prevH / Math.max(r.height, 1);
      pillAnim = pillEl.animate(
        [
          { transform: `translate3d(${prevX}px,${prevY}px,0) scale(${sx},${sy})` },
          { transform: `translate3d(${x}px,${y}px,0) scale(1,1)` },
        ],
        { duration: 340, easing: "cubic-bezier(.22,1,.36,1)" }
      );
      pillAnim.onfinish = () => { pillAnim = null; };
      pillAnim.oncancel = () => {};
    }
    pillEl._x = x;
    pillEl._y = y;
    pillEl._w = r.width;
    pillEl._h = r.height;
    pillEl.dataset.ready = "1";
  }

  function setupFilterPill() {
    const bar = document.querySelector("#projects .filter-buttons");
    if (!bar) return;
    if (pillBar !== bar || !pillEl || !bar.contains(pillEl)) {
      if (pillAnim) { pillAnim.cancel(); pillAnim = null; }
      pillBar = bar;
      pillEl = document.createElement("span");
      pillEl.className = "filter-pill";
      pillEl.setAttribute("aria-hidden", "true");
      bar.prepend(pillEl);
      bar.classList.add("has-filter-pill");
      if (!bar.dataset.pillBound) {
        bar.dataset.pillBound = "1";
        bar.addEventListener("click", (event) => {
          if (event.target.closest(".filter-btn")) {
            requestAnimationFrame(() => moveFilterPill(true));
          }
        });
      }
    }
    if (pillEl.dataset.ready !== "1") moveFilterPill(false);
  }

  /* ---------------------------------------------------- garis nav aktif -- */
  function moveNavGlider(animate) {
    if (!navEl || !navGliderEl) return;
    const active = window.innerWidth > 600 ? navEl.querySelector("a.active") : null;
    if (!active || !navEl.getClientRects().length) {
      if (navGliderAnim) { navGliderAnim.cancel(); navGliderAnim = null; }
      navEl.classList.remove("nav-glider-on");
      activeNavHash = "";
      return;
    }
    const bRect = navEl.getBoundingClientRect();
    const r = active.getBoundingClientRect();
    const x = r.left - bRect.left;
    // ::after pada link aktif memakai bottom:-2px & height:2px -> tepat di r.bottom.
    const y = r.bottom - bRect.top;
    const prevX = navGliderEl._x ?? x;
    const prevY = navGliderEl._y ?? y;
    const prevW = navGliderEl._w || r.width;
    if (navGliderAnim) { navGliderAnim.cancel(); navGliderAnim = null; }
    navEl.classList.add("nav-glider-on");
    navGliderEl.style.width = `${r.width}px`;
    navGliderEl.style.transform = `translate3d(${x}px,${y}px,0)`;
    const moved = Math.abs(prevX - x) > 0.5 || Math.abs(prevW - r.width) > 0.5;
    if (animate && moved && navGliderEl.dataset.ready === "1" && !reduceQuery.matches && typeof navGliderEl.animate === "function") {
      const sx = prevW / Math.max(r.width, 1);
      navGliderAnim = navGliderEl.animate(
        [
          { transform: `translate3d(${prevX}px,${prevY}px,0) scaleX(${sx})` },
          { transform: `translate3d(${x}px,${y}px,0) scaleX(1)` },
        ],
        { duration: 320, easing: "cubic-bezier(.22,1,.36,1)" }
      );
      navGliderAnim.onfinish = () => { navGliderAnim = null; };
      navGliderAnim.oncancel = () => {};
    }
    navGliderEl._x = x;
    navGliderEl._y = y;
    navGliderEl._w = r.width;
    navGliderEl.dataset.ready = "1";
    activeNavHash = active.getAttribute("href") || "";
  }

  function syncNavGlider() {
    if (!navEl || !navGliderEl) return;
    const active = window.innerWidth > 600 ? navEl.querySelector("a.active") : null;
    const hash = active ? active.getAttribute("href") || "" : "";
    if (hash !== activeNavHash) moveNavGlider(true);
  }

  function setupNavGlider() {
    const nav = document.getElementById("nav");
    if (!nav) return;
    if (navEl !== nav || !navGliderEl || !nav.contains(navGliderEl)) {
      if (navGliderAnim) { navGliderAnim.cancel(); navGliderAnim = null; }
      navEl = nav;
      navGliderEl = document.createElement("span");
      navGliderEl.className = "nav-glider";
      navGliderEl.setAttribute("aria-hidden", "true");
      nav.appendChild(navGliderEl);
      nav.classList.add("has-nav-glider");
      if (!nav.dataset.gliderBound) {
        nav.dataset.gliderBound = "1";
        nav.addEventListener("click", (event) => {
          if (event.target.closest("a")) requestAnimationFrame(() => moveNavGlider(true));
        });
      }
    }
    moveNavGlider(false);
  }

  /* ------------------------------------------------------------ collect -- */
  function measureHeroGradient() {
    const inner = document.querySelector("#hero-title .hero-title-inner");
    if (!inner) return;
    const wordWidth = inner.getBoundingClientRect().width;
    if (!wordWidth) return;
    Array.from(inner.querySelectorAll(".hero-char")).forEach((ch) => {
      ch.style.backgroundSize = `${wordWidth.toFixed(2)}px 100%`;
      ch.style.backgroundPosition = `${(-ch.offsetLeft).toFixed(2)}px 0`;
    });
  }

  function collect() {
    measureHeroGradient();
    grounds = Array.from(document.querySelectorAll("[data-ground]"))
      .map((el) => {
        const [light, dark] = el.getAttribute("data-ground").split(/\s+/).map(hex);
        return light && dark ? { el, light, dark } : null;
      })
      .filter(Boolean);

    trail = document.querySelector("#timeline .timeline");
    trailItems = trail ? Array.from(trail.querySelectorAll(".tl-item")) : [];
    compEl = document.querySelector("#timeline .tl-companion");
    compStamp = compEl ? compEl.querySelector(".tl-comp-stamp") : null;
    compTitle = compEl ? compEl.querySelector(".tl-comp-title") : null;
    compDetail = compEl ? compEl.querySelector(".tl-comp-detail") : null;
    compBars = compEl ? Array.from(compEl.querySelectorAll(".tl-comp-track i")) : [];
    compData = trailItems.map((item) => ({
      date: item.querySelector(".tl-date")?.textContent.trim() || "",
      title: item.querySelector(".tl-body strong")?.textContent.trim() || "",
      detail: item.querySelector(".tl-body p")?.textContent.trim() || "",
    }));
    compIndex = -1;
    contactSection = document.getElementById("contact");
    summitCard = contactSection ? contactSection.querySelector(".contact-summit") : null;

    heroSection = document.querySelector(".hero");
    if (heroSection && !heroPointerBound) {
      heroPointerBound = true;
      heroSection.addEventListener("pointermove", kick, { passive: true });
      heroSection.addEventListener("pointerleave", kick, { passive: true });
    }
    aboutSection = document.getElementById("about");
    projectsSection = document.getElementById("projects");
    projectCards = projectsSection ? Array.from(projectsSection.querySelectorAll(".project-card")) : [];
    twoColAct = document.querySelector(".two-col");
    focusItems = Array.from(document.querySelectorAll("#interests .focus-item"));

    if (!ambientGlowEl) {
      ambientGlowEl = document.createElement("div");
      ambientGlowEl.className = "ambient-glow";
      ambientGlowEl.setAttribute("aria-hidden", "true");
      document.body.insertBefore(ambientGlowEl, document.body.firstChild);
    }

    ascentSection = document.getElementById("ascent");
    ascentStage = ascentSection ? ascentSection.querySelector(".ascent__stage") : null;
    ascentRoute = ascentSection ? ascentSection.querySelector(".ascent-route-line") : null;
    ascentClimber = ascentSection ? ascentSection.querySelector(".ascent-climber") : null;
    ascentPts = ascentSection ? Array.from(ascentSection.querySelectorAll(".ascent-pt")) : [];
    ascentTicks = ascentSection ? Array.from(ascentSection.querySelectorAll(".ascent-tick")) : [];
    ascentNum = ascentSection ? ascentSection.querySelector(".ascent__alt-num") : null;
    ascentCamp = ascentSection ? ascentSection.querySelector(".ascent__camp") : null;
    ascentRail = ascentSection ? ascentSection.querySelector("#ascent-rail") : null;

    chromeHeader = document.querySelector(".site-header");
    chromeHeads = Array.from(document.querySelectorAll("main [data-sc-kinetic][data-sc-cue], main .ascent__hud[data-sc-cue], main .ascent__controls[data-sc-cue], main .ascent__lede[data-sc-cue]"));

    ridgeWrap = document.querySelector("#hiking .ridge-wrap");
    ridgeLine = ridgeWrap ? ridgeWrap.querySelector(".ridge-line") : null;
    ridgePts = ridgeWrap ? Array.from(ridgeWrap.querySelectorAll(".ridge-pt")) : [];
    ridgeHiker = ridgeWrap ? ridgeWrap.querySelector(".ridge-hiker") : null;
    ridgeLen = 0;
    if (ridgeLine && typeof ridgeLine.getTotalLength === "function") {
      try { ridgeLen = ridgeLine.getTotalLength(); } catch (_) { ridgeLen = 0; }
    }

    peaks = Array.from(document.querySelectorAll(".peak-row .peak-height"))
      .map((label) => {
        if (label.dataset.living === "1") return label._living || null;
        const text = label.textContent.trim();
        const m = /^([\d.]+)(.*)$/.exec(text); // "2.023 mdpl" -> 2023, " mdpl"
        if (!m) return null;
        const target = parseInt(m[1].replace(/\./g, ""), 10);
        if (!Number.isFinite(target)) return null;
        // Pembaca layar membaca nilai final; angka yang bergerak disembunyikan.
        label.textContent = "";
        const sr = document.createElement("span");
        sr.className = "ra-sr";
        sr.textContent = text;
        const shown = document.createElement("span");
        shown.setAttribute("aria-hidden", "true");
        const num = document.createElement("span");
        num.className = "peak-num";
        num.textContent = fmt.format(target);
        shown.append(num, document.createTextNode(m[2]));
        label.append(sr, shown);
        label.dataset.living = "1";

        const row = label.closest(".peak-row");
        const entry = {
          row,
          num,
          target,
          value: target,
          act: label.closest("[data-sc-act]"),
        };
        label._living = entry;
        return entry;
      })
      .filter(Boolean);

    peaks.forEach((peak, idx) => {
      const row = peak.row;
      if (!row) return;
      if (row.classList.contains("is-selected")) selectedPeakIdx = idx;
      if (row.dataset.livingRow) return;
      row.dataset.livingRow = "1";
      row.setAttribute("role", "button");
      row.setAttribute("tabindex", "0");
      row.setAttribute("aria-pressed", String(row.classList.contains("is-selected")));
      const name = row.querySelector(".peak-name")?.textContent.trim() || "puncak";
      row.setAttribute("aria-label", `Sorot ${name} (${fmt.format(peak.target)} mdpl)`);
      row.addEventListener("click", () => selectPeak(idx, true));
      row.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
          event.preventDefault();
          selectPeak(idx, true);
        }
      });
      row.addEventListener("pointerenter", () => setPeakPreview(idx));
      row.addEventListener("pointerleave", () => setPeakPreview(-1));
      row.addEventListener("focus", () => setPeakPreview(idx));
      row.addEventListener("blur", () => setPeakPreview(-1));
    });
    setupRidgeInteraction();
    setupFilterPill();

    setupCommandTerminal();
    setupBands();
    decorateProjects();
    setupSummitClock();
    setupMusicPlayer();
    setupMusicPlayer();
    setupAscent();
  }

  /* ------------------------------------------------------------- ground -- */
  function paintGround() {
    if (!grounds.length) return;
    const tone = isDark() ? "dark" : "light";
    const vh = window.innerHeight || 1;
    const probe = vh * 0.5;
    const blend = vh * 0.35;

    let index = 0;
    for (let i = 0; i < grounds.length; i++) {
      if (grounds[i].el.getBoundingClientRect().top <= probe) index = i;
      else break;
    }
    const current = grounds[index];
    const next = grounds[index + 1];
    let color;
    if (!next) {
      color = mix(current[tone], current[tone], 0);
    } else {
      const top = next.el.getBoundingClientRect().top;
      const t = smooth(clamp((probe + blend - top) / blend, 0, 1));
      color = mix(current[tone], next[tone], t);
    }
    root.style.setProperty("--ra-ground", color);
    if (ambientGlowEl) {
      ambientGlowEl.style.setProperty("--ra-ambient", color);
    }
  }

  /* -------------------------------------------------------------- trail -- */
  function paintTrail() {
    if (!trail) return;
    const rect = trail.getBoundingClientRect();
    const height = Math.max(rect.height, 1);
    const reduced = reduceQuery.matches;
    const line = (window.innerHeight || 1) * 0.62;
    const p = reduced ? 1 : clamp((line - rect.top) / height, 0, 1);
    trail.style.setProperty("--trail-p", p.toFixed(4));
    // ::before garis: top 8px, bottom 8px. Titik: top 4px, tinggi 11px.
    const reach = 8 + p * Math.max(height - 16, 0);
    let reachedCount = 0;
    trailItems.forEach((item) => {
      const reached = reduced || item.offsetTop + 9 <= reach + 0.5;
      if (reached) reachedCount++;
      if (item.classList.contains("is-reached") !== reached) {
        item.classList.toggle("is-reached", reached);
      }
    });

    const currentIdx = reachedCount > 0 ? reachedCount - 1 : -1;
    trailItems.forEach((item, idx) => {
      const current = idx === currentIdx;
      if (item.classList.contains("is-current") !== current) {
        item.classList.toggle("is-current", current);
      }
    });

    if (compEl && compData.length) {
      const inner = compEl.querySelector(".tl-companion-inner");
      compEl.style.setProperty("--trail-p", p.toFixed(4));
      const shownIdx = currentIdx >= 0 ? currentIdx : 0;
      if (shownIdx !== compIndex) {
        const firstPaint = compIndex === -1;
        compIndex = shownIdx;
        const data = compData[shownIdx];
        const applyText = () => {
          if (compStamp) compStamp.textContent = data.date;
          if (compTitle) compTitle.textContent = data.title;
          if (compDetail) compDetail.textContent = data.detail;
          if (inner) inner.classList.remove("is-switching");
        };
        clearTimeout(ascentSwitchTimer);
        if (reduced || !inner || firstPaint) {
          applyText();
        } else {
          inner.classList.add("is-switching");
          ascentSwitchTimer = window.setTimeout(applyText, 150);
        }
      }
      compBars.forEach((bar, idx) => {
        const lit = reduced || idx < reachedCount;
        if (bar.classList.contains("is-lit") !== lit) bar.classList.toggle("is-lit", lit);
      });
      compEl.style.setProperty("--tl-comp-p", (reachedCount / compData.length).toFixed(4));
    }
  }

  /* -------------------------------------------------------------- peaks -- */
  function paintPeaks() {
    const live = !reduceQuery.matches && root.classList.contains("sc-ready");
    const summit = peaks.length ? peaks[peaks.length - 1].target : 2023;
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const scrollRatio = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
    const liveAltitude = reduceQuery.matches ? summit : Math.round(scrollRatio * summit);

    let highestClimbed = -1;
    peaks.forEach((peak, idx) => {
      let p = 1;
      if (live && peak.act) {
        // Sama persis dengan CSS bar: scaleX(clamp(0, --sc-p * 1.35, 1)).
        const raw = parseFloat(peak.act.style.getPropertyValue("--sc-p"));
        if (Number.isFinite(raw)) p = clamp(raw * 1.35, 0, 1);
      }
      const value = Math.round(peak.target * p);
      if (value !== peak.value) {
        peak.value = value;
        peak.num.textContent = fmt.format(value);
      }
      const climbed = liveAltitude >= peak.target;
      if (climbed) highestClimbed = idx;
      if (peak.row) {
        peak.row.classList.toggle("is-climbed", climbed);
      }
    });

    peaks.forEach((peak, idx) => {
      const selected = idx === selectedPeakIdx || !!peak.row?.classList.contains("is-selected");
      const previewed = idx === previewPeakIdx;
      if (peak.row) {
        peak.row.classList.toggle("is-current-peak", idx === highestClimbed);
        peak.row.classList.toggle("is-preview", previewed);
      }
      const pt = ridgePts[idx];
      if (pt) {
        pt.classList.toggle("is-lit", idx <= highestClimbed || selected || previewed);
        pt.classList.toggle("is-current", idx === highestClimbed || selected);
        pt.classList.toggle("is-preview", previewed);
      }
    });

    // Titik pendaki berjalan di sepanjang punggungan SVG mengikuti ketinggian
    // altimeter halaman (0 mdpl di basecamp kiri -> 2.023 mdpl di puncak).
    if (ridgeHiker && ridgeLine && ridgeLen > 0) {
      const ratio = clamp(liveAltitude / Math.max(summit, 1), 0, 1);
      hikerRatio = ratio;
      try {
        const pt = ridgeLine.getPointAtLength(ratio * ridgeLen);
        ridgeHiker.setAttribute("transform", `translate(${pt.x.toFixed(2)} ${pt.y.toFixed(2)})`);
      } catch (_) { /* SVG belum terukur: biarkan posisi awal. */ }
    }
  }

  /* ------------------------------------------------------------- chrome -- */
  function paintChrome() {
    if (!chromeHeads.length) return;
    if (reduceQuery.matches || !root.classList.contains("sc-ready") || !chromeHeader) {
      chromeHeads.forEach((el) => el.classList.remove("is-under-chrome"));
      return;
    }
    const headerRect = chromeHeader.getBoundingClientRect();
    const headerBottom = headerRect.bottom;
    const headerH = Math.round(headerRect.height);
    if (headerH > 0 && root.style.getPropertyValue("--ra-header-h") !== headerH + "px") {
      root.style.setProperty("--ra-header-h", headerH + "px");
    }
    chromeHeads.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // Abaikan judul yang belum masuk layar agar tidak mengubah state awal.
      if (rect.top > (window.innerHeight || 1)) {
        el.classList.remove("is-under-chrome");
        return;
      }
      const o = clamp((rect.top - headerBottom) / 26, 0, 1);
      if (o < 1) {
        el.style.setProperty("--ra-chrome-o", o.toFixed(3));
        el.classList.add("is-under-chrome");
      } else {
        el.classList.remove("is-under-chrome");
      }
    });
  }

  /* -------------------------------------------------------------- depth -- */
  function paintDepth() {
    const reduced = reduceQuery.matches || !root.classList.contains("sc-ready");

    if (heroSection) {
      if (reduced) {
        heroSection.style.setProperty("--ra-hero-p", "0");
        heroSection.style.setProperty("--ra-hero-mx", "0");
        heroSection.style.setProperty("--ra-hero-my", "0");
      } else {
        // flow act sudah punya --sc-p > 0 saat halaman baru dibuka; untuk hero
        // kita pakai seberapa jauh hero telah meninggalkan tepi atas viewport
        // supaya tampilan awal (scrollY = 0) benar-benar netral (0).
        const rect = heroSection.getBoundingClientRect();
        const hp = clamp(-rect.top / Math.max(rect.height * 0.75, 1), 0, 1);
        heroSection.style.setProperty("--ra-hero-p", hp.toFixed(4));
        // Kedalaman pointer multi-bidang: --sc-mx/--sc-my (0..1) dari engine
        // diubah ke -1..1 supaya tiap bidang bergerak berlawanan/searah dengan
        // amplitudo berbeda di CSS.
        const mx = parseFloat(heroSection.style.getPropertyValue("--sc-mx"));
        const my = parseFloat(heroSection.style.getPropertyValue("--sc-my"));
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        heroSection.style.setProperty("--ra-hero-mx", finePointer && Number.isFinite(mx) ? (mx - 0.5) * 2 : 0);
        heroSection.style.setProperty("--ra-hero-my", finePointer && Number.isFinite(my) ? (my - 0.5) * 2 : 0);
      }
    }

    if (aboutSection) {
      if (reduced) {
        aboutSection.style.setProperty("--ra-about-p", "1");
      } else {
        const raw = parseFloat(aboutSection.style.getPropertyValue("--sc-p"));
        aboutSection.style.setProperty("--ra-about-p", Number.isFinite(raw) ? clamp(raw, 0, 1).toFixed(4) : "0.5");
      }
    }

    if (projectsSection) {
      if (reduced) {
        projectsSection.style.setProperty("--ra-proj-p", "0.5");
      } else {
        const raw = parseFloat(projectsSection.style.getPropertyValue("--sc-p"));
        projectsSection.style.setProperty("--ra-proj-p", Number.isFinite(raw) ? clamp(raw, 0, 1).toFixed(4) : "0.5");
      }
    }

    if (projectCards.length) {
      const vh = window.innerHeight || 1;
      projectCards.forEach((card, idx) => {
        if (reduced || card.hidden) {
          card.style.setProperty("--ra-card-in", "1");
          return;
        }
        const r = card.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 160) return;
        // Setiap kartu naik & melandai dari rotateX kecil saat memasuki 88%→48%
        // tinggi viewport, dengan jeda kecil per kolom supaya terasa berlapis.
        const colDelay = (idx % 2) * 0.08;
        const t = smooth(clamp((vh * 0.9 - r.top) / (vh * 0.42) - colDelay, 0, 1));
        card.style.setProperty("--ra-card-in", t.toFixed(4));
      });
    }

    if (ridgeWrap) {
      let p = 1;
      if (!reduced && twoColAct) {
        const raw = parseFloat(twoColAct.style.getPropertyValue("--sc-p"));
        if (Number.isFinite(raw)) p = clamp(raw * 1.35, 0, 1);
      }
      ridgeProgress = p;
      ridgeWrap.style.setProperty("--ra-ridge-p", p.toFixed(4));
    }

    if (focusItems.length) {
      // Lencana menyala saat barisnya sendiri melewati garis baca (80% layar),
      // bukan menunggu progres seluruh kartu yang bisa tertinggal redup.
      const readLine = (window.innerHeight || 1) * 0.8;
      focusItems.forEach((item) => {
        const lit = reduced || item.getBoundingClientRect().top <= readLine;
        if (item.classList.contains("is-lit-step") !== lit) {
          item.classList.toggle("is-lit-step", lit);
        }
      });
    }

    if (summitCard && contactSection) {
      const vh = window.innerHeight || 1;
      const rect = contactSection.getBoundingClientRect();
      const arrived = reduced || rect.top <= vh * 0.78;
      atSummit = arrived;
      summitCard.classList.toggle("is-at-summit", arrived);
      const draw = reduced ? 1 : clamp((vh * 0.92 - rect.top) / (vh * 0.45), 0, 1);
      summitCard.style.setProperty("--cs-p", draw.toFixed(4));
    }
  }

  /* --------------------------------------------------------------- loop -- */
  function signature() {
    // Engine melerp --sc-p setelah scroll berhenti; ikuti sampai diam.
    let s = String(window.scrollY) + "|" + (window.innerHeight || 0);
    for (let i = 0; i < peaks.length; i++) {
      if (peaks[i].act) s += "|" + peaks[i].act.style.getPropertyValue("--sc-p");
    }
    if (heroSection) {
      s += "|" + heroSection.style.getPropertyValue("--sc-p") +
        "|" + heroSection.style.getPropertyValue("--sc-mx") +
        "|" + heroSection.style.getPropertyValue("--sc-my");
    }
    if (aboutSection) s += "|" + aboutSection.style.getPropertyValue("--sc-p");
    if (projectsSection) s += "|" + projectsSection.style.getPropertyValue("--sc-p");
    for (let i = 0; i < projectCards.length; i++) {
      if (!projectCards[i].hidden) s += "|" + projectCards[i].getBoundingClientRect().top.toFixed(1);
    }
    if (twoColAct) s += "|" + twoColAct.style.getPropertyValue("--sc-p");
    if (ascentSection) s += "|" + ascentSection.style.getPropertyValue("--sc-p");
    if (ascentGust > 0.02) s += "|g" + ascentGust.toFixed(2);
    // Lanjutkan loop sampai kecepatan benar-benar 0 walau pita di luar layar,
    // supaya tidak ada sisa kecepatan basi saat pengguna mulai menggulir lagi.
    if (bandVelo !== 0) s += "|v" + bandVelo.toFixed(1);
    s += `|f${flowValue.toFixed(2)}:${leanValue.toFixed(2)}:${selectedPeakIdx}:${previewPeakIdx}`;
    return s;
  }

  function syncViewportWidth() {
    const vw = document.documentElement.clientWidth || window.innerWidth || 0;
    if (vw > 0) root.style.setProperty("--ra-vw", vw + "px");
  }

  function frame() {
    raf = 0;
    // Saat kedua pita berada di luar layar, bandTick berhenti; tetap luruhkan
    // bandVelo di sini agar embusan #ascent tidak membaca kecepatan basi.
    if (!bandRaf && bandVelo !== 0) {
      bandVelo *= 0.85;
      if (Math.abs(bandVelo) < 0.05) bandVelo = 0;
    }
    paintFlow();
    paintGround();
    paintTrail();
    paintPeaks();
    paintAscent();
    paintDepth();
    paintChrome();
    syncNavGlider();
    const sig = signature();
    idleFrames = sig === lastSignature ? idleFrames + 1 : 0;
    lastSignature = sig;
    if (idleFrames < 12 && !document.hidden) raf = requestAnimationFrame(frame);
  }

  function kick() {
    idleFrames = 0;
    if (!raf) raf = requestAnimationFrame(frame);
  }

  function refresh() {
    collect();
    moveFilterPill(true);
    kick();
  }

  function boot() {
    syncViewportWidth();
    collect();
    setupNavGlider();
    bandLastScroll = window.scrollY || window.pageYOffset || 0;
    // Warna pertama dipasang sinkron supaya tidak ada kedip warna.
    paintFlow();
    paintGround();
    paintTrail();
    paintPeaks();
    paintAscent();
    paintDepth();
    paintChrome();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("scroll", trackVelocity, { passive: true });
    window.addEventListener("resize", () => {
      syncViewportWidth();
      measureHeroGradient();
      measureBands();
      sampleAscentPath();
      if (!pillAnim) moveFilterPill(false);
      if (!navGliderAnim) moveNavGlider(false);
      kick();
    });
    window.addEventListener("load", () => { measureHeroGradient(); moveFilterPill(false); moveNavGlider(false); kick(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measureHeroGradient(); moveFilterPill(false); moveNavGlider(false); kick(); });
    window.addEventListener("portfolio:layout", refresh);
    window.addEventListener("altimeter:change", kick);
    reduceQuery.addEventListener("change", () => {
      if (reduceQuery.matches) {
        bandVelo = 0;
        if (pillAnim) { pillAnim.cancel(); pillAnim = null; }
        if (navGliderAnim) { navGliderAnim.cancel(); navGliderAnim = null; }
        moveFilterPill(false);
        moveNavGlider(false);
      }
      if (reduceQuery.matches && typingVisualEl && previewBodyEl) {
        clearInterval(typeTimer);
        typeTimer = 0;
        typingVisualEl.textContent = previewBodyEl.textContent;
        typingVisualEl.classList.remove("is-typing");
        previewBoxEl?.classList.remove("is-typing");
      }
      const cmdBox = document.querySelector("#christy .cmd-box");
      if (cmdBox && typeof cmdBox._cmdSyncDemo === "function") cmdBox._cmdSyncDemo();
      kick();
      ensureBandLoop();
    });
    darkQuery.addEventListener("change", kick);
    document.addEventListener("visibilitychange", () => {
      const cmdBox = document.querySelector("#christy .cmd-box");
      if (cmdBox && typeof cmdBox._cmdSyncDemo === "function") cmdBox._cmdSyncDemo();
      if (!document.hidden) { kick(); ensureBandLoop(); }
    });
    // Tema manual (tombol bulan/matahari) mengganti atribut data-theme.
    new MutationObserver(kick).observe(root, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });
    kick();
  }

  window.PortfolioLiving = {
    refresh,
    getState: () => ({
      grounds: grounds.length,
      ground: root.style.getPropertyValue("--ra-ground"),
      trail: trail ? Number(trail.style.getPropertyValue("--trail-p")) : null,
      reached: trailItems.filter((item) => item.classList.contains("is-reached")).length,
      peaks: peaks.map((peak) => peak.value),
      climbedPeaks: peaks.filter((peak) => peak.row?.classList.contains("is-climbed")).length,
      litSteps: focusItems.filter((item) => item.classList.contains("is-lit-step")).length,
      ridgeProgress,
      hikerRatio,
      ridgeLit: ridgePts.filter((pt) => pt.classList.contains("is-lit")).length,
      underChrome: chromeHeads.filter((el) => el.classList.contains("is-under-chrome")).length,
      activeCommand,
      commandPreview: previewBodyEl ? previewBodyEl.textContent : "",
      commandAutoDemo: cmdDemoActive,
      heroMx: heroSection ? Number(heroSection.style.getPropertyValue("--ra-hero-mx") || 0) : 0,
      heroMy: heroSection ? Number(heroSection.style.getPropertyValue("--ra-hero-my") || 0) : 0,
      companionIndex: compIndex,
      companionTitle: compTitle ? compTitle.textContent : "",
      companionLit: compBars.filter((bar) => bar.classList.contains("is-lit")).length,
      atSummit,
      ascentProgress: Number(ascentP.toFixed(4)),
      ascentAlt,
      ascentCamp: ascentCampName,
      ascentLit: ascentPts.filter((pt) => pt.classList.contains("is-lit")).length,
      ascentGust: Number(ascentGust.toFixed(3)),
      ascentDawn: Number(ascentDawn.toFixed(4)),
      viewportWidthVar: root.style.getPropertyValue("--ra-vw"),
      bands: bands.length,
      bandVelocity: Math.round(bandVelo),
      flow: Number(flowValue.toFixed(3)),
      lean: Number(leanValue.toFixed(3)),
      selectedPeak: selectedPeakIdx,
      previewPeak: previewPeakIdx,
      filterPill: {
        ready: pillEl?.dataset.ready === "1",
        x: Math.round(pillEl?._x ?? 0),
        width: Math.round(pillEl?._w ?? 0),
        animating: !!pillAnim,
      },
      navGlider: {
        ready: navGliderEl?.dataset.ready === "1",
        visible: !!navEl?.classList.contains("nav-glider-on"),
        hash: activeNavHash,
        x: Math.round(navGliderEl?._x ?? 0),
        width: Math.round(navGliderEl?._w ?? 0),
        animating: !!navGliderAnim,
      },
      musicDemo: {
        source: musicDemoAudio?.dataset.source || "",
        duration: musicDemoAudio && Number.isFinite(musicDemoAudio.duration) ? Number(musicDemoAudio.duration.toFixed(2)) : 0,
        label: musicDemoBox?.querySelector(".md-sub")?.textContent || "",
      },
    }),
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
