/* ============================================================================
   rikimusicfy · scroll experience — bespoke layer
   ----------------------------------------------------------------------------
   The scrollcraft engine is mounted, never edited. This file drives:
     1. Transport bar (03:48 track): playhead follows scroll, drag/keyboard
        seeks, cue buttons drop the needle onto any act, and "play" walks the
        whole timeline.
     2. Vinyl platter rotation in Act 1 driven off the act's --sc-p.
     3. Active track-card & waveform illumination in Act 3 as cards cross center
        stage.
   ========================================================================== */
(function () {
  'use strict';

  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var coarseQuery = window.matchMedia ? window.matchMedia('(hover: none), (pointer: coarse)') : { matches: false };
  var craft = null;
  if (!reduceQuery.matches && window.ScrollCraft && window.ScrollCraft.mount) {
    craft = window.ScrollCraft.mount(document.body);
  }

  var DURATION = 228; // 03:48
  var CHAPTERS = ['Intro', 'Sisi A', 'Daftar Lagu', 'Jarum Turun', 'Pustaka'];
  var FLOW_PHASES = ['Cari', 'Lirik', 'Chart', 'Offline'];

  var bar = document.getElementById('transport');
  var toggle = document.getElementById('transportToggle');
  var track = document.getElementById('transportTrack');
  var fill = document.getElementById('tFill');
  var head = document.getElementById('tHead');
  var cur = document.getElementById('tCur');
  var dur = document.getElementById('tDur');
  var cueLabel = document.getElementById('tCue');
  var cueBtns = Array.from(document.querySelectorAll('.transport__cue-btn'));
  var acts = Array.from(document.querySelectorAll('main > section.act'));
  var heroAct = document.querySelector('.act--hero');
  var heroStage = heroAct ? heroAct.querySelector('.hero') : null;
  var heroDisc = document.querySelector('.hero__disc');
  var peakCanvas = document.querySelector('.peak__canvas');
  var peakBackdrop = document.querySelector('.peak__backdrop');
  var frameImages = [];
  var backdropDrawn = 0;
  var railTracks = Array.from(document.querySelectorAll('.act--rail .track'));
  var railAct = document.querySelector('.act--rail');
  var railStage = railAct ? railAct.querySelector('[data-sc-stage]') : null;
  var railDots = Array.from(document.querySelectorAll('.rail__dot'));
  var railSides = Array.from(document.querySelectorAll('.rail__side'));
  var flowAct = document.querySelector('.act--flow');
  var flowFigure = flowAct ? flowAct.querySelector('.flow-figure') : null;
  var flowBeats = Array.from(document.querySelectorAll('.flow-beat'));
  var flowMeter = document.getElementById('flowMeter');
  var peakAct = document.querySelector('.act--peak');
  var peakRpm = document.getElementById('peakRpm');
  var peakFrame = document.getElementById('peakFrame');
  var peakFrameNum = 1;
  var closeAct = document.querySelector('.act--close');
  var closeVinyl = document.querySelector('.close__vinyl');
  var closeVinylBtn = document.getElementById('closeVinylBtn');
  var peakDwellNote = document.getElementById('peakDwellNote');
  var closeTrace = document.getElementById('closeTrace');
  var heroBeat2 = document.querySelector('.hero__beat2');
  var heroChip = document.querySelector('.hero__chip');
  var flowGrid = flowAct ? flowAct.querySelector('.flow-grid') : null;
  var railMeter = document.getElementById('railMeter');
  var peakSeqAct = null;
  var lastSeqPaintKey = '';
  var craftReadWrapped = null;
  var lastB2Written = null, lastB2Cue = 0;
  var lastChipWritten = null, lastChipCue = 0;
  if (!bar || !toggle || !track || !fill || !head || !cur || !dur) return;

  // Pre-warm the 32 local WebP frames (~290 KB total) and nudge ScrollCraft's
  // public read() hook as frames decode so instant transport seeks / cue jumps
  // paint the turntable immediately instead of waiting for another wheel tick.
  var prewarmed = false;
  function prewarmFrames() {
    if (prewarmed) return;
    prewarmed = true;
    for (var i = 1; i <= 32; i++) {
      (function (n) {
        var img = new Image();
        img.decoding = 'async';
        img.src = 'assets/frames/' + String(n).padStart(2, '0') + '.webp';
        img.onload = function () {
          frameImages[n] = img;
          if (craft && typeof craft.read === 'function') craft.read();
          syncPeakSequence();
          if (reduceQuery.matches && n === 18) {
            drawStaticPeakFrame(img);
            drawPeakBackdrop(18, img);
          } else if (!reduceQuery.matches && (n === peakFrameNum || !backdropDrawn)) {
            drawPeakBackdrop(n, img);
          }
        };
      })(i);
    }
  }
  function drawStaticPeakFrame(img) {
    if (!peakCanvas || !img || !img.naturalWidth) return;
    var ctx = peakCanvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    var cw = peakCanvas.width || 960;
    var ch = peakCanvas.height || 540;
    var scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    var w = img.naturalWidth * scale;
    var h = img.naturalHeight * scale;
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
  }

  // Distant plane for Act 4: reuse an already-decoded sequence frame on a
  // deliberately small canvas (CSS blurs it). Redraws at most once per frame
  // number or viewport resize, adds zero network requests, and falls back to
  // the nearest decoded frame during a fast transport seek.
  function drawPeakBackdrop(frameNum, exactImg) {
    if (!peakBackdrop) return;
    var vw = window.innerWidth || 390;
    var vh = window.innerHeight || 844;
    var bw = Math.max(160, Math.min(420, Math.round(vw * 0.45)));
    var bh = Math.max(220, Math.min(640, Math.round(vh * 0.55)));
    if (peakBackdrop.width !== bw || peakBackdrop.height !== bh) {
      peakBackdrop.width = bw;
      peakBackdrop.height = bh;
      backdropDrawn = 0;
    }
    var target = Math.min(32, Math.max(1, frameNum || 1));
    var chosen = target;
    var img = exactImg || frameImages[target];
    if (!img || !img.naturalWidth) {
      img = null;
      for (var d = 1; d < 32 && !img; d++) {
        var lo = target - d;
        var hi = target + d;
        if (lo >= 1 && frameImages[lo] && frameImages[lo].naturalWidth) { chosen = lo; img = frameImages[lo]; }
        else if (hi <= 32 && frameImages[hi] && frameImages[hi].naturalWidth) { chosen = hi; img = frameImages[hi]; }
      }
    }
    if (!img || (backdropDrawn === chosen && !exactImg)) return;
    var ctx = peakBackdrop.getContext('2d', { alpha: false });
    if (!ctx) return;
    var scale = Math.max(bw / img.naturalWidth, bh / img.naturalHeight);
    var w = img.naturalWidth * scale;
    var h = img.naturalHeight * scale;
    ctx.drawImage(img, (bw - w) / 2, (bh - h) / 2, w, h);
    backdropDrawn = chosen;
    peakBackdrop.setAttribute('data-frame', String(chosen));
  }
  if ('requestIdleCallback' in window) window.requestIdleCallback(prewarmFrames);
  else setTimeout(prewarmFrames, 120);

  // CSS in the engine sets html{scroll-behavior:smooth}. Seeking has to be
  // immediate or the playhead fights the animation.
  document.documentElement.style.scrollBehavior = 'auto';

  var activeChapter = 0;
  var activeTrackIndex = -1;
  var centerSettle = 1;
  var railProgress = 0;
  var flowLitCount = 0;
  var flowProgress = 1;
  var peakProgress = 0;
  var closeRotation = 0;
  var playRotation = 0;
  var currentRpm = 33.33;
  var lastStageY = window.scrollY || 0;
  var scrollBoost = 0;
  var rpmRaf = 0;
  var rpmLast = 0;

  // v3.15.35 · feel.md §4: jejak babak/sisi yang benar-benar dilewati pengunjung
  // dan catatan liner dwell di Act 4 (tanpa rAF idle, hanya satu setTimeout).
  var heardActs = [false, false, false, false, false];
  var heardTracks = {};
  var closeTraceText = '';
  var peakDwellTimer = 0;
  var peakDwellKey = -1;
  var peakDwelling = false;

  function actProgress(act, spanFallback) {
    if (!act) return 0;
    var raw = parseFloat(act.style.getPropertyValue('--sc-p'));
    if (Number.isFinite(raw)) return Math.min(1, Math.max(0, raw));
    var r = act.getBoundingClientRect();
    var travel = Math.max(1, r.height - window.innerHeight * (spanFallback || 0.5));
    return Math.min(1, Math.max(0, -r.top / travel));
  }

  function formatRpm(value) {
    var rounded = Math.round(value);
    if (rounded >= 33 && rounded <= 34) return '33⅓ rpm';
    return String(Math.max(0, Math.min(99, rounded))).padStart(2, '0') + ' rpm';
  }

  function readScratch() {
    if (reduceQuery.matches || !window.ExperienceRoom || !window.ExperienceRoom.getState) return null;
    var room = window.ExperienceRoom.getState();
    return room && room.scratching ? room : null;
  }

  function formatScratchRpm(delta) {
    var rounded = Math.round(delta);
    if (Math.abs(rounded) < 2) return 'GOSOK · 33⅓';
    return 'GOSOK ' + (rounded > 0 ? '+' : '−') + Math.abs(rounded);
  }

  function paintRpm() {
    var scratch = readScratch();
    if (peakRpm) {
      var label = scratch ? formatScratchRpm(scratch.scratchRpm || 0) : formatRpm(currentRpm);
      if (peakRpm.textContent !== label) peakRpm.textContent = label;
    }
    if (peakAct) {
      var boost = reduceQuery.matches ? 0 : Math.min(1, scrollBoost);
      peakAct.style.setProperty('--exp-peak-boost', boost.toFixed(3));
      peakAct.style.setProperty('--scratch-bend', scratch ? Number(scratch.scratchBend || 0).toFixed(3) : '0');
    }
  }

  // Loop pendek yang berhenti sendiri begitu RPM sudah settle (tanpa kerja idle).
  function rpmTick(now) {
    rpmRaf = 0;
    if (reduceQuery.matches) {
      currentRpm = 33.33;
      scrollBoost = 0;
      paintRpm();
      return;
    }
    if (!rpmLast) rpmLast = now;
    var dt = Math.min(64, now - rpmLast);
    rpmLast = now;
    scrollBoost *= Math.pow(0.86, dt / 16.67);
    if (scrollBoost < 0.01) scrollBoost = 0;
    var scratch = readScratch();
    var needleDown = peakProgress >= 0.12;
    var target = scratch
      ? 33.33 + (scratch.scratchRpm || 0)
      : (needleDown ? 33.33 + Math.min(11.67, scrollBoost * 12) : 0);
    currentRpm += (target - currentRpm) * Math.min(1, dt / (scratch ? 70 : 140));
    if (!scratch && Math.abs(target - currentRpm) < 0.15 && scrollBoost < 0.02) {
      currentRpm = target;
      scrollBoost = 0;
      rpmLast = 0;
      paintRpm();
      return;
    }
    paintRpm();
    rpmRaf = requestAnimationFrame(rpmTick);
  }

  function kickRpm() {
    if (reduceQuery.matches) {
      currentRpm = 33.33;
      paintRpm();
      return;
    }
    var dy = Math.abs((window.scrollY || 0) - lastStageY);
    lastStageY = window.scrollY || 0;
    scrollBoost = Math.min(1, scrollBoost + Math.min(0.45, dy / 90));
    if (!rpmRaf && !document.hidden) rpmRaf = requestAnimationFrame(rpmTick);
  }

  function mmss(seconds) {
    var s = Math.max(0, Math.round(seconds));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  /* ---- v3.15.35 · dwell liner note & journey trace ---------------------- */
  function setPeakDwell(on) {
    if (!peakAct || !peakDwellNote) return;
    if (on && !reduceQuery.matches) {
      var room = window.ExperienceRoom && window.ExperienceRoom.getState ? window.ExperienceRoom.getState() : null;
      var roomPlaying = !!(room && room.audioPlaying);
      // Baca soundArmed langsung dari sumber kebenaran ExperienceRoom (bukan hanya
      // kelas DOM) supaya liner note tidak pernah berbeda dengan state arm sebenarnya.
      var armed = room ? !!room.soundArmed : document.body.classList.contains('room-audio-on');
      // Label jujur terhadap status audio nyata: Suara yang di-arm tapi terjeda
      // (mis. setelah wheel menghentikan jelajah) tidak boleh diklaim "mengalun".
      var hint = roomPlaying
        ? 'suara ruang mengalun'
        : (armed ? 'tekan ▶ untuk memutar lagi' : 'seret piringan untuk menggosok');
      var text = mmss(peakProgress * DURATION) + ' / ' + mmss(DURATION) + ' · ' + hint;
      if (peakDwellNote.textContent !== text) peakDwellNote.textContent = text;
    }
    var next = !!on && !reduceQuery.matches && !!peakDwellNote.textContent;
    if (next === peakDwelling) return;
    peakDwelling = next;
    peakAct.classList.toggle('is-dwelling', next);
  }

  // Batalkan timer dwell yang tertunda DAN reset kunci frame agar gerak scroll
  // sekecil apa pun (walau berhenti di nomor frame 32-langkah yang sama) selalu
  // memasang ulang timer dwell 900 ms pada posisi diam berikutnya.
  function resetPeakDwell() {
    if (peakDwellTimer) { clearTimeout(peakDwellTimer); peakDwellTimer = 0; }
    peakDwellKey = -1;
    setPeakDwell(false);
  }

  function syncPeakDwell(reduced) {
    if (!peakAct || !peakDwellNote) return;
    var vh = window.innerHeight || 1;
    var pr = peakAct.getBoundingClientRect();
    var inView = pr.top < vh * 0.85 && pr.bottom > vh * 0.85;
    var canDwell = !reduced && !document.hidden && !playing && inView && peakProgress >= 0.12 && peakProgress <= 0.96;
    if (!canDwell) {
      resetPeakDwell();
      return;
    }
    // Kunci per nomor frame 32-langkah: jitter subpixel tidak mengulang timer,
    // tetapi begitu playhead pindah frame, catatan langsung menyingkir.
    if (peakFrameNum !== peakDwellKey) {
      if (peakDwellTimer) { clearTimeout(peakDwellTimer); peakDwellTimer = 0; }
      peakDwellKey = peakFrameNum;
      setPeakDwell(false);
      peakDwellTimer = setTimeout(function () {
        peakDwellTimer = 0;
        if (!document.hidden && !playing && !reduceQuery.matches) setPeakDwell(true);
      }, 900);
    }
  }

  function syncJourneyTrace() {
    var count = 0;
    var i;
    for (i = 0; i < heardActs.length; i++) if (heardActs[i]) count++;
    var sideCount = 0;
    for (i = 0; i < railTracks.length; i++) if (heardTracks[i]) sideCount++;

    cueBtns.forEach(function (btn, idx) {
      var heard = !!heardActs[idx];
      btn.classList.toggle('is-heard', heard && idx !== activeChapter);
      var baseTitle = CHAPTERS[idx] || 'Babak';
      var suffix = idx === activeChapter ? ' · sedang dibaca' : (heard ? ' · sudah dilewati' : ' · belum dilewati');
      if (btn.title !== baseTitle + suffix) btn.title = baseTitle + suffix;
    });

    if (!closeTrace) return;
    var text = '';
    if (acts.length > 0 && count >= acts.length) {
      text = 'Lima babak telah kamu lewati' +
        (railTracks.length > 0 && sideCount >= railTracks.length ? ' dan keempat sisi sudah disorot' : '') +
        '. Sekarang giliran musikmu.';
    } else if (count >= 3) {
      text = count + ' dari ' + acts.length + ' babak telah kamu lewati' +
        (sideCount > 0 ? ' · ' + sideCount + ' dari ' + railTracks.length + ' sisi sudah disorot' : '') + '.';
    }
    if (text === closeTraceText) return;
    closeTraceText = text;
    closeTrace.hidden = !text;
    closeTrace.textContent = text;
  }

  // Pada reduced-motion, engine mengubah panggung rel menjadi overflow-x: auto
  // native. Sinkronkan sorotan kartu, dot A1..B2, dan jejak sisi saat pengguna
  // menggeser wilayah itu secara horizontal (bukan scroll vertikal halaman).
  function syncReducedRail() {
    if (!reduceQuery.matches || !railStage || !railTracks.length) return;
    var vw = window.innerWidth || 1;
    var centerX = vw * 0.52;
    var bestIdx = 0;
    var bestDist = Infinity;
    railTracks.forEach(function (card, idx) {
      var r = card.getBoundingClientRect();
      var d = Math.abs((r.left + r.width * 0.5) - centerX);
      if (d < bestDist) { bestDist = d; bestIdx = idx; }
    });
    activeTrackIndex = bestIdx;
    heardTracks[bestIdx] = true;
    railTracks.forEach(function (card, idx) {
      card.classList.toggle('is-stage-center', idx === bestIdx);
    });
    railDots.forEach(function (dot, idx) {
      var isCur = idx === bestIdx;
      dot.classList.toggle('is-active', isCur);
      dot.setAttribute('aria-pressed', String(isCur));
    });
    railSides.forEach(function (sideEl) {
      sideEl.classList.toggle('is-active', sideEl.getAttribute('data-side') === (bestIdx >= 2 ? 'B' : 'A'));
    });
    syncJourneyTrace();
  }

  function maxScroll() {
    return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }
  function progress() {
    return Math.min(1, Math.max(0, window.scrollY / maxScroll()));
  }

  function currentActIndex() {
    var probe = (window.innerHeight || 1) * 0.45;
    var idx = 0;
    for (var i = 0; i < acts.length; i++) {
      if (acts[i].getBoundingClientRect().top <= probe) idx = i;
      else break;
    }
    return idx;
  }

  // Pada perangkat sentuh tidak ada pointer halus, sehingga --sc-mx/--sc-my
  // akan diam di 0.5. Sapu cahaya lampu mengikuti progres gulir babak agar
  // berkas lampu, groove foto, dan aura rel tetap hidup di HP. Pada mouse,
  // engine tetap pemilik tunggal --sc-mx/--sc-my; pada reduced-motion statis.
  function sweepTouchLight(el, mx, my) {
    if (!el) return;
    if (reduceQuery.matches || !coarseQuery.matches) {
      if (el.getAttribute('data-exp-touch-light') === '1') {
        el.style.removeProperty('--sc-mx');
        el.style.removeProperty('--sc-my');
        el.removeAttribute('data-exp-touch-light');
      }
      return;
    }
    el.setAttribute('data-exp-touch-light', '1');
    el.style.setProperty('--sc-mx', mx.toFixed(3));
    el.style.setProperty('--sc-my', my.toFixed(3));
  }

  function smooth01(x) {
    x = Math.min(1, Math.max(0, x));
    return x * x * (3 - 2 * x);
  }

  function findPeakSeqAct() {
    if (peakSeqAct && peakSeqAct.seq && peakSeqAct.seq.el === peakCanvas) return peakSeqAct;
    peakSeqAct = null;
    if (craft && craft.acts) {
      for (var i = 0; i < craft.acts.length; i++) {
        var a = craft.acts[i];
        if (a && a.seq && a.seq.el === peakCanvas) { peakSeqAct = a; break; }
      }
    }
    return peakSeqAct;
  }

  // v3.15.40 · devices.md §1 + verify.md (FROZEN CLIP / blank-canvas race):
  // - Slide masuk (p=0, panggung naik dari bawah): pre-roll halus frame 1..3.5
  //   mengikuti berapa banyak panggung yang sudah terlihat — piringan tidak
  //   pernah menjadi foto diam yang meluncur masuk.
  // - Selama pin (0..1): jarum turun & busur emas tersusun mengikuti --sc-p
  //   hingga FRAME 32/32 tepat di puncak babak (p=1), bukan tertunda ke slide
  //   keluar saat Act 5 sudah menutupi panggung.
  // - Slide keluar (p=1): menahan frame 32 yang sudah resolusi sebagai ground
  //   sinematik sampai stage opaque Act 5 menutupinya (data-sc-verify-hold).
  // - Memakai frame prewarm bila frame engine belum decode: lompatan transport
  //   / cue tidak pernah menyisakan kanvas kosong.
  function syncPeakSequence() {
    if (!peakCanvas || !peakCanvas.getContext) return;
    var ctx = peakCanvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    var cw = peakCanvas.width || 960;
    var ch = peakCanvas.height || 540;
    if (reduceQuery.matches) {
      peakFrameNum = Math.min(32, Math.max(1, Math.round(peakProgress * 31) + 1));
      var sKey = 'reduced:' + cw + 'x' + ch + ':18';
      var staticImg = frameImages[18];
      if (staticImg && staticImg.naturalWidth && sKey !== lastSeqPaintKey) {
        drawStaticPeakFrame(staticImg);
        drawPeakBackdrop(18, staticImg);
        lastSeqPaintKey = sKey;
      }
      if (peakAct && peakAct.getAttribute('data-sc-verify-hold')) peakAct.removeAttribute('data-sc-verify-hold');
      return;
    }
    var seqAct = findPeakSeqAct();
    var stageTop = peakAct ? peakAct.querySelector('[data-sc-stage]').getBoundingClientRect().top : 0;
    var vh = window.innerHeight || 1;
    var seqPos;
    if (peakProgress <= 0 && stageTop > 0) {
      var entryT = Math.min(1, Math.max(0, 1 - stageTop / vh));
      seqPos = entryT * 0.08;
    } else if (peakProgress >= 1 && stageTop < 0) {
      seqPos = 1;
    } else {
      seqPos = 0.08 + Math.min(1, Math.max(0, peakProgress)) * 0.92;
    }
    if (peakAct) {
      var resolvedHold = peakProgress >= 1 && stageTop < 0;
      if (resolvedHold) peakAct.setAttribute('data-sc-verify-hold', 'true');
      else if (peakAct.getAttribute('data-sc-verify-hold')) peakAct.removeAttribute('data-sc-verify-hold');
    }
    var idx = Math.min(31, Math.max(0, Math.round(seqPos * 31)));
    var frameNum = idx + 1;
    var img = seqAct && seqAct.seq.frames[idx];
    if (!img || !img.complete || !img.naturalWidth) img = frameImages[frameNum];
    if (!img || !img.naturalWidth) {
      for (var d = 1; d < 32 && (!img || !img.naturalWidth); d++) {
        var lo = frameNum - d, hi = frameNum + d;
        if (lo >= 1 && frameImages[lo] && frameImages[lo].naturalWidth) img = frameImages[lo];
        else if (hi <= 32 && frameImages[hi] && frameImages[hi].naturalWidth) img = frameImages[hi];
      }
    }
    // Label frame membaca indeks target gulir SEKARANG juga, bahkan saat WebP
    // target masih diunduh (kanvas sudah melukis fallback terdecode terdekat).
    // Sebelumnya early-return di bawah membuat stamp tertinggal di FRAME 01/32
    // saat lompat instan ke Act 4 pada kunjungan live pertama yang dingin.
    peakFrameNum = frameNum;
    if (peakFrame) {
      var frameLabel = 'FRAME ' + String(frameNum).padStart(2, '0') + '/32';
      if (peakFrame.textContent !== frameLabel) peakFrame.textContent = frameLabel;
    }
    if (!img || !img.naturalWidth) return;
    var key = cw + 'x' + ch + ':' + idx + ':' + (img.currentSrc || img.src || '');
    if (seqAct) seqAct.seq.drawn = idx;
    if (key === lastSeqPaintKey) return;
    var scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    var w = img.naturalWidth * scale, h = img.naturalHeight * scale;
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    lastSeqPaintKey = key;
    drawPeakBackdrop(frameNum, img);
  }

  // Bungkus read() publik engine (engine tetap byte-identik) agar lompatan
  // instan transport / cue / keyboard langsung menggambar ulang sambungan &
  // sekuens pada frame yang sama. Pada scroll biasa, listener scroll engine
  // berjalan lebih dulu (terdaftar saat mount) sebelum rAF paint() kita.
  function bindCraftRead() {
    if (!craft || craftReadWrapped === craft || typeof craft.read !== 'function') return;
    craftReadWrapped = craft;
    var originalRead = craft.read;
    craft.read = function () {
      var result = originalRead.apply(this, arguments);
      lastB2Written = null;
      lastChipWritten = null;
      paintBespokeStage();
      return result;
    };
  }

  function setVar(el, name, value) {
    if (el && el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value);
  }

  // Sambungan antar-babak berbasis geometri sticky nyata (tanpa timer):
  // - Act 1 -> Act 2: Beat 2 larut & terangkat pada 0.16..0.30 vh pertama unpin
  //   (berhenti >= 100px desktop / >= 121px HP, selalu di bawah site-bar), chip
  //   larut pada 0..0.105 vh pertama unpin; Act 2 masuk via --exp-handoff.
  // - Act 3: panel pembuka masuk halus saat panggung naik; meter Sisi A/B
  //   menyingkir saat unpin agar tidak mengambang sendirian di atas Act 4.
  // - Scrim bawah HP aktif di babak 1-3, mati di Act 4-5 (stamp/liner/footer).
  function paintSeams(reduced, heroP) {
    var vh = window.innerHeight || 1;
    if (reduced) {
      setVar(heroAct, '--exp-hero-unpin', '0');
      setVar(heroAct, '--exp-chip-unpin', '0');
      setVar(flowAct, '--exp-handoff', '1');
      setVar(railAct, '--exp-rail-enter', '1');
      setVar(railAct, '--exp-rail-unpin', '0');
      if (document.body.classList.contains('exp-chrome-fade')) document.body.classList.remove('exp-chrome-fade');
      return;
    }

    var heroUnpinRaw = 0;
    if (heroStage) {
      heroUnpinRaw = Math.min(1, Math.max(0, -heroStage.getBoundingClientRect().top / vh));
    }
    var b2Out = craft ? smooth01((heroUnpinRaw - 0.15) / 0.15) : 0;
    var chipOut = smooth01(heroUnpinRaw / 0.105);
    setVar(heroAct, '--exp-hero-unpin', b2Out.toFixed(4));
    setVar(heroAct, '--exp-chip-unpin', chipOut.toFixed(4));

    if (heroBeat2) {
      // Engine menulis style.opacity inline setiap read(); jika berbeda dari
      // tulisan terakhir kita, itu adalah nilai cue baru dari engine. Jika sama
      // (paint tanpa read, mis. resize/visibility), pakai cue terakhir agar
      // tidak mengalikan hasil kita sendiri berulang kali.
      if (heroBeat2.style.opacity !== lastB2Written) {
        var parsedB2 = parseFloat(heroBeat2.style.opacity);
        lastB2Cue = Number.isFinite(parsedB2)
          ? parsedB2
          : (heroP <= 0.41 ? 0 : (heroP < 0.4395 ? smooth01((heroP - 0.41) / 0.0295) : 1));
      }
      var b2Op = lastB2Cue * (1 - b2Out);
      var b2Str = b2Op.toFixed(3);
      if (heroBeat2.style.opacity !== b2Str) heroBeat2.style.opacity = b2Str;
      lastB2Written = b2Str;
      var b2PE = (b2Op > 0.5 && lastB2Cue > 0.5) ? 'auto' : 'none';
      if (heroBeat2.style.pointerEvents !== b2PE) heroBeat2.style.pointerEvents = b2PE;
    }
    if (heroChip) {
      if (heroChip.style.opacity !== lastChipWritten) {
        var parsedChip = parseFloat(heroChip.style.opacity);
        lastChipCue = Number.isFinite(parsedChip)
          ? parsedChip
          : (heroP <= 0.46 ? 0 : (heroP < 0.5032 ? smooth01((heroP - 0.46) / 0.0432) : 1));
      }
      var chipOp = lastChipCue * (1 - chipOut);
      var chipStr = chipOp.toFixed(3);
      if (heroChip.style.opacity !== chipStr) heroChip.style.opacity = chipStr;
      lastChipWritten = chipStr;
    }

    if (flowGrid && flowAct) {
      var gr = flowGrid.getBoundingClientRect();
      var handoff = !craft ? 1 : (gr.top >= vh * 1.2 ? 0 : Math.min(1, Math.max(0, (vh * 0.98 - gr.top) / (vh * 0.24))));
      setVar(flowAct, '--exp-handoff', handoff.toFixed(4));
    }

    if (railStage && railAct) {
      var rsTop = railStage.getBoundingClientRect().top;
      var railEnter = smooth01((vh - rsTop) / (vh * 0.42));
      var railUnpin = smooth01(-rsTop / (vh * 0.24));
      setVar(railAct, '--exp-rail-enter', railEnter.toFixed(4));
      setVar(railAct, '--exp-rail-unpin', railUnpin.toFixed(4));
      if (railMeter) {
        var mPE = railUnpin > 0.5 ? 'none' : '';
        if (railMeter.style.pointerEvents !== mPE) railMeter.style.pointerEvents = mPE;
      }
    }

    var showFade = activeChapter <= 2;
    if (document.body.classList.contains('exp-chrome-fade') !== showFade) {
      document.body.classList.toggle('exp-chrome-fade', showFade);
    }
  }

  function paintBespokeStage() {
    var reduced = reduceQuery.matches;

    // 1. Hero vinyl platter turns & room photo pushes in with Act 1 progress.
    var heroP = 0;
    if (heroAct) {
      if (reduced) {
        if (heroDisc) heroDisc.style.removeProperty('--exp-disc-rot');
        heroAct.style.removeProperty('--exp-hero-p');
      } else {
        var hp = parseFloat(heroAct.style.getPropertyValue('--sc-p'));
        if (!Number.isFinite(hp)) hp = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 1.8));
        hp = Math.min(1, Math.max(0, hp));
        heroP = hp;
        if (heroDisc) heroDisc.style.setProperty('--exp-disc-rot', (hp * 320).toFixed(2) + 'deg');
        heroAct.style.setProperty('--exp-hero-p', hp.toFixed(4));
      }
      sweepTouchLight(heroStage, 0.22 + heroP * 0.56, 0.34 + Math.sin(heroP * Math.PI) * 0.28);
    }

    // 2. Act 3 horizontal rail: highlight whichever track card sits closest to center stage
    //    and settle each card smoothly as it approaches the reading zone.
    //    --exp-rail-p mengatur keluar panel pembuka tanpa huruf terpotong di tepi layar;
    //    --exp-wave meripplekan bar gelombang kartu hanya saat scroll bergerak (tanpa rAF idle).
    if (railTracks.length) {
      railProgress = reduced ? 0 : actProgress(railAct, 1);
      if (railAct) railAct.style.setProperty('--exp-rail-p', railProgress.toFixed(4));
      if (reduced) {
        railTracks.forEach(function (card) {
          card.style.setProperty('--exp-settle', '1');
          card.style.setProperty('--exp-wave', '0.5');
        });
        var rr = railAct ? railAct.getBoundingClientRect() : null;
        if (rr && rr.top < (window.innerHeight || 1) && rr.bottom > 0) syncReducedRail();
        centerSettle = 1;
      } else {
        var vw = window.innerWidth || 1;
        var centerX = vw * 0.52;
        var bestIdx = -1;
        var bestDist = Infinity;
        railTracks.forEach(function (card, idx) {
          var wave = 0.5 + 0.5 * Math.sin(railProgress * 16 + idx * 1.7);
          card.style.setProperty('--exp-wave', wave.toFixed(3));
          var r = card.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) {
            card.style.setProperty('--exp-settle', '1');
            return;
          }
          var d = Math.abs((r.left + r.width * 0.5) - centerX);
          var s = Math.min(1, Math.max(0, 1 - d / (vw * 0.46)));
          s = s * s * (3 - 2 * s);
          card.style.setProperty('--exp-settle', s.toFixed(3));
          if (d < bestDist) {
            bestDist = d;
            bestIdx = idx;
          }
        });
        activeTrackIndex = bestIdx;
        railTracks.forEach(function (card, idx) {
          card.classList.toggle('is-stage-center', idx === bestIdx);
        });
        centerSettle = bestIdx >= 0 ? Number(railTracks[bestIdx].style.getPropertyValue('--exp-settle')) || 0 : 1;
        if (bestIdx >= 0 && centerSettle >= 0.82) heardTracks[bestIdx] = true;
      }
      var activeDotIdx = activeTrackIndex >= 0 ? activeTrackIndex : 0;
      var activeSide = activeDotIdx >= 2 ? 'B' : 'A';
      railDots.forEach(function (dot, idx) {
        var isCur = idx === activeDotIdx;
        dot.classList.toggle('is-active', isCur);
        dot.setAttribute('aria-pressed', String(isCur));
      });
      railSides.forEach(function (sideEl) {
        sideEl.classList.toggle('is-active', sideEl.getAttribute('data-side') === activeSide);
      });
      sweepTouchLight(railStage, 0.2 + railProgress * 0.6, 0.48);
    }

    // 3. Act 2 (Sisi A): empat beat kebiasaan menyala berurutan mengikuti --sc-p,
    //    sementara foto ruang dengar bergeser lembut (--exp-flow-p di theme.css).
    if (flowAct && flowBeats.length) {
      flowProgress = reduced ? 1 : actProgress(flowAct, 0.35);
      flowAct.style.setProperty('--exp-flow-p', flowProgress.toFixed(4));
      var lit = 0;
      flowBeats.forEach(function (beat, idx) {
        var on = reduced || flowProgress >= 0.06 + idx * 0.2;
        if (on) lit++;
        beat.classList.toggle('is-lit', on);
      });
      flowLitCount = lit;
      sweepTouchLight(flowFigure, 0.28 + flowProgress * 0.44, 0.42 + Math.sin(flowProgress * Math.PI) * 0.16);
      if (flowMeter) {
        // Nama fase nyata menggantikan counter 01/04 agar tetap patuh pada
        // refuse list scroll-craft sambil memberi umpan balik yang bermakna.
        var meterText = reduced ? 'Empat alur' : (lit > 0 ? 'Alur · ' + FLOW_PHASES[Math.min(lit - 1, FLOW_PHASES.length - 1)] : 'Sisi A');
        if (flowMeter.textContent !== meterText) flowMeter.textContent = meterText;
      }
    }

    // 4. Act 4 (Jarum Turun): piringan menunggu di 00 rpm sampai jarum turun,
    //    lalu berputar di 33⅓ rpm dan sedikit terdorong oleh kecepatan scroll.
    if (peakAct) {
      var prevPeak = peakProgress;
      peakProgress = reduced ? 1 : actProgress(peakAct, 1);
      peakAct.style.setProperty('--exp-peak-p', peakProgress.toFixed(4));
      peakAct.classList.toggle('is-needle-down', reduced || peakProgress >= 0.12);
      syncPeakSequence();
      var peakVerify = reduced ? 'final' : Math.round(peakProgress * 100) + ':' + peakFrameNum;
      if (peakAct.getAttribute('data-sc-verify-state') !== peakVerify) {
        peakAct.setAttribute('data-sc-verify-state', peakVerify);
      }
      syncPeakDwell(reduced);
      if (reduced) {
        if (rpmRaf) cancelAnimationFrame(rpmRaf);
        rpmRaf = 0;
        currentRpm = 33.33;
        paintRpm();
      } else if (prevPeak !== peakProgress || playing) {
        kickRpm();
      }
    }

    // 5. Act 5 (Pustaka): label vinyl & cincin alur konsentris berputar mengikuti --sc-p.
    if (closeAct && closeVinyl) {
      if (reduced) {
        closeAct.style.removeProperty('--exp-close-rot');
        closeRotation = 0;
      } else {
        var cp = actProgress(closeAct, 1);
        closeRotation = cp * 160;
        closeAct.style.setProperty('--exp-close-rot', closeRotation.toFixed(2) + 'deg');
      }
    }

    // 6. Sambungan antar-babak & scrim krom bawah HP.
    paintSeams(reduced, heroP);
  }

  function paint(p) {
    // GPU-only playhead: transform scaleX/translate3d instead of width/left.
    track.style.setProperty('--exp-tp', p.toFixed(4));
    track.style.setProperty('--exp-tpx', (p * track.clientWidth).toFixed(2) + 'px');
    cur.textContent = mmss(p * DURATION);

    activeChapter = currentActIndex();
    heardActs[activeChapter] = true;
    if (activeChapter >= 2) prewarmFrames();
    var chapterName = CHAPTERS[activeChapter] || CHAPTERS[0];
    if (cueLabel && cueLabel.textContent !== chapterName) {
      cueLabel.textContent = chapterName;
    }
    if (cueLabel) {
      cueLabel.setAttribute('aria-label', 'Babak ' + chapterName + '. Lompat ke babak berikutnya');
    }
    cueBtns.forEach(function (btn, idx) {
      var isCur = idx === activeChapter;
      btn.classList.toggle('is-current', isCur);
      btn.setAttribute('aria-pressed', String(isCur));
    });

    track.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    track.setAttribute('aria-valuetext', mmss(p * DURATION) + ' dari ' + mmss(DURATION) + ', ' + chapterName);
    paintBespokeStage();
    syncJourneyTrace();
  }

  function seek(p) {
    prewarmFrames();
    resetPeakDwell();
    window.scrollTo({ top: Math.min(1, Math.max(0, p)) * maxScroll(), behavior: 'instant' });
    if (craft && typeof craft.read === 'function') craft.read();
    paint(progress());
  }

  function jumpToAct(index) {
    var targetAct = acts[index];
    if (!targetAct) return;
    prewarmFrames();
    stopPlay();
    resetPeakDwell();
    var actTop = targetAct.getBoundingClientRect().top + window.scrollY;
    var actTravel = Math.max(0, targetAct.offsetHeight - window.innerHeight);
    var offset = 0;
    if (index > 0) {
      var kind = targetAct.getAttribute('data-sc-act') || 'flow';
      if (index === acts.length - 1) offset = actTravel * 0.75;
      else if (kind === 'pin' || kind === 'pan' || kind === 'scrub') offset = actTravel * 0.44;
      else offset = 24;
    }
    var top = index === 0 ? 0 : Math.min(maxScroll(), Math.max(0, actTop + offset));
    window.scrollTo({ top: top, behavior: 'instant' });
    if (craft && typeof craft.read === 'function') craft.read();
    paint(progress());
  }

  cueBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      jumpToAct(Number(btn.getAttribute('data-cue-index') || 0));
    });
  });

  // Klik atau Enter pada kartu A1/A2/B1/B2 memusatkan kartu itu di tengah panggung.
  function focusRailTrack(idx) {
    if (!railAct || !railTracks.length) return;
    stopPlay();
    setPeakDwell(false);
    var railEl = railAct.querySelector('[data-sc-pan]');
    var card = railTracks[idx];
    var vw = window.innerWidth || 1;
    // Reduced-motion: panggung adalah wilayah overflow-x: auto native (engine
    // mematikan transform rel). Geser scrollLeft wilayah itu, bukan halaman.
    if (reduceQuery.matches && railStage && card) {
      var maxLeft = Math.max(0, railStage.scrollWidth - railStage.clientWidth);
      var left = (card.offsetLeft + card.offsetWidth * 0.5) - vw * 0.52;
      railStage.scrollTo({ left: Math.min(maxLeft, Math.max(0, left)), behavior: 'auto' });
      syncReducedRail();
      return;
    }
    var actTop = railAct.getBoundingClientRect().top + window.scrollY;
    var actTravel = Math.max(1, railAct.offsetHeight - window.innerHeight);
    var frac = railTracks.length > 1 ? 0.18 + (idx / (railTracks.length - 1)) * 0.78 : 0.5;
    if (railEl && card) {
      var extra = parseFloat(railEl.getAttribute('data-sc-pan')) || 0;
      var maxPan = Math.max(1, (railEl.scrollWidth - vw) * (1 + extra));
      var desiredPan = (card.offsetLeft + card.offsetWidth * 0.5) - vw * 0.52;
      frac = Math.min(1, Math.max(0, desiredPan / maxPan));
    }
    window.scrollTo({ top: Math.min(maxScroll(), Math.max(0, actTop + actTravel * frac)), behavior: 'instant' });
    if (craft && typeof craft.read === 'function') craft.read();
    paint(progress());
  }
  function stepRailTrack(e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var len = railTracks.length;
    if (!len) return;
    e.preventDefault();
    e.stopPropagation();
    var curIdx = activeTrackIndex >= 0 ? activeTrackIndex : 0;
    var nextIdx = e.key === 'ArrowRight' ? (curIdx + 1) % len : (curIdx - 1 + len) % len;
    focusRailTrack(nextIdx);
    if (railTracks[nextIdx] && typeof railTracks[nextIdx].focus === 'function') {
      railTracks[nextIdx].focus({ preventScroll: true });
    }
  }
  railTracks.forEach(function (card, idx) {
    card.addEventListener('click', function () { focusRailTrack(idx); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        focusRailTrack(idx);
      } else {
        stepRailTrack(e);
      }
    });
  });
  railDots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      focusRailTrack(Number(dot.getAttribute('data-track-jump') || 0));
    });
    dot.addEventListener('keydown', stepRailTrack);
  });

  // Di HP tombol pin I/A/L/J/P disembunyikan demi ruang; label babak menjadi
  // kontrol "babak berikutnya" yang tetap bisa diketuk maupun diakses keyboard.
  if (cueLabel) {
    cueLabel.addEventListener('click', function () {
      jumpToAct((activeChapter + 1) % Math.max(1, acts.length));
    });
  }

  dur.textContent = mmss(DURATION);

  var ticking = false;
  window.addEventListener('scroll', function () {
    // Sembunyikan catatan dwell seketika pada gerak scroll pertama, sebelum rAF,
    // dan reset kunci agar berhenti di frame yang sama pun memicu dwell baru.
    if (peakDwelling || peakDwellTimer || peakDwellKey !== -1) resetPeakDwell();
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { paint(progress()); ticking = false; });
  }, { passive: true });
  window.addEventListener('resize', function () { paint(progress()); }, { passive: true });
  if (railStage) railStage.addEventListener('scroll', syncReducedRail, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      resetPeakDwell();
    } else {
      paint(progress());
    }
  });
  // Jika status audio ruang berubah saat catatan dwell tampil, perbarui
  // keterangan liner note agar jujur terhadap status audio yang nyata.
  document.addEventListener('roomaudio:state', function () {
    if (peakDwelling) setPeakDwell(true);
  });
  // Umpan balik gosokan piringan Act 4: segarkan stamp RPM seketika saat mulai,
  // bergerak, maupun dilepas (tanpa menunggu event scroll).
  document.addEventListener('roomscratch:state', function () {
    if (readScratch()) kickRpm();
    else {
      if (rpmRaf) { cancelAnimationFrame(rpmRaf); rpmRaf = 0; }
      rpmLast = 0;
      var needleDown = peakProgress >= 0.12;
      currentRpm = needleDown ? 33.33 : 0;
      paintRpm();
    }
  });
  if ('MutationObserver' in window) {
    new MutationObserver(function () {
      if (peakDwelling) setPeakDwell(true);
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---- drag / click / keyboard seek (without pointer lock/capture) ------ */
  var dragging = false;
  function fracFromEvent(e) {
    var r = track.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - r.left) / Math.max(1, r.width)));
  }
  track.addEventListener('pointerdown', function (e) {
    dragging = true;
    stopPlay();
    seek(fracFromEvent(e));
    e.preventDefault();
  });
  window.addEventListener('pointermove', function (e) {
    if (dragging) seek(fracFromEvent(e));
  }, { passive: true });
  function endDrag() { dragging = false; }
  window.addEventListener('pointerup', endDrag, { passive: true });
  window.addEventListener('pointercancel', endDrag, { passive: true });
  track.addEventListener('keydown', function (e) {
    var step = e.shiftKey ? 0.10 : 0.02;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { stopPlay(); seek(progress() + step); e.preventDefault(); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { stopPlay(); seek(progress() - step); e.preventDefault(); }
    else if (e.key === 'Home') { stopPlay(); seek(0); e.preventDefault(); }
    else if (e.key === 'End') { stopPlay(); seek(1); e.preventDefault(); }
  });

  /* ---- "play": walk the whole page as if it were one long track ---------- */
  var playing = false, raf = 0, last = 0;
  var PLAY_SECONDS = 58;
  function frame(now) {
    if (!playing) return;
    if (!last) last = now;
    var dt = Math.min(120, now - last); last = now;
    playRotation = (playRotation + dt * 0.045) % 360;
    document.body.style.setProperty('--exp-play-rot', playRotation.toFixed(2) + 'deg');
    var step = maxScroll() * (dt / (PLAY_SECONDS * 1000));
    var next = Math.min(maxScroll(), window.scrollY + step);
    window.scrollTo({ top: next, behavior: 'instant' });
    paint(progress());
    if (next >= maxScroll() - 1) { stopPlay(); return; }
    raf = requestAnimationFrame(frame);
  }
  function startPlay() {
    if (playing || reduceQuery.matches) return;
    resetPeakDwell();
    if (window.scrollY >= maxScroll() - 4) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (craft && typeof craft.read === 'function') craft.read();
    }
    playing = true; last = 0;
    bar.classList.add('is-playing');
    document.body.classList.add('exp-playing');
    toggle.textContent = '❚❚';
    toggle.setAttribute('aria-label', 'Jeda jelajah halaman');
    toggle.setAttribute('aria-pressed', 'true');
    if (closeVinylBtn) closeVinylBtn.setAttribute('aria-pressed', 'true');
    raf = requestAnimationFrame(frame);
  }
  function stopPlay() {
    if (!playing) return;
    playing = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    bar.classList.remove('is-playing');
    document.body.classList.remove('exp-playing');
    toggle.textContent = '▶';
    toggle.setAttribute('aria-label', 'Putar jelajah halaman');
    toggle.setAttribute('aria-pressed', 'false');
    if (closeVinylBtn) closeVinylBtn.setAttribute('aria-pressed', 'false');
  }
  toggle.addEventListener('click', function () { playing ? stopPlay() : startPlay(); });
  if (closeVinylBtn) {
    closeVinylBtn.addEventListener('click', function () {
      if (reduceQuery.matches) return;
      playing ? stopPlay() : startPlay();
    });
  }

  function syncReducedMotion() {
    resetPeakDwell();
    if (reduceQuery.matches) {
      stopPlay();
      playRotation = 0;
      document.body.style.removeProperty('--exp-play-rot');
      if (craft && craft.destroy) { craft.destroy(); craft = null; }
      craftReadWrapped = null;
      peakSeqAct = null;
      lastSeqPaintKey = '';
      lastB2Written = null;
      lastChipWritten = null;
      toggle.disabled = true;
      toggle.title = 'Dinonaktifkan karena prefers-reduced-motion';
      if (closeVinylBtn) {
        closeVinylBtn.disabled = true;
        closeVinylBtn.title = 'Dinonaktifkan karena prefers-reduced-motion';
      }
    } else {
      toggle.disabled = false;
      toggle.removeAttribute('title');
      if (closeVinylBtn) {
        closeVinylBtn.disabled = false;
        closeVinylBtn.removeAttribute('title');
      }
      if (!craft && window.ScrollCraft && window.ScrollCraft.mount) {
        craft = window.ScrollCraft.mount(document.body);
        peakSeqAct = null;
        lastSeqPaintKey = '';
      }
      bindCraftRead();
    }
    paint(progress());
  }
  if (reduceQuery.addEventListener) reduceQuery.addEventListener('change', syncReducedMotion);
  window.addEventListener('pagehide', function () {
    stopPlay();
    resetPeakDwell();
    if (rpmRaf) cancelAnimationFrame(rpmRaf);
    rpmRaf = 0;
    if (craft && craft.destroy) craft = null;
  });
  syncReducedMotion();

  ['wheel', 'touchstart'].forEach(function (type) {
    window.addEventListener(type, stopPlay, { passive: true });
  });
  window.addEventListener('keydown', function (e) {
    if (e.target === track) return;
    if (['PageDown', 'PageUp', ' ', 'ArrowDown', 'ArrowUp', 'Home', 'End'].indexOf(e.key) !== -1) stopPlay();
  });

  window.ExperienceTransport = {
    seek: seek,
    jumpToAct: jumpToAct,
    getState: function () {
      return {
        progress: Number(progress().toFixed(4)),
        chapter: CHAPTERS[activeChapter] || CHAPTERS[0],
        chapterIndex: activeChapter,
        playing: playing,
        activeTrack: activeTrackIndex,
        centerSettle: Number(centerSettle.toFixed(3)),
        railProgress: Number(railProgress.toFixed(4)),
        flowLit: flowLitCount,
        flowProgress: Number(flowProgress.toFixed(3)),
        peakProgress: Number(peakProgress.toFixed(3)),
        peakFrame: peakFrameNum,
        backdropFrame: backdropDrawn,
        framesReady: frameImages.reduce(function (acc, im) { return acc + (im && im.naturalWidth ? 1 : 0); }, 0),
        needleDown: !!(peakAct && peakAct.classList.contains('is-needle-down')),
        peakBoost: Number(scrollBoost.toFixed(3)),
        railSide: activeTrackIndex >= 2 ? 'B' : 'A',
        rpm: Number(currentRpm.toFixed(2)),
        rpmLabel: peakRpm ? peakRpm.textContent : '',
        scratching: !!(readScratch()),
        closeRotation: Number(closeRotation.toFixed(2)),
        playRotation: Number(playRotation.toFixed(2)),
        cues: cueBtns.length,
        heardActs: heardActs.slice(),
        heardCount: heardActs.filter(Boolean).length,
        heardTracks: Object.keys(heardTracks).length,
        peakDwelling: peakDwelling,
        peakDwellText: peakDwellNote ? peakDwellNote.textContent : '',
        closeTrace: closeTraceText,
        instances: window.ScrollCraft ? window.ScrollCraft.instances.length : 0
      };
    }
  };

  paint(progress());
})();
