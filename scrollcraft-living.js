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
  let hikingCard = null;
  let peakEntryP = 1;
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
  let cardLayoutDirty = true;
  let cardHiddenObserver = null;
  let cardResizeObserver = null;
  const cardLayoutCache = new Map();
  let musicProjectCard = null;
  let musicProjectEq = null;
  let musicProjectBars = [];
  let cmdDemoTimer = 0;
  let cmdDemoIndex = 0;
  let cmdDemoVisible = false;
  let cmdUserHoldUntil = 0;
  let cmdDemoObserver = null;
  let cmdDemoActive = false;
  let chromeHeader = null;
  let headerNight = false;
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
  let compArtName = null;
  let compTagsEl = null;
  let compLinkEl = null;
  let compStepEl = null;
  let compResetEl = null;
  let compInnerEl = null;
  let compSwitchTimer = 0;
  let compManualRendered = false;
  let tlManualIdx = -1;
  let tlPreviewIdx = -1;
  let tlAnchorY = 0;
  let tlSelectedAt = 0;
  let tlUserScrollIntent = false;
  let tlExplorerBound = false;
  const TL_RELEASE_PX = 80;
  const TL_RELEASE_GRACE_MS = 350;
  let contactSection = null;
  let summitCard = null;
  let atSummit = false;
  let atBasecamp = false;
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

  // Jejak kunjungan nyata (approved-collection §5 & feel.md §4): hanya dicatat
  // dari tindakan pengunjung sendiri (klik/filter/keyboard/audio/gulir #ascent),
  // tidak pernah dari auto-demo terminal, lalu dibawa ke kartu Basecamp & CTA.
  let maxClimbedAlt = 0;
  let userSelectedCommand = "";
  let userPlayedDemo = false;
  let activeProjectFilter = "";
  let activeProjectFilterLabel = "";
  let traceBoxEl = null;
  let traceListEl = null;
  let traceSignature = "";
  let contactCtaEl = null;
  let contactCtaNoteEl = null;
  let baseWaUrl = null;
  let baseWaText = "";
  let baseCtaNote = "";
  let traceBound = false;

  // Catatan lapangan dwell (#ascent): muncul hanya setelah pengunjung berhenti
  // menggulir di dalam babak pendakian (~850 ms), dihitung dari TEKS.hiking.peaks.
  let ascentCampCol = null;
  let ascentFieldNote = null;
  let ascentDwellTimer = 0;
  let ascentDwellAlt = -1;
  let ascentDwellIdx = -2;
  let ascentDwellOn = false;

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

    const selectRow = (row, byUser) => {
      const key = row.querySelector(".cmd-key")?.textContent.trim() || "";
      if (byUser && key && userSelectedCommand !== key) {
        userSelectedCommand = key;
        syncVisitorTrace();
      }
      if (row === currentRowEl) return;
      currentRowEl = row;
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
        selectRow(row, true);
      });
      row.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") {
          holdForUser();
          selectRow(row, false);
        }
      });
      row.addEventListener("focus", holdForUser);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          holdForUser();
          selectRow(row, true);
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
  let lastBandKickVelo = 0;
  let lastFrameNow = 0;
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
    const dtMs = bandLast ? Math.min(120, now - bandLast) : 16.67;
    bandLast = now;
    const dt = dtMs / 16.67;

    bandVelo *= Math.pow(0.88, dt);
    if (Math.abs(bandVelo) < 0.05) bandVelo = 0;
    // v3.15.40: bandTick berjalan terus saat pita terlihat, sedangkan frame()
    // boleh tidur. Bangunkan frame() hanya saat bandVelo masih berubah nyata
    // atau baru mencapai nol — agar momentum (--ra-flow/--ra-lean) tidak pernah
    // membeku di nilai non-nol dan rAF tetap tidur saat pita diam.
    if (Math.abs(bandVelo - lastBandKickVelo) >= 0.05 || (bandVelo === 0 && lastBandKickVelo !== 0)) {
      lastBandKickVelo = bandVelo;
      kick();
    }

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
    setAscentDwell(false);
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

  /* ------------------------------------------- jejak kunjungan & CTA hidup -- */
  // approved-collection §5: pilihan pengunjung dibawa sampai ke penutup, bukan
  // direset menjadi CTA generik. Hanya tindakan nyata pengunjung yang dicatat;
  // tanpa interaksi, kartu Basecamp & tautan WhatsApp tetap seperti semula.
  function peakNameAt(idx) {
    const pk = peaks[idx];
    return pk?.row?.querySelector(".peak-name")?.textContent.trim() || "";
  }

  function campNameForAlt(alt) {
    let idx = -1;
    peaks.forEach((pk, i) => { if (alt >= pk.target) idx = i; });
    if (idx < 0) return "Basecamp";
    const name = peakNameAt(idx) || "Puncak";
    return idx === peaks.length - 1 && alt >= peaks[idx].target - 8 ? "Puncak " + name : name;
  }

  function syncVisitorTrace() {
    const summit = peaks.length ? peaks[peaks.length - 1].target : 2023;
    const items = [];
    if (selectedPeakIdx >= 0 && peaks[selectedPeakIdx]) {
      items.push("Puncak disorot: " + (peakNameAt(selectedPeakIdx) || "Puncak") + " · " + fmt.format(peaks[selectedPeakIdx].target) + " mdpl");
    } else if (maxClimbedAlt > 0) {
      items.push("Pendakian: " + campNameForAlt(maxClimbedAlt) + " · " + fmt.format(maxClimbedAlt) + " mdpl");
    }
    const filterActive = activeProjectFilter && activeProjectFilter !== "semua";
    if (filterActive && activeProjectFilterLabel) items.push("Filter karya: " + activeProjectFilterLabel);
    if (userSelectedCommand) items.push("Command dicoba: " + userSelectedCommand);
    if (userPlayedDemo) items.push("Audio: contoh MusicfyRik diputar");

    // Maksimal 3 chip ringkas agar kartu Basecamp tetap lapang di layar 320px.
    const shown = items.slice(0, 3);
    const sig = JSON.stringify([shown, activeProjectFilter, userSelectedCommand, userPlayedDemo, maxClimbedAlt >= summit - 8]);
    if (sig === traceSignature) return;
    traceSignature = sig;

    if (traceBoxEl && traceListEl) {
      traceBoxEl.hidden = shown.length === 0;
      traceListEl.replaceChildren();
      shown.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        traceListEl.appendChild(li);
      });
      traceListEl.scrollLeft = 0;
      syncTraceRail();
    }

    if (!contactCtaEl || !baseWaUrl) return;
    const summitHit = maxClimbedAlt >= summit - 8 || (selectedPeakIdx >= 0 && selectedPeakIdx === peaks.length - 1);
    let interest = "";
    let note = "";
    if (activeProjectFilter === "bot") {
      interest = " Saya tertarik diskusi soal bot WhatsApp (Christy MD).";
      note = "Diskusi bot WhatsApp · balasan paling cepat";
    } else if (activeProjectFilter === "3d") {
      interest = " Saya tertarik diskusi soal website 3D & interaktif.";
      note = "Diskusi web 3D & interaktif · balasan paling cepat";
    } else if (activeProjectFilter === "web") {
      interest = " Saya tertarik diskusi soal proyek website.";
      note = "Diskusi proyek website · balasan paling cepat";
    } else if (userSelectedCommand) {
      interest = " Saya tertarik diskusi soal bot WhatsApp (Christy MD).";
      note = "Diskusi bot WhatsApp · balasan paling cepat";
    } else if (userPlayedDemo) {
      interest = " Saya tertarik diskusi soal proyek website seperti MusicfyRik.";
      note = "Diskusi proyek website · balasan paling cepat";
    }

    if (!interest && !summitHit) {
      contactCtaEl.href = baseWaUrl.href;
      if (contactCtaNoteEl) contactCtaNoteEl.textContent = baseCtaNote;
      return;
    }

    let msg = baseWaText.trim();
    if (msg && !/[.!?]$/.test(msg)) msg += ".";
    msg += interest;
    if (summitHit) msg += " Pesan setelah mendaki sampai " + fmt.format(summit) + " mdpl di portfolio kamu.";
    contactCtaEl.href = baseWaUrl.origin + baseWaUrl.pathname + "?text=" + encodeURIComponent(msg);
    if (contactCtaNoteEl) contactCtaNoteEl.textContent = note || baseCtaNote;
  }

  // v3.15.40: rel chip jejak kunjungan selalu satu baris dengan tinggi tetap
  // (59px border-box + 12px margin = 71px). Saat chip melebihi lebar kartu Basecamp,
  // rel bisa digulir horizontal (sentuh, trackpad, Shift+roda, atau panah
  // keyboard lewat tabindex=0) dengan petunjuk pudar di tepi kanan — tanpa
  // pernah mengubah tinggi dokumen saat pendakian atau klik filter.
  function syncTraceRail() {
    if (!traceListEl || !traceListEl.isConnected) return;
    const scrollable = traceListEl.scrollWidth > traceListEl.clientWidth + 2;
    const atEnd = !scrollable || traceListEl.scrollLeft + traceListEl.clientWidth >= traceListEl.scrollWidth - 2;
    traceListEl.classList.toggle("is-scrollable", scrollable);
    traceListEl.classList.toggle("is-at-end", atEnd);
    if (scrollable) {
      if (traceListEl.getAttribute("tabindex") !== "0") traceListEl.setAttribute("tabindex", "0");
    } else if (traceListEl.hasAttribute("tabindex")) {
      traceListEl.removeAttribute("tabindex");
    }
  }

  function setupVisitorTrace() {
    if (!traceBoxEl && summitCard) {
      const ridge = summitCard.querySelector(".cs-ridge");
      const anchor = summitCard.querySelector(".cs-revisit") || summitCard.querySelector(".cs-foot");
      if (ridge && ridge.parentElement === summitCard) {
        traceBoxEl = document.createElement("div");
        traceBoxEl.className = "cs-trace";
        traceBoxEl.hidden = true;
        const label = document.createElement("span");
        label.className = "cs-trace-label";
        label.textContent = "Jejakmu di halaman ini";
        traceListEl = document.createElement("ul");
        traceListEl.className = "cs-trace-list";
        traceListEl.setAttribute("aria-label", "Ringkasan interaksi kamu selama menjelajah portfolio");
        traceListEl.addEventListener("scroll", syncTraceRail, { passive: true });
        traceBoxEl.append(label, traceListEl);
        summitCard.insertBefore(traceBoxEl, anchor || null);
      }
    }

    if (!contactCtaEl) {
      contactCtaEl = document.querySelector("#contact .contact-cta");
      contactCtaNoteEl = contactCtaEl ? contactCtaEl.querySelector(".contact-cta-text small") : null;
      if (contactCtaEl) {
        baseWaUrl = new URL(contactCtaEl.getAttribute("href"), window.location.href);
        baseWaText = baseWaUrl.searchParams.get("text") || "";
        baseCtaNote = contactCtaNoteEl ? contactCtaNoteEl.textContent : "";
      }
    }

    if (!traceBound && projectsSection) {
      traceBound = true;
      const bar = projectsSection.querySelector(".filter-buttons");
      if (bar) {
        bar.addEventListener("click", (event) => {
          const btn = event.target.closest(".filter-btn");
          if (!btn) return;
          activeProjectFilter = btn.getAttribute("data-filter") || "";
          activeProjectFilterLabel = btn.textContent.trim();
          syncVisitorTrace();
        });
      }
    }
    syncVisitorTrace();
  }

  /* ------------------------------------- catatan lapangan dwell (#ascent) -- */
  // feel.md §4 (dwell-triggered detail): berhenti sejenak di punggungan
  // menampilkan catatan kecil yang dihitung dari selisih ketinggian puncak asli.
  // Selama pengunjung menggulir, catatan langsung menyingkir agar tidak ramai.
  function fieldNoteFor(idx) {
    if (!peaks.length) return "";
    if (idx < 0) return "Menuju " + peakNameAt(0) + " · " + fmt.format(peaks[0].target) + " mdpl";
    const cur = peaks[idx];
    if (idx === peaks.length - 1) return "Puncak tertinggi · " + fmt.format(cur.target) + " mdpl";
    if (idx === 0) return "Puncak pertama · " + fmt.format(cur.target) + " mdpl";
    const prev = peaks[idx - 1];
    return "+" + fmt.format(cur.target - prev.target) + " mdpl dari " + peakNameAt(idx - 1) + " · " + fmt.format(cur.target) + " mdpl";
  }

  function setAscentDwell(on, idx) {
    if (!ascentFieldNote || !ascentCampCol) return;
    if (on && typeof idx === "number") {
      const text = fieldNoteFor(idx);
      if (ascentFieldNote.textContent !== text) ascentFieldNote.textContent = text;
    }
    const next = !!on && !!ascentFieldNote.textContent;
    if (next === ascentDwellOn) return;
    ascentDwellOn = next;
    ascentCampCol.classList.toggle("is-dwelling", next);
  }

  function setupAscentDwell() {
    if (ascentCampCol && ascentCampCol.isConnected) return;
    if (!ascentStage) return;
    const camp = ascentStage.querySelector(".ascent__camp");
    if (!camp || !camp.parentElement) return;
    const col = document.createElement("span");
    col.className = "ascent__camp-col";
    camp.parentElement.insertBefore(col, camp);
    col.appendChild(camp);
    const note = document.createElement("span");
    note.className = "ascent__field-note";
    note.setAttribute("aria-hidden", "true");
    col.appendChild(note);
    ascentCampCol = col;
    ascentFieldNote = note;
  }

  /* --------------------------------------------------------- jam WITA -- */
  let clockTimer = 0;
  let summitSkyPhase = "";

  function setupSummitClock() {
    const summit = document.querySelector(".contact-summit");
    if (!summit || summit.querySelector(".cs-clock")) return;
    const note = summit.querySelector(".cs-note");
    if (!note || !note.parentElement) return;

    const el = document.createElement("span");
    el.className = "cs-clock";
    el.setAttribute("aria-hidden", "true");

    // Catatan kaki basecamp: keterangan di kiri, stempel waktu hidup di kanan.
    const summitBody = note.parentElement;
    const foot = document.createElement("div");
    foot.className = "cs-foot";
    summitBody.insertBefore(foot, note);
    foot.append(note, el);

    // Tombol kembali ke puncak: menutup lingkaran perjalanan dari Basecamp
    // menuju fajar 2.023 mdpl tanpa mengubah HTML statis hasil prerender SEO.
    if (!summitBody.querySelector(".cs-revisit")) {
      const revisit = document.createElement("button");
      revisit.type = "button";
      revisit.className = "cs-revisit";
      revisit.innerHTML = '<span class="cs-revisit-arrow" aria-hidden="true">↗</span><span>Kunjungi puncak 2.023 mdpl</span>';
      revisit.setAttribute("aria-label", "Gulir kembali ke puncak Telaga Angin 2.023 mdpl pada babak pendakian");
      revisit.addEventListener("click", () => {
        if (!ascentSection) return;
        const vh = window.innerHeight || 1;
        const travel = ascentSection.offsetHeight - vh;
        const top = ascentSection.getBoundingClientRect().top + window.scrollY;
        const target = travel > 24 ? top + travel : top;
        window.scrollTo({ top: target, behavior: reduceQuery.matches ? "auto" : "smooth" });
        kick();
      });
      summitBody.insertBefore(revisit, foot);
    }

    let format;
    let hourFormat;
    try {
      format = new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Makassar",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      hourFormat = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Makassar",
        hour: "numeric",
        hour12: false,
      });
    } catch (_) {
      format = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" });
      hourFormat = new Intl.DateTimeFormat("en-US", { hour: "numeric", hour12: false });
    }

    // Fase langit Basecamp mengikuti jam WITA asli dan diperbarui pada tick
    // jam yang sudah ada (nol rAF / nol interval tambahan).
    const phaseLabel = { dawn: "fajar", day: "terang", dusk: "senja", night: "malam" };
    const phaseForHour = (h) => {
      if (h >= 5 && h < 8) return "dawn";
      if (h >= 8 && h < 16) return "day";
      if (h >= 16 && h < 19) return "dusk";
      return "night";
    };

    const paintClock = () => {
      const now = new Date();
      el.textContent = "WITA " + format.format(now).replace(/\./g, ":");
      let hour = now.getHours();
      try { hour = Number(hourFormat.format(now)); } catch (_) {}
      if (!Number.isFinite(hour)) hour = now.getHours();
      const phase = phaseForHour(((Math.floor(hour) % 24) + 24) % 24);
      if (phase !== summitSkyPhase) {
        summitSkyPhase = phase;
        summit.dataset.skyPhase = phase;
        el.title = "Waktu Indonesia Tengah · langit " + phaseLabel[phase];
      }
    };
    paintClock();
    if (!clockTimer) clockTimer = window.setInterval(paintClock, 1000);
  }

  /* ------------------------------------------------- mini-player audio -- */
  // Contoh audio dari proyek MusicfyRik. Pemutar tidak pernah autoplay:
  // suara hanya keluar setelah tombol ditekan, dan selalu bisa dihentikan.
  const MUSIC_DEMO = {
    // Streaming langsung dari MusicfyRik >= 3.15.34 (rikimusicfy.vercel.app):
    // /api/demo melayani bundled m4a dengan HTTP 206 Range + CORS terbatas ke
    // protofolioriki.my.id, pratinjau GitHub Pages, dan loopback dev lokal.
    // Bila jaringan/endpoint menolak, handler error otomatis jatuh ke cuplikan
    // lokal satu-origin di bawah tanpa autoplay dan tanpa memutus pemutaran.
    streams: ["https://rikimusicfy.vercel.app/api/demo"],
    // Cadangan satu-origin (aman CORS & Web Audio) bila stream tidak tersedia.
    fallback: "assets/audio/musicfyrik-demo.mp3",
    app: "https://rikimusicfy.vercel.app",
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
      '<div class="md-eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
      '<input class="md-seek" type="range" min="0" max="1000" step="1" value="0" aria-label="Posisi audio contoh">' +
      '<span class="md-time" aria-hidden="true">0:00</span>' +
      '<div class="md-links">' +
        '<a class="md-link md-link--room" href="experience" aria-label="Buka pengalaman scroll MusicfyRik">Ruang dengar <span aria-hidden="true">→</span></a>' +
        '<a class="md-link md-link--app" target="_blank" rel="noopener noreferrer">Buka app <span aria-hidden="true">↗</span></a>' +
      '</div>';

    const punyaStream = MUSIC_DEMO.streams.length > 0;
    const audio = document.createElement("audio");
    audio.preload = "none";
    audio.crossOrigin = "anonymous";
    audio.src = punyaStream ? MUSIC_DEMO.streams[0] : MUSIC_DEMO.fallback;
    audio.dataset.source = punyaStream ? "stream" : "fallback";
    box.append(audio);
    anchor.insertAdjacentElement("afterend", box);
    musicDemoBox = box;
    musicDemoAudio = audio;

    box.querySelector(".md-title").textContent = MUSIC_DEMO.title;
    box.querySelector(".md-sub").textContent = punyaStream
      ? labelSumber(MUSIC_DEMO.streams[0])
      : MUSIC_DEMO.subFallback;
    const link = box.querySelector(".md-link--app");
    link.href = MUSIC_DEMO.app;

    const btn = box.querySelector(".md-btn");
    const seek = box.querySelector(".md-seek");
    const time = box.querySelector(".md-time");
    const subEl = box.querySelector(".md-sub");
    const eqBars = Array.from(box.querySelectorAll(".md-eq i"));
    let audioCtx = null;
    let analyser = null;
    let freqData = null;
    let spectrumRaf = 0;
    let failed = false;

    // Endpoint streaming bisa gagal (jaringan, blokir, atau belum tayang).
    // Urutannya: sumber streaming berikutnya → berkas lokal. Masing-masing
    // dicoba sekali, supaya pemutar tidak pernah berputar tanpa suara.
    let indeksSumber = 0;
    let pakaiBerkasLokal = !punyaStream;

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

    // Visualizer memakai energi frekuensi audio sungguhan. Bila Web Audio
    // tidak tersedia, equalizer kembali ke animasi CSS dekoratif tanpa suara
    // atau kontrol yang terpengaruh. Loop berhenti total saat pause/reduced motion.
    const clearSpectrum = () => {
      if (spectrumRaf) window.cancelAnimationFrame(spectrumRaf);
      spectrumRaf = 0;
      box.classList.remove("is-spectrum");
      box.style.setProperty("--md-level", "0");
      eqBars.forEach((bar) => bar.style.removeProperty("transform"));
      if (musicProjectCard) {
        musicProjectCard.classList.remove("is-sounding");
        musicProjectCard.style.setProperty("--ra-md-level", "0");
        musicProjectCard.style.setProperty("--ra-bass-level", "0");
        musicProjectCard.style.setProperty("--ra-treble-level", "0");
      }
      musicProjectBars.forEach((bar) => bar.style.removeProperty("transform"));
    };

    const bandHeights = (count) => {
      const out = new Array(count);
      for (let index = 0; index < count; index += 1) {
        const start = Math.floor((index * freqData.length) / count);
        const end = Math.max(start + 1, Math.floor(((index + 1) * freqData.length) / count));
        let energy = 0;
        for (let i = start; i < end && i < freqData.length; i += 1) energy += freqData[i];
        const level = energy / Math.max(1, Math.min(end, freqData.length) - start) / 255;
        out[index] = { level, height: 0.2 + Math.pow(level, 0.68) * 0.8 };
      }
      return out;
    };

    const averageBins = (start, end) => {
      let total = 0;
      let count = 0;
      for (let index = start; index < end && index < freqData.length; index += 1) {
        total += freqData[index];
        count += 1;
      }
      return count ? total / count / 255 : 0;
    };

    const paintSpectrum = () => {
      spectrumRaf = 0;
      if (!analyser || !freqData || audio.paused || audio.ended || reduceQuery.matches || document.hidden) {
        clearSpectrum();
        return;
      }
      analyser.getByteFrequencyData(freqData);
      // Kanal rendah, tengah, dan tinggi mengikuti rentang yang sama dengan
      // ruang dengar /experience/, tanpa loop analyser tambahan.
      const bassLevel = averageBins(0, 6);
      const trebleLevel = averageBins(28, freqData.length);
      const heights = bandHeights(eqBars.length);
      let sum = 0;
      eqBars.forEach((bar, index) => {
        sum += heights[index].level;
        bar.style.transform = `scaleY(${heights[index].height.toFixed(3)})`;
      });
      const avg = sum / Math.max(1, eqBars.length);
      box.style.setProperty("--md-level", avg.toFixed(3));
      if (musicProjectCard && musicProjectEq && musicProjectBars.length) {
        musicProjectCard.classList.add("is-sounding");
        musicProjectCard.style.setProperty("--ra-md-level", avg.toFixed(3));
        musicProjectCard.style.setProperty("--ra-bass-level", bassLevel.toFixed(3));
        musicProjectCard.style.setProperty("--ra-treble-level", trebleLevel.toFixed(3));
        const cardHeights = bandHeights(musicProjectBars.length);
        musicProjectBars.forEach((bar, index) => {
          bar.style.transform = `scaleY(${cardHeights[index].height.toFixed(3)})`;
        });
      }
      spectrumRaf = window.requestAnimationFrame(paintSpectrum);
    };

    const startSpectrum = () => {
      if (reduceQuery.matches || spectrumRaf || document.hidden) return;
      try {
        if (!audioCtx) {
          const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
          if (!AudioContextCtor) return;
          audioCtx = new AudioContextCtor();
          analyser = audioCtx.createAnalyser();
          analyser.fftSize = 128;
          analyser.smoothingTimeConstant = 0.76;
          freqData = new Uint8Array(analyser.frequencyBinCount);
          audioCtx.createMediaElementSource(audio).connect(analyser);
          analyser.connect(audioCtx.destination);
        }
        if (audioCtx.state === "suspended") {
          const resumed = audioCtx.resume();
          if (resumed && typeof resumed.catch === "function") resumed.catch(() => {});
        }
        box.classList.add("is-spectrum");
        spectrumRaf = window.requestAnimationFrame(paintSpectrum);
      } catch (_) {
        analyser = null;
        freqData = null;
        clearSpectrum();
      }
    };

    const onSpectrumMotionChange = () => {
      if (reduceQuery.matches || document.hidden) clearSpectrum();
      else if (!audio.paused && !audio.ended) startSpectrum();
    };
    if (typeof reduceQuery.addEventListener === "function") {
      reduceQuery.addEventListener("change", onSpectrumMotionChange);
    }
    document.addEventListener("visibilitychange", onSpectrumMotionChange);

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
      clearSpectrum();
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
        userPlayedDemo = true;
        syncVisitorTrace();
        audio.dataset.minta = "1";
        // v3.15.40: buat & resume AudioContext sinkron di dalam gestur klik
        // (seperti tryPlayAudio di room-living.js). Menunggu event `play` yang
        // asinkron membuat iOS Safari / WebView mobile membiarkan konteks
        // suspended sehingga spektrum kartu membaca 0 walau audio berbunyi.
        // startSpectrum() idempoten (dijaga spectrumRaf) saat `play` menyusul.
        startSpectrum();
        putar();
      } else {
        audio.dataset.minta = "0";
        audio.pause();
      }
    });

    audio.addEventListener("play", () => {
      setPlaying(true);
      startSpectrum();
    });
    audio.addEventListener("pause", () => {
      setPlaying(false);
      clearSpectrum();
    });
    audio.addEventListener("timeupdate", paintProgress);
    audio.addEventListener("loadedmetadata", paintProgress);
    audio.addEventListener("ended", () => {
      setPlaying(false);
      clearSpectrum();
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

  function paintAscent(dt = 1) {
    if (!ascentSection || !ascentStage) return;
    const settled = reduceQuery.matches || !root.classList.contains("sc-ready");
    const summit = peaks.length ? peaks[peaks.length - 1].target : 2023;
    const vh = window.innerHeight || 1;
    const aRect = ascentSection.getBoundingClientRect();
    let p = 1;
    if (!settled) {
      const raw = parseFloat(ascentSection.style.getPropertyValue("--sc-p"));
      p = Number.isFinite(raw) ? clamp(raw, 0, 1) : 0;
      // v3.15.40: --sc-p ditulis engine dengan toFixed(4); di ujung pin (mis.
      // 0.9997) Math.round(p * 2023) sempat berhenti di 2.022 mdpl / Toro Ngkilo
      // Koloi. Begitu perjalanan pin selesai, kunci tepat ke puncak 2.023 mdpl.
      if (p >= 0.9995 || (p > 0.98 && aRect.bottom <= vh + 1)) p = 1;
    }
    ascentP = p;
    const alt = settled ? summit : Math.round(p * summit);
    ascentAlt = alt;

    // Kontrol rel tidak boleh menjadi perangkap fokus/klik tak terlihat setelah
    // cue-nya menutup di ujung pin atau saat babak sudah meninggalkan viewport.
    if (ascentRail) {
      const railTab = (!settled && (p >= 0.995 || aRect.bottom < 0 || aRect.top > vh)) ? "-1" : "0";
      if (ascentRail.getAttribute("tabindex") !== railTab) ascentRail.setAttribute("tabindex", railTab);
    }

    ascentStage.style.setProperty("--ra-ascent-p", p.toFixed(4));

    // Fajar di balik Telaga Angin menguat setelah melewati Toro Ngkilo Koloi
    // (~1.050 mdpl) menuju 2.023 mdpl; embusan angin kabut membaca kecepatan
    // gulir nyata (bandVelo) lalu meluruh halus begitu pembaca berhenti.
    ascentDawn = settled ? 1 : smooth(clamp((p - 0.48) / 0.44, 0, 1));
    const rawGust = settled ? 0 : clamp(Math.abs(bandVelo) / 26, 0, 1);
    // v3.15.40: serangan instan, peluruhan berbasis dt, dan monoton (tanpa
    // osilasi 1 <-> 0.86 ketika rawGust == 1 pada kode lama `rawGust > ascentGust`).
    ascentGust = Math.max(rawGust, ascentGust * Math.pow(0.86, dt));
    if (ascentGust < 0.005) ascentGust = 0;
    ascentStage.style.setProperty("--ra-dawn", ascentDawn.toFixed(4));
    ascentStage.style.setProperty("--ra-gust", ascentGust.toFixed(3));

    // Tepikan kontrol melayang halaman (altimeter & back-top via body class)
    // begitu panggung #ascent memasuki zona baca bawah (78vh), bukan menunggu
    // pin penuh: HUD mobile naik dari tepi bawah sejak ~61vh; menunggu lebih
    // lama membuat pil menutupi angka 0 mdpl dan cincin back-top berdesakan
    // dengan Basecamp. Saat keluar, tunggu ekor panggung melewati 84vh agar
    // rail dan footer "5 PUNCAK · 2.023 MDPL" tetap bersih.
    const inAscent = !settled && aRect.top <= vh * 0.78 && aRect.bottom >= vh * 0.84;
    if (document.body.classList.contains("is-in-ascent") !== inAscent) {
      document.body.classList.toggle("is-in-ascent", inAscent);
    }

    // Catat ketinggian tertinggi yang benar-benar dicapai pengunjung di babak
    // pendakian (bukan nilai fallback saat engine belum aktif / reduced-motion).
    if (inAscent && alt > maxClimbedAlt) {
      maxClimbedAlt = alt;
      syncVisitorTrace();
    }

    // Dwell-triggered field note: di-arm ulang hanya ketika ketinggian berubah,
    // lalu menyala lewat satu setTimeout tanpa menjaga rAF tetap hidup.
    if (!inAscent || document.hidden) {
      if (ascentDwellTimer) { clearTimeout(ascentDwellTimer); ascentDwellTimer = 0; }
      ascentDwellAlt = -1;
      setAscentDwell(false);
    } else {
      const dwellKey = settled ? summit + 1 : alt;
      if (dwellKey !== ascentDwellAlt) {
        ascentDwellAlt = dwellKey;
        setAscentDwell(false);
        if (ascentDwellTimer) clearTimeout(ascentDwellTimer);
        ascentDwellTimer = setTimeout(() => {
          ascentDwellTimer = 0;
          if (document.hidden || !document.body.classList.contains("is-in-ascent")) return;
          const curAlt = reduceQuery.matches || !root.classList.contains("sc-ready") ? summit : ascentAlt;
          let idx = -1;
          peaks.forEach((pk, i) => { if (curAlt >= pk.target) idx = i; });
          setAscentDwell(true, idx);
        }, 850);
      }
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

    if (summitReached && !skySummitCelebrated) {
      skySummitCelebrated = true;
      spawnSummitShimmer();
    } else if (!summitReached && p < 0.85) {
      skySummitCelebrated = false;
    }
    syncSkyLoop();
  }

  /* -------------------------------------- langit malam, angin & fajar ----- */
  // Kanvas atmosfer #ascent: bintang & Bima Sakti muncul saat malam pendakian,
  // meteor sesekali melintas, kristal kabut terbawa kecepatan gulir (ascentGust),
  // lalu berganti percik hangat keemasan saat fajar & puncak 2.023 mdpl tercapai.
  let skyCanvas = null;
  let skyCtx = null;
  let skyStars = [];
  let skyMotes = [];
  let skyW = 0;
  let skyH = 0;
  let skyDpr = 1;
  let skyRaf = 0;
  let skyRunning = false;
  let skyVisible = false;
  let skyLast = 0;
  let skyMeteor = null;
  let skyNextMeteor = 0;
  let skySparks = [];
  let skySummitCelebrated = false;
  let skyStaticKey = "";

  function seededRand(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function setupSkyFx() {
    if (!ascentStage) return;
    if (!skyCanvas || !skyCanvas.isConnected) {
      skyCanvas = ascentStage.querySelector(".ascent__sky-fx");
      if (!skyCanvas) {
        skyCanvas = document.createElement("canvas");
        skyCanvas.className = "ascent__sky-fx";
        skyCanvas.setAttribute("aria-hidden", "true");
        const skyPlate = ascentStage.querySelector(".ascent__sky");
        if (skyPlate && skyPlate.nextSibling) ascentStage.insertBefore(skyCanvas, skyPlate.nextSibling);
        else ascentStage.appendChild(skyCanvas);
      }
      skyCtx = skyCanvas.getContext("2d");
      resizeSkyFx();
    }
  }

  function resizeSkyFx() {
    if (!skyCanvas || !skyCtx || !ascentStage) return;
    const rect = ascentStage.getBoundingClientRect();
    skyW = Math.max(1, Math.round(rect.width));
    skyH = Math.max(1, Math.round(rect.height));
    skyDpr = Math.min(window.devicePixelRatio || 1, 2);
    skyCanvas.width = Math.round(skyW * skyDpr);
    skyCanvas.height = Math.round(skyH * skyDpr);
    const rand = seededRand(2023);
    const starCount = skyW < 640 ? 60 : 105;
    skyStars = [];
    for (let i = 0; i < starCount; i++) {
      const band = i % 3 === 0;
      const bx = rand();
      const by = band ? 0.58 - bx * 0.42 + (rand() - 0.5) * 0.18 : rand() * 0.72;
      skyStars.push({
        x: bx * skyW,
        y: clamp(by, 0.02, 0.78) * skyH,
        r: band ? 0.45 + rand() * 0.65 : 0.55 + rand() * 1.15,
        phase: rand() * Math.PI * 2,
        speed: 0.6 + rand() * 1.4,
        alpha: band ? 0.22 + rand() * 0.25 : 0.45 + rand() * 0.5,
      });
    }
    const moteCount = skyW < 640 ? 20 : 34;
    skyMotes = [];
    for (let i = 0; i < moteCount; i++) {
      skyMotes.push({
        x: rand() * skyW,
        y: rand() * skyH,
        r: 0.7 + rand() * 1.5,
        depth: 0.3 + rand() * 0.7,
        phase: rand() * Math.PI * 2,
      });
    }
    skyStaticKey = "";
    paintSky(performance.now(), 16.67, true);
  }

  function spawnSummitShimmer() {
    if (reduceQuery.matches || !skyW) return;
    const rand = seededRand(Math.round(performance.now()));
    for (let i = 0; i < 20; i++) {
      skySparks.push({
        x: skyW * (0.45 + rand() * 0.45),
        y: skyH * (0.55 + rand() * 0.3),
        vx: (rand() - 0.5) * 0.9,
        vy: -0.5 - rand() * 1.1,
        age: 0,
        life: 1500 + rand() * 900,
        r: 1 + rand() * 1.6,
      });
    }
  }

  function paintSky(now, dt, staticOnly) {
    if (!skyCtx || !skyCanvas) return;
    const settled = reduceQuery.matches || !root.classList.contains("sc-ready");
    const p = settled ? 0.34 : ascentP;
    const night = settled ? 0.55
      : smooth(clamp((p - 0.04) / 0.18, 0, 1)) * (1 - smooth(clamp((p - 0.46) / 0.34, 0, 1)));
    const dawn = settled ? 0 : ascentDawn;
    const gust = staticOnly ? 0 : ascentGust;
    const t = staticOnly ? 0 : now * 0.001;

    skyCtx.setTransform(skyDpr, 0, 0, skyDpr, 0, 0);
    skyCtx.clearRect(0, 0, skyW, skyH);

    if (night > 0.01) {
      for (let i = 0; i < skyStars.length; i++) {
        const s = skyStars[i];
        const tw = staticOnly ? 0.85 : 0.62 + 0.38 * Math.sin(t * s.speed + s.phase);
        skyCtx.beginPath();
        skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        skyCtx.fillStyle = `rgba(238,242,250,${(s.alpha * tw * night).toFixed(3)})`;
        skyCtx.fill();
      }
      if (skyMeteor) {
        skyMeteor.age += dt;
        const m = skyMeteor;
        const mp = m.age / m.life;
        if (mp >= 1) skyMeteor = null;
        else {
          const mx = m.x + m.vx * m.age * 0.06;
          const my = m.y + m.vy * m.age * 0.06;
          const tail = skyCtx.createLinearGradient(mx, my, mx - m.vx * 9, my - m.vy * 9);
          tail.addColorStop(0, `rgba(246,244,238,${(0.85 * (1 - mp) * night).toFixed(3)})`);
          tail.addColorStop(1, "rgba(246,244,238,0)");
          skyCtx.strokeStyle = tail;
          skyCtx.lineWidth = 1.4;
          skyCtx.beginPath();
          skyCtx.moveTo(mx, my);
          skyCtx.lineTo(mx - m.vx * 9, my - m.vy * 9);
          skyCtx.stroke();
        }
      } else if (!staticOnly && night > 0.72 && now > skyNextMeteor) {
        skyNextMeteor = now + 7500 + Math.random() * 6500;
        skyMeteor = { x: skyW * (0.2 + Math.random() * 0.5), y: skyH * (0.08 + Math.random() * 0.18), vx: 5.5, vy: 2.4, age: 0, life: 620 };
      }
    }

    // Kristal kabut / serbuk fajar: melintas cepat saat pembaca menggulir.
    const cr = Math.round(214 + dawn * 32);
    const cg = Math.round(226 - dawn * 28);
    const cb = Math.round(240 - dawn * 114);
    for (let i = 0; i < skyMotes.length; i++) {
      const m = skyMotes[i];
      if (!staticOnly) {
        m.x += (0.14 + gust * 5.2) * m.depth * (dt / 16.67);
        m.y += (Math.sin(t * 0.6 + m.phase) * 0.12 - dawn * 0.22 * m.depth - gust * 0.18) * (dt / 16.67);
        if (m.x > skyW + 8) m.x = -8;
        if (m.y < -8) m.y = skyH + 8;
        if (m.y > skyH + 8) m.y = -8;
      }
      const a = (0.1 + 0.14 * m.depth + gust * 0.18) * (staticOnly ? 0.6 : 1);
      skyCtx.beginPath();
      if (gust > 0.12 && !staticOnly) {
        skyCtx.strokeStyle = `rgba(${cr},${cg},${cb},${(a * 0.8).toFixed(3)})`;
        skyCtx.lineWidth = m.r * 0.8;
        skyCtx.moveTo(m.x, m.y);
        skyCtx.lineTo(m.x - (4 + gust * 16) * m.depth, m.y + gust * 2);
        skyCtx.stroke();
      } else {
        skyCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        skyCtx.fillStyle = `rgba(${cr},${cg},${cb},${a.toFixed(3)})`;
        skyCtx.fill();
      }
    }

    for (let i = skySparks.length - 1; i >= 0; i--) {
      const sp = skySparks[i];
      sp.age += dt;
      if (sp.age >= sp.life || staticOnly) { skySparks.splice(i, 1); continue; }
      sp.x += sp.vx * (dt / 16.67);
      sp.y += sp.vy * (dt / 16.67);
      const spP = sp.age / sp.life;
      skyCtx.beginPath();
      skyCtx.arc(sp.x, sp.y, sp.r * (1 - spP * 0.4), 0, Math.PI * 2);
      skyCtx.fillStyle = `rgba(246,198,126,${((1 - spP) * 0.75).toFixed(3)})`;
      skyCtx.fill();
    }
  }

  function skyTick(now) {
    skyRaf = 0;
    if (!skyVisible || document.hidden || reduceQuery.matches || !ascentStage) {
      skyRunning = false;
      return;
    }
    const dt = skyLast ? clamp(now - skyLast, 8, 64) : 16.67;
    skyLast = now;
    // Sesuaikan tinggi kanvas saat tahapan berpindah dari flow ke sticky pin.
    const r = ascentStage.getBoundingClientRect();
    if (Math.abs(Math.round(r.height) - skyH) > 2 || Math.abs(Math.round(r.width) - skyW) > 2) {
      resizeSkyFx();
    }
    paintSky(now, dt, false);
    skyRaf = requestAnimationFrame(skyTick);
  }

  function syncSkyLoop() {
    if (!ascentSection || !ascentStage) return;
    setupSkyFx();
    if (!skyCtx) return;
    const vh = window.innerHeight || 1;
    const r = ascentSection.getBoundingClientRect();
    skyVisible = r.bottom > 0 && r.top < vh;
    if (reduceQuery.matches || document.hidden || !skyVisible) {
      if (skyRaf) cancelAnimationFrame(skyRaf);
      skyRaf = 0;
      skyRunning = false;
      skyMeteor = null;
      if (reduceQuery.matches && skyVisible) {
        const key = skyW + "x" + skyH;
        if (key !== skyStaticKey) {
          skyStaticKey = key;
          paintSky(0, 16.67, true);
        }
      }
      return;
    }
    if (!skyRunning) {
      skyRunning = true;
      skyLast = 0;
      skyRaf = requestAnimationFrame(skyTick);
    }
  }

  /* --------------------------------------------------------- momentum -- */
  function paintFlow(dt = 1) {
    const still = reduceQuery.matches || !root.classList.contains("sc-ready") || document.hidden;
    const targetFlow = still ? 0 : clamp(Math.abs(bandVelo) / 55, 0, 1);
    const targetLean = still ? 0 : clamp(bandVelo / 55, -1, 1);
    // v3.15.40: peluruhan momentum berbasis waktu (dt) agar settle konsisten
    // (~1.1s) di 30Hz, 60Hz, 120Hz maupun perangkat/render yang sibuk.
    const aFlow = 1 - Math.pow(targetFlow > flowValue ? 0.45 : 0.70, dt);
    const aLean = 1 - Math.pow(Math.abs(targetLean) > Math.abs(leanValue) ? 0.50 : 0.72, dt);
    flowValue += (targetFlow - flowValue) * aFlow;
    leanValue += (targetLean - leanValue) * aLean;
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
    syncVisitorTrace();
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
  // Koordinat dokumen murni (offsetTop/offsetHeight) tidak terpengaruh oleh
  // --ra-card-in (translate + rotateX), tilt ScrollCraft, maupun FLIP filter.
  // Membaca getBoundingClientRect() kartu yang sedang ditransformasi membuat
  // --ra-thumb-p mengejar posisi yang berubah oleh --ra-card-in (umpan balik /
  // jitter & hasil uji flaky). Diukur sekali per perubahan layout, bukan tiap frame.
  function measureCardLayout() {
    cardLayoutDirty = false;
    cardLayoutCache.clear();
    for (const card of projectCards) {
      if (card.hidden) continue;
      let top = 0;
      let node = card;
      while (node) {
        top += node.offsetTop || 0;
        node = node.offsetParent;
      }
      cardLayoutCache.set(card, { top, height: card.offsetHeight || 0 });
    }
  }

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
    const tlSourceItems = (window.TEKS && window.TEKS.timeline && window.TEKS.timeline.items) || [];
    compData = trailItems.map((item, idx) => {
      const src = tlSourceItems[idx] || {};
      const art = src.artifact || {};
      return {
        date: src.date || item.querySelector(".tl-date")?.textContent.trim() || "",
        title: src.title || item.querySelector(".tl-body strong")?.textContent.trim() || "",
        detail: art.note || src.detail || item.querySelector(".tl-detail, .tl-body p")?.textContent.trim() || "",
        artLabel: art.label || src.title || "",
        tags: Array.isArray(art.tags) ? art.tags : [],
        cta: art.cta || "Lihat karya",
        href: art.href || "#projects",
        external: !!art.external,
        filter: art.filter || "",
      };
    });
    compArtName = compEl ? compEl.querySelector(".tl-comp-artifact-name") : null;
    compTagsEl = compEl ? compEl.querySelector(".tl-comp-tags") : null;
    compLinkEl = compEl ? compEl.querySelector(".tl-comp-link") : null;
    compStepEl = compEl ? compEl.querySelector("#tlCompStep") : null;
    compResetEl = compEl ? compEl.querySelector("#tlCompReset") : null;
    compInnerEl = compEl ? compEl.querySelector(".tl-companion-inner") : null;
    compIndex = -1;
    compManualRendered = false;
    contactSection = document.getElementById("contact");
    summitCard = contactSection ? contactSection.querySelector(".contact-summit") : null;

    heroSection = document.querySelector(".hero");
    if (heroSection && !heroPointerBound) {
      heroPointerBound = true;
      heroSection.addEventListener("pointermove", kick, { passive: true });
      heroSection.addEventListener("pointerleave", kick, { passive: true });
    }
    aboutSection = document.getElementById("about");
    hikingCard = document.getElementById("hiking");
    projectsSection = document.getElementById("projects");
    projectCards = projectsSection ? Array.from(projectsSection.querySelectorAll(".project-card")) : [];
    cardLayoutDirty = true;
    if (projectsSection && !cardHiddenObserver && "MutationObserver" in window) {
      cardHiddenObserver = new MutationObserver(() => { cardLayoutDirty = true; });
      cardHiddenObserver.observe(projectsSection, { attributes: true, subtree: true, attributeFilter: ["hidden"] });
    }
    if (projectsSection && !cardResizeObserver && "ResizeObserver" in window) {
      cardResizeObserver = new ResizeObserver(() => { cardLayoutDirty = true; kick(); });
      cardResizeObserver.observe(projectsSection);
      const mainEl = document.querySelector("main");
      if (mainEl) cardResizeObserver.observe(mainEl);
    }
    musicProjectCard = projectsSection ? projectsSection.querySelector('a.project-card[href*="rikimusicfy.vercel.app"], a.project-card[href*="musicfyrik.web.id"]') : null;
    musicProjectEq = null;
    musicProjectBars = [];
    if (musicProjectCard) {
      const thumb = musicProjectCard.querySelector(".project-thumb");
      if (thumb) {
        musicProjectEq = thumb.querySelector(".ra-card-eq");
        if (!musicProjectEq) {
          musicProjectEq = document.createElement("span");
          musicProjectEq.className = "ra-card-eq";
          musicProjectEq.setAttribute("aria-hidden", "true");
          musicProjectEq.innerHTML = "<i></i><i></i><i></i><i></i><i></i><i></i>";
          thumb.appendChild(musicProjectEq);
        }
        musicProjectBars = Array.from(musicProjectEq.querySelectorAll("i"));
      }
    }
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
    chromeHeads = Array.from(document.querySelectorAll("main [data-sc-kinetic][data-sc-cue], main .ascent__hud[data-sc-cue], main .ascent__controls[data-sc-cue], main .ascent__lede[data-sc-cue], main .ascent__route-wrap"));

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
    setupVisitorTrace();
    setupAscentDwell();
    setupMusicPlayer();
    setupAscent();
  }

  /* ------------------------------------------------------------- ground -- */
  function paintHeaderTone() {
    if (!chromeHeader || !grounds.length) return;
    // Hanya mode terang yang perlu krom malam; di mode gelap --header-bg
    // bawaan sudah gelap (#121214) dengan token neumorphic-nya sendiri.
    if (isDark()) {
      if (headerNight) {
        headerNight = false;
        root.removeAttribute("data-sc-night-chrome");
      }
      return;
    }
    const line = Math.max(1, chromeHeader.getBoundingClientRect().bottom);
    const vh = window.innerHeight || 1;
    // Mulai berbaur sedikit sebelum panggung malam menyentuh header agar
    // transisi kaca gelap terasa menyatu dengan kabut senja, bukan mendadak.
    const blend = Math.max(80, vh * 0.16);
    let index = -1;
    for (let i = 0; i < grounds.length; i++) {
      if (grounds[i].el.getBoundingClientRect().top <= line) index = i;
      else break;
    }
    if (index < 0) return;
    const current = grounds[index];
    const next = grounds[index + 1];
    let rgb = current.light;
    if (next) {
      const top = next.el.getBoundingClientRect().top;
      const t = smooth(clamp((line + blend - top) / blend, 0, 1));
      rgb = [
        current.light[0] + (next.light[0] - current.light[0]) * t,
        current.light[1] + (next.light[1] - current.light[1]) * t,
        current.light[2] + (next.light[2] - current.light[2]) * t,
      ];
    }
    const lin = rgb.map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    const lum = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
    // Histeresis kecil supaya tidak bergetar tepat di ambang saat scroll mikro.
    const night = headerNight ? lum < 0.24 : lum < 0.16;
    if (night !== headerNight) {
      headerNight = night;
      if (night) root.setAttribute("data-sc-night-chrome", "1");
      else root.removeAttribute("data-sc-night-chrome");
    }
  }

  function paintGround() {
    if (!grounds.length) return;
    paintHeaderTone();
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
  function setCompanionLink(data) {
    if (!compLinkEl) return;
    if (compLinkEl.getAttribute("href") !== data.href) compLinkEl.setAttribute("href", data.href);
    if (data.external) {
      compLinkEl.setAttribute("target", "_blank");
      compLinkEl.setAttribute("rel", "noopener noreferrer");
    } else {
      compLinkEl.removeAttribute("target");
      compLinkEl.removeAttribute("rel");
    }
    if (data.filter) compLinkEl.setAttribute("data-tl-filter", data.filter);
    else compLinkEl.removeAttribute("data-tl-filter");
    // Pertahankan panah ↗ sebagai elemen terpisah agar tidak pernah memakai innerHTML.
    const arrow = compLinkEl.querySelector("span[aria-hidden]");
    const textNode = Array.from(compLinkEl.childNodes).find((n) => n.nodeType === Node.TEXT_NODE);
    const label = data.cta + " ";
    if (textNode) {
      if (textNode.textContent !== label) textNode.textContent = label;
    } else {
      compLinkEl.insertBefore(document.createTextNode(label), arrow || null);
    }
  }

  function renderCompanion(idx, manual) {
    if (!compEl || !compData.length || idx < 0 || idx >= compData.length) return;
    const firstPaint = compIndex === -1;
    const manualChanged = !!manual !== compManualRendered;
    if (idx === compIndex && !manualChanged) return;
    compIndex = idx;
    compManualRendered = !!manual;
    const data = compData[idx];
    const applyText = () => {
      if (compStamp) compStamp.textContent = data.date;
      if (compTitle) compTitle.textContent = data.title;
      if (compDetail) compDetail.textContent = data.detail;
      if (compArtName) compArtName.textContent = data.artLabel;
      if (compStepEl) compStepEl.textContent = `${idx + 1}/${compData.length}`;
      if (compTagsEl) {
        const sig = data.tags.join("|");
        if (compTagsEl.dataset.sig !== sig) {
          compTagsEl.dataset.sig = sig;
          compTagsEl.replaceChildren(...data.tags.map((tag) => {
            const span = document.createElement("span");
            span.className = "tl-comp-tag";
            span.textContent = tag;
            return span;
          }));
        }
      }
      setCompanionLink(data);
      if (compInnerEl) compInnerEl.classList.remove("is-switching");
    };
    if (compInnerEl) compInnerEl.classList.toggle("is-manual", !!manual);
    if (compResetEl) compResetEl.hidden = !manual;
    clearTimeout(compSwitchTimer);
    if (reduceQuery.matches || !compInnerEl || firstPaint) {
      applyText();
    } else {
      compInnerEl.classList.add("is-switching");
      compSwitchTimer = window.setTimeout(applyText, 140);
    }
  }

  function syncTimelineSelectionUI() {
    trailItems.forEach((item, idx) => {
      const selected = idx === tlManualIdx;
      if (item.classList.contains("is-selected") !== selected) item.classList.toggle("is-selected", selected);
      const btn = item.querySelector(".tl-item-btn");
      if (btn) {
        btn.setAttribute("aria-pressed", String(selected));
        if (btn.hasAttribute("aria-controls")) btn.setAttribute("aria-expanded", String(selected));
      }
    });
  }

  function setupTimelineExplorer() {
    if (tlExplorerBound || !trail) return;
    tlExplorerBound = true;
    // .tl-companion (<aside>) adalah saudara <ol class="timeline">, bukan anaknya;
    // delegasi dipasang di seksi #timeline agar klik CTA artefak & pratinjau
    // hover saat mouse berpindah dari tonggak ke kartu pendamping tetap hidup.
    const scope = trail.closest("#timeline") || trail;
    const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)");

    // Catat posisi gulir sejak pointerdown: di HP, mengetuk tonggak sering kali
    // sekaligus menghentikan momentum gulir yang masih tersisa beberapa piksel.
    scope.addEventListener("pointerdown", (event) => {
      if (event.target.closest(".tl-item-btn")) {
        tlAnchorY = window.scrollY || window.pageYOffset || 0;
      }
    }, { passive: true });

    scope.addEventListener("click", (event) => {
      const filterLink = event.target.closest("[data-tl-filter]");
      if (filterLink) {
        const filterId = filterLink.getAttribute("data-tl-filter");
        const filterBtn = document.querySelector(`.filter-btn[data-filter="${filterId}"]`);
        if (filterBtn && filterBtn.getAttribute("aria-pressed") !== "true") filterBtn.click();
        return;
      }
      const btn = event.target.closest(".tl-item-btn");
      if (!btn) return;
      const idx = Number(btn.getAttribute("data-tl-select"));
      if (!Number.isInteger(idx) || idx < 0 || idx >= compData.length) return;
      tlManualIdx = tlManualIdx === idx ? -1 : idx;
      tlAnchorY = window.scrollY || window.pageYOffset || 0;
      tlSelectedAt = performance.now();
      tlUserScrollIntent = false;
      syncTimelineSelectionUI();
      kick();
    });

    scope.addEventListener("pointerover", (event) => {
      if (!fineHover.matches || reduceQuery.matches) return;
      const btn = event.target.closest(".tl-item-btn");
      if (!btn) return;
      const idx = Number(btn.getAttribute("data-tl-select"));
      if (idx !== tlPreviewIdx) { tlPreviewIdx = idx; kick(); }
    });
    scope.addEventListener("pointerleave", () => {
      if (tlPreviewIdx !== -1) { tlPreviewIdx = -1; kick(); }
    });
    scope.addEventListener("focusin", (event) => {
      const btn = event.target.closest(".tl-item-btn");
      if (!btn) return;
      const idx = Number(btn.getAttribute("data-tl-select"));
      if (idx !== tlPreviewIdx) { tlPreviewIdx = idx; kick(); }
    });
    scope.addEventListener("focusout", (event) => {
      if (event.relatedTarget && scope.contains(event.relatedTarget)) return;
      if (tlPreviewIdx !== -1) { tlPreviewIdx = -1; kick(); }
    });
    scope.addEventListener("keydown", (event) => {
      const btn = event.target.closest(".tl-item-btn");
      if (!btn) return;
      if (["ArrowDown", "ArrowUp", "Home", "End"].indexOf(event.key) === -1) return;
      const buttons = Array.from(trail.querySelectorAll(".tl-item-btn"));
      const cur = buttons.indexOf(btn);
      if (cur === -1 || !buttons.length) return;
      event.preventDefault();
      let next = cur;
      if (event.key === "ArrowDown") next = Math.min(buttons.length - 1, cur + 1);
      else if (event.key === "ArrowUp") next = Math.max(0, cur - 1);
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = buttons.length - 1;
      buttons[next].focus({ preventScroll: true });
      tlManualIdx = next;
      tlAnchorY = window.scrollY || window.pageYOffset || 0;
      tlSelectedAt = performance.now();
      tlUserScrollIntent = false;
      syncTimelineSelectionUI();
      kick();
    });

    // Hanya niat gulir pengguna nyata (wheel / sentuh / tombol scroll) yang boleh
    // melepas kunci manual — sisa smooth-scroll programmatic dari jangkar atau
    // scrollIntoView tidak pernah membatalkan ketukan yang baru saja dilakukan.
    const markUserScroll = () => {
      if (tlManualIdx < 0) return;
      tlUserScrollIntent = true;
      kick();
    };
    window.addEventListener("wheel", markUserScroll, { passive: true });
    window.addEventListener("touchmove", markUserScroll, { passive: true });
    window.addEventListener("keydown", (event) => {
      if (event.target && event.target.closest && event.target.closest(".tl-item-btn")) return;
      if (["PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End", " "].indexOf(event.key) !== -1) {
        markUserScroll();
      }
    });

    if (compResetEl) {
      compResetEl.addEventListener("click", () => {
        tlManualIdx = -1;
        tlPreviewIdx = -1;
        syncTimelineSelectionUI();
        kick();
      });
    }
  }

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

    // Pilihan manual dilepas otomatis saat pengunjung sengaja menggulir >80px
    // SETELAH masa tenggang 350ms (momentum/smooth-scroll sisa tidak membatalkan).
    if (tlManualIdx >= 0 && tlUserScrollIntent &&
        performance.now() - tlSelectedAt > TL_RELEASE_GRACE_MS &&
        Math.abs((window.scrollY || window.pageYOffset || 0) - tlAnchorY) > TL_RELEASE_PX) {
      tlManualIdx = -1;
      tlUserScrollIntent = false;
      syncTimelineSelectionUI();
    }

    const currentIdx = reachedCount > 0 ? reachedCount - 1 : -1;
    trailItems.forEach((item, idx) => {
      const current = idx === currentIdx;
      if (item.classList.contains("is-current") !== current) {
        item.classList.toggle("is-current", current);
      }
    });

    if (compEl && compData.length) {
      compEl.style.setProperty("--trail-p", p.toFixed(4));
      const scrollIdx = currentIdx >= 0 ? currentIdx : 0;
      const shownIdx = tlManualIdx >= 0 ? tlManualIdx : (tlPreviewIdx >= 0 ? tlPreviewIdx : scrollIdx);
      renderCompanion(shownIdx, tlManualIdx >= 0);
      compBars.forEach((bar, idx) => {
        const lit = reduced || idx < reachedCount;
        if (bar.classList.contains("is-lit") !== lit) bar.classList.toggle("is-lit", lit);
      });
      compEl.style.setProperty("--tl-comp-p", (reachedCount / compData.length).toFixed(4));
    }
  }

  /* -------------------------------------------------------------- peaks -- */
  // Progres masuk #hiking sendiri: 0 saat kartu baru mengintip di 88% tinggi
  // layar, dan sudah 1 saat judul kartu mencapai 46% layar (zona baca).
  // Sebelumnya memakai --sc-p * 1.35 dari seluruh .two-col sehingga angka mdpl
  // & bar baru mencapai nilai aslinya SETELAH kartu keluar layar — pembaca
  // sempat melihat "Pokura 349 mdpl" / "Telaga Angin 1.365 mdpl" yang keliru.
  function readPeakEntry() {
    if (reduceQuery.matches || !root.classList.contains("sc-ready") || !hikingCard) return 1;
    const vh = window.innerHeight || 1;
    const top = hikingCard.getBoundingClientRect().top;
    return smooth(clamp((vh * 0.88 - top) / (vh * 0.42), 0, 1));
  }

  function paintPeaks() {
    const live = !reduceQuery.matches && root.classList.contains("sc-ready");
    const summit = peaks.length ? peaks[peaks.length - 1].target : 2023;
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const scrollRatio = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
    const liveAltitude = reduceQuery.matches ? summit : Math.round(scrollRatio * summit);

    peakEntryP = readPeakEntry();
    if (hikingCard) {
      const entryText = peakEntryP.toFixed(4);
      if (hikingCard.style.getPropertyValue("--ra-peak-p") !== entryText) {
        hikingCard.style.setProperty("--ra-peak-p", entryText);
      }
    }

    let highestClimbed = -1;
    peaks.forEach((peak, idx) => {
      const p = live ? peakEntryP : 1;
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
  function restoreChromeOpacity(el) {
    el.classList.remove("is-under-chrome");
    el.style.removeProperty("--ra-chrome-o");
    if (el.dataset.raChromeWritten !== undefined) {
      // Pulihkan hanya bila inline opacity masih tulisan kita. Bila engine sudah
      // menulis nilai baru sesudahnya, biarkan nilai engine yang berlaku.
      if (el.style.opacity === el.dataset.raChromeWritten) {
        el.style.opacity = el.dataset.raChromeBase || "";
      }
      delete el.dataset.raChromeWritten;
      delete el.dataset.raChromeBase;
    }
  }

  function paintChrome() {
    if (!chromeHeads.length) return;
    if (reduceQuery.matches || !root.classList.contains("sc-ready") || !chromeHeader) {
      chromeHeads.forEach(restoreChromeOpacity);
      return;
    }
    const headerRect = chromeHeader.getBoundingClientRect();
    const headerBottom = headerRect.bottom;
    const headerH = Math.round(headerRect.height);
    if (headerH > 0 && root.style.getPropertyValue("--ra-header-h") !== headerH + "px") {
      root.style.setProperty("--ra-header-h", headerH + "px");
    }
    const vh = window.innerHeight || 1;
    chromeHeads.forEach((el) => {
      // v3.15.40: judul kinetik (.sc-is-split) dikunci `opacity: 1 !important`
      // oleh scrollcraft.css agar per-karakter .sc-split__i yang memudar.
      // Menulis el.style.opacity pada judul terpecah tidak berpengaruh sama
      // sekali (judul tetap 1 lalu terpotong keras di bawah sticky header).
      // Untuk judul terpecah, terapkan faktor header sebagai opasitas grup
      // lewat --ra-chrome-o (lihat scrollcraft-page.css) tanpa menyentuh
      // inline opacity milik engine maupun unit .sc-split__i.
      const split = el.hasAttribute("data-sc-kinetic") || el.classList.contains("sc-is-split");
      const rect = el.getBoundingClientRect();
      if (split) {
        if (el.dataset.raChromeWritten !== undefined) {
          // Bersihkan sisa tulisan lama bila ada tanpa menimpa tulisan engine.
          if (el.style.opacity === el.dataset.raChromeWritten) {
            el.style.opacity = el.dataset.raChromeBase || "";
          }
          delete el.dataset.raChromeWritten;
          delete el.dataset.raChromeBase;
        }
        const o = rect.top > vh ? 1 : clamp((rect.top - headerBottom) / 26, 0, 1);
        if (o < 1) {
          const nextO = o.toFixed(3);
          if (el.style.getPropertyValue("--ra-chrome-o") !== nextO) {
            el.style.setProperty("--ra-chrome-o", nextO);
          }
          if (!el.classList.contains("is-under-chrome")) el.classList.add("is-under-chrome");
        } else if (el.classList.contains("is-under-chrome") || el.style.getPropertyValue("--ra-chrome-o")) {
          el.classList.remove("is-under-chrome");
          el.style.removeProperty("--ra-chrome-o");
        }
        return;
      }

      // Cue non-terpecah (HUD, kontrol, lede #ascent, pita rute): kalikan
      // opasitas cue engine dengan faktor kedekatan header, JANGAN menimpanya
      // dengan !important. Aturan !important lama menghidupkan kembali
      // HUD/kontrol #ascent yang sudah ditutup engine (opacity:0) saat unpin
      // mendekati header (0 -> 0.70 -> 0). Basis cue dibaca dari inline style
      // engine; tulisan kita sendiri dilacak agar frame idle tidak mengalikan
      // hasil perkalian sebelumnya.
      el.style.removeProperty("--ra-chrome-o");
      const inlineOp = el.style.opacity;
      if (inlineOp !== el.dataset.raChromeWritten) {
        el.dataset.raChromeBase = inlineOp;
      }
      const rawBase = el.dataset.raChromeBase;
      const parsedBase = parseFloat(rawBase);
      const baseOp = Number.isFinite(parsedBase) ? parsedBase : 1;
      if (rect.top > vh || baseOp <= 0.001) {
        restoreChromeOpacity(el);
        return;
      }
      const o = clamp((rect.top - headerBottom) / 26, 0, 1);
      if (o < 1) {
        const next = (baseOp * o).toFixed(3);
        el.classList.add("is-under-chrome");
        el.style.opacity = next;
        el.dataset.raChromeWritten = next;
      } else {
        restoreChromeOpacity(el);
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
      if (cardLayoutDirty) measureCardLayout();
      const vh = window.innerHeight || 1;
      const sy = window.scrollY || window.pageYOffset || 0;
      projectCards.forEach((card, idx) => {
        if (reduced || card.hidden) {
          card.style.setProperty("--ra-card-in", "1");
          card.style.setProperty("--ra-thumb-p", "0");
          return;
        }
        const box = cardLayoutCache.get(card);
        if (!box || !box.height) return;
        const rTop = box.top - sy;
        const rBottom = rTop + box.height;
        if (rBottom < -80 || rTop > vh + 160) return;
        // Setiap kartu naik & melandai dari rotateX kecil saat memasuki 88%→48%
        // tinggi viewport, dengan jeda kecil per kolom supaya terasa berlapis.
        const colDelay = (idx % 2) * 0.08;
        const t = smooth(clamp((vh * 0.9 - rTop) / (vh * 0.42) - colDelay, 0, 1));
        card.style.setProperty("--ra-card-in", t.toFixed(4));
        // Paralaks jendela per kartu dari slot layoutnya sendiri: -1 di tepi
        // bawah layar, +1 di tepi atas, netral (0) di tengah; bebas umpan balik
        // dari --ra-card-in maupun tilt pointer.
        const center = (rTop + box.height * 0.5) / vh;
        const thumbP = clamp((0.5 - center) * 2, -1, 1).toFixed(4);
        if (card.style.getPropertyValue("--ra-thumb-p") !== thumbP) {
          card.style.setProperty("--ra-thumb-p", thumbP);
        }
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
      // Saat kartu Basecamp tampil, bar/pil altimeter menepi agar tidak
      // menumpuk pembacaan 2.023 MDPL milik kartu itu sendiri.
      const sRect = summitCard.getBoundingClientRect();
      const basecamp = sRect.top <= vh * 0.76 && sRect.bottom >= vh * 0.2;
      if (atBasecamp !== basecamp) {
        atBasecamp = basecamp;
        document.body.classList.toggle("is-at-basecamp", basecamp);
      }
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
      if (!projectCards[i].hidden) {
        s += "|" + (projectCards[i].style.getPropertyValue("--ra-card-in") || "1") +
          ":" + (projectCards[i].style.getPropertyValue("--ra-thumb-p") || "0");
      }
    }
    s += `|b${atBasecamp ? 1 : 0}`;
    if (twoColAct) s += "|" + twoColAct.style.getPropertyValue("--sc-p");
    if (ascentSection) s += "|" + ascentSection.style.getPropertyValue("--sc-p");
    if (ascentGust > 0.02) s += "|g" + ascentGust.toFixed(2);
    // Lanjutkan loop sampai kecepatan benar-benar 0 walau pita di luar layar,
    // supaya tidak ada sisa kecepatan basi saat pengguna mulai menggulir lagi.
    if (bandVelo !== 0) s += "|v" + bandVelo.toFixed(2);
    s += `|f${flowValue.toFixed(3)}:${leanValue.toFixed(3)}:${selectedPeakIdx}:${previewPeakIdx}`;
    return s;
  }

  function syncViewportWidth() {
    const vw = document.documentElement.clientWidth || window.innerWidth || 0;
    if (vw > 0) root.style.setProperty("--ra-vw", vw + "px");
  }

  function frame(now) {
    raf = 0;
    const dtMs = lastFrameNow && typeof now === "number" ? Math.min(120, Math.max(1, now - lastFrameNow)) : 16.67;
    lastFrameNow = typeof now === "number" ? now : 0;
    const dt = dtMs / 16.67;
    // v3.15.40: sampel signature SEBELUM dan SESUDAH paint. Jika --sc-p / status
    // berubah di tengah frame (mis. layout engine atau seek sinkron), loop
    // diteruskan minimal satu frame lagi agar nilai akhir tidak pernah tertelan.
    const beforeSig = signature();
    // Saat kedua pita berada di luar layar, bandTick berhenti; tetap luruhkan
    // bandVelo di sini agar embusan #ascent tidak membaca kecepatan basi.
    if (!bandRaf && bandVelo !== 0) {
      bandVelo *= Math.pow(0.85, dt);
      if (Math.abs(bandVelo) < 0.05) bandVelo = 0;
    }
    paintFlow(dt);
    paintGround();
    paintTrail();
    paintPeaks();
    paintAscent(dt);
    paintDepth();
    paintChrome();
    syncNavGlider();
    const sig = signature();
    const unchanged = beforeSig === sig && sig === lastSignature;
    idleFrames = unchanged ? idleFrames + 1 : 0;
    lastSignature = sig;
    if (idleFrames < 12 && !document.hidden) raf = requestAnimationFrame(frame);
  }

  function kick() {
    idleFrames = 0;
    if (!raf) {
      lastFrameNow = 0;
      raf = requestAnimationFrame(frame);
    }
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
    setupTimelineExplorer();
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
      cardLayoutDirty = true;
      measureHeroGradient();
      measureBands();
      sampleAscentPath();
      resizeSkyFx();
      syncTraceRail();
      if (!pillAnim) moveFilterPill(false);
      if (!navGliderAnim) moveNavGlider(false);
      kick();
    });
    window.addEventListener("load", () => { cardLayoutDirty = true; measureHeroGradient(); syncTraceRail(); moveFilterPill(false); moveNavGlider(false); kick(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { cardLayoutDirty = true; measureHeroGradient(); syncTraceRail(); moveFilterPill(false); moveNavGlider(false); kick(); });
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
      if (document.hidden && skyRaf) { cancelAnimationFrame(skyRaf); skyRaf = 0; skyRunning = false; }
      if (document.hidden) {
        if (ascentDwellTimer) { clearTimeout(ascentDwellTimer); ascentDwellTimer = 0; }
        setAscentDwell(false);
      } else { kick(); ensureBandLoop(); }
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
      headerNight,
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
      timelineExplorer: {
        manual: tlManualIdx,
        preview: tlPreviewIdx,
        shown: compIndex,
        artifact: compArtName ? compArtName.textContent : "",
        ctaHref: compLinkEl ? compLinkEl.getAttribute("href") || "" : "",
        ctaFilter: compLinkEl ? compLinkEl.getAttribute("data-tl-filter") || "" : "",
        resetVisible: !!(compResetEl && !compResetEl.hidden),
        selectedCount: trailItems.filter((item) => item.classList.contains("is-selected")).length,
      },
      atSummit,
      ascentProgress: Number(ascentP.toFixed(4)),
      ascentAlt,
      ascentCamp: ascentCampName,
      ascentLit: ascentPts.filter((pt) => pt.classList.contains("is-lit")).length,
      ascentGust: Number(ascentGust.toFixed(3)),
      ascentDawn: Number(ascentDawn.toFixed(4)),
      skyFx: {
        mounted: !!(skyCanvas && skyCanvas.isConnected),
        stars: skyStars.length,
        motes: skyMotes.length,
        sparks: skySparks.length,
        running: skyRunning && !reduceQuery.matches,
        visible: skyVisible,
      },
      viewportWidthVar: root.style.getPropertyValue("--ra-vw"),
      atBasecamp,
      skyPhase: summitSkyPhase,
      soundingProject: !!musicProjectCard?.classList.contains("is-sounding"),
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
        playing: musicDemoBox?.dataset.playing || "false",
        spectrumActive: !!musicDemoBox?.classList.contains("is-spectrum"),
        roomHref: musicDemoBox?.querySelector(".md-link--room")?.getAttribute("href") || "",
        appHref: musicDemoBox?.querySelector(".md-link--app")?.getAttribute("href") || "",
        musicCardHref: musicProjectCard?.getAttribute("href") || "",
      },
      livePills: document.querySelectorAll(".project-card .live-pill").length,
      visitorTrace: {
        visible: !!(traceBoxEl && !traceBoxEl.hidden),
        items: traceListEl ? Array.from(traceListEl.children).map((li) => li.textContent) : [],
        maxClimbedAlt,
        userSelectedCommand,
        userPlayedDemo,
        activeFilter: activeProjectFilter,
        ctaHref: contactCtaEl?.getAttribute("href") || "",
        ctaNote: contactCtaNoteEl?.textContent || "",
      },
      ascentDwell: {
        on: ascentDwellOn,
        text: ascentFieldNote?.textContent || "",
        opacity: ascentCampCol ? Number(getComputedStyle(ascentCampCol.querySelector(".ascent__field-note")).opacity) : 0,
      },
    }),
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
