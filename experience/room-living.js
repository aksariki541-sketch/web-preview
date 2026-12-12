/* ============================================================================
   rikimusicfy · scroll experience — living room layer (room-living.js)
   ----------------------------------------------------------------------------
   Additive companion to experience.js. Never edits the ScrollCraft engine and
   never autoplay audio or hijacks native scroll.

     1. Debu cahaya ruang dengar: kanvas partikel hangat yang melayang pelan,
        ikut terbawa sedikit oleh arus scroll & pointer (desktop, non-reduced).
        Saat Suara aktif, FFT bass/mid/treble yang sama memberi bloom, alpha,
        dan kerlip tanpa menambah loop animasi.
     2. Suara ruang (opsional, klik pengguna): memutar cuplikan lokal sambil
        tombol Play menggerakkan halaman; Web Audio AnalyserNode membaca energi
        bass/mid/treble nyata untuk menyalakan spektrum transport, halo jarum,
        gelombang kartu Sisi A/B, EQ chip Act 1 & figur Act 2 (--room-eq-a/b/c),
        serta memutar seluruh piringan ruang pada 33⅓ rpm (--room-spin) HANYA
        selama audio benar-benar terdengar. Saat hening, ruang kembali tenang.
        Jika Web Audio tidak tersedia, audio tetap berputar normal dengan denyut
        visual halus sebagai cadangan.
     3. Piringan interaktif Act 4: seret mendatar di atas piringan untuk
        menggosok (scratch) posisi halaman sambil membaca arah & laju gosokan
        pada stamp RPM, atau ketuk LED jarum untuk play/pause.

   Aksesibilitas: semua visual berhenti pada prefers-reduced-motion; audio hanya
   berbunyi setelah ketukan eksplisit pada tombol Suara.
   ========================================================================== */
(function () {
  'use strict';

  var body = document.body;
  var root = document.documentElement;
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var fineQuery = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : { matches: false };
  var bar = document.getElementById('transport');
  var soundBtn = document.getElementById('roomSoundBtn');
  var spectrumEl = document.getElementById('transportSpectrum');
  var spectrumBars = spectrumEl ? Array.prototype.slice.call(spectrumEl.querySelectorAll('i')) : [];
  var moteCanvas = document.getElementById('roomMotes');
  var peakStage = document.querySelector('.act--peak [data-sc-stage]');
  var peakCanvas = document.querySelector('.act--peak .peak__canvas');
  var mainToggle = document.getElementById('transportToggle');

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function quiet() { return !!reduceQuery.matches; }

  /* ------------------------------------------------------------------------
     1. KANVAS DEBU CAHAYA (warm listening-room motes)
     ------------------------------------------------------------------------ */
  var ctx = moteCanvas && moteCanvas.getContext ? moteCanvas.getContext('2d') : null;
  var motes = [];
  var moteCount = 32;
  var cw = 0, ch = 0, dpr = 1;
  var px = 0, py = 0, tx = 0, ty = 0;
  var scrollVelo = 0, lastScrollY = window.scrollY || 0;
  var raf = 0, audioRaf = 0;
  var running = false;

  function seedMotes() {
    motes = [];
    var w = cw || window.innerWidth || 1200;
    var h = ch || window.innerHeight || 800;
    for (var i = 0; i < moteCount; i++) {
      var depth = 0.25 + Math.random() * 0.75;
      motes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (0.7 + Math.random() * 1.7) * depth,
        depth: depth,
        vx: (Math.random() - 0.35) * 0.16 * depth,
        vy: (-0.08 - Math.random() * 0.16) * depth,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.4 + Math.random() * 0.9,
        warm: Math.random() > 0.3
      });
    }
  }

  function resizeMotes() {
    if (!ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth || 1;
    ch = window.innerHeight || 1;
    moteCanvas.width = Math.round(cw * dpr);
    moteCanvas.height = Math.round(ch * dpr);
    moteCount = cw < 640 ? 18 : 32;
    seedMotes();
    if (quiet()) drawStaticMotes();
  }

  function drawMote(m, alpha, radiusScale) {
    var radius = m.r * (radiusScale || 1);
    ctx.beginPath();
    ctx.arc(m.x, m.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = m.warm
      ? 'rgba(214,185,140,' + alpha.toFixed(3) + ')'
      : 'rgba(246,242,248,' + (alpha * 0.8).toFixed(3) + ')';
    ctx.fill();
  }

  function drawStaticMotes() {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    for (var i = 0; i < motes.length; i++) drawMote(motes[i], 0.16 * motes[i].depth);
  }

  function moteTick(now) {
    raf = 0;
    if (quiet() || document.hidden) { running = false; return; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    var y = window.scrollY || 0;
    var dy = y - lastScrollY;
    lastScrollY = y;
    scrollVelo += (clamp(dy, -40, 40) - scrollVelo) * 0.12;
    if (Math.abs(scrollVelo) < 0.02) scrollVelo = 0;
    px += (tx - px) * 0.06;
    py += (ty - py) * 0.06;

    var t = now * 0.001;
    // Partikel memakai tiga kanal FFT yang sudah ada pada loop audio yang sama:
    // bass mengembang, mid menghangatkan alpha, dan treble menambah berkilau.
    // Pada keadaan diam ketiga nilainya nol sehingga gerak dasar tetap identik.
    var mixMotion = quiet() ? 0 : 1;
    for (var i = 0; i < motes.length; i++) {
      var m = motes[i];
      var bassDepth = bass * m.depth * mixMotion;
      var midDepth = mid * m.depth * mixMotion;
      var highDepth = high * m.depth * mixMotion;
      m.x += m.vx + Math.sin(t * 0.45 + m.phase) * 0.08 + highDepth * Math.sin(t * 1.3 + m.phase) * 0.045;
      m.y += m.vy - scrollVelo * 0.035 * m.depth - bassDepth * 0.04;
      if (m.y < -12) m.y = ch + 10;
      else if (m.y > ch + 12) m.y = -10;
      if (m.x < -12) m.x = cw + 10;
      else if (m.x > cw + 12) m.x = -10;
      var glow = 0.55 + 0.45 * Math.sin(t * m.twinkle + m.phase);
      var alpha = (0.08 + 0.22 * glow) * m.depth;
      alpha = Math.min(0.78, alpha * (1 + midDepth * 0.9) * (1 + highDepth * glow * 0.32));
      var radius = m.r * (1 + bassDepth * 0.48);
      var ox = m.x + px * 14 * m.depth;
      var oy = m.y + py * 10 * m.depth;
      ctx.beginPath();
      ctx.arc(ox, oy, radius, 0, Math.PI * 2);
      ctx.fillStyle = m.warm
        ? 'rgba(214,185,140,' + alpha.toFixed(3) + ')'
        : 'rgba(246,242,248,' + (alpha * 0.75).toFixed(3) + ')';
      ctx.fill();
    }
    raf = requestAnimationFrame(moteTick);
  }

  function syncMotes() {
    if (!ctx) return;
    if (quiet()) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0; running = false;
      drawStaticMotes();
      return;
    }
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0; running = false;
      return;
    }
    if (!running) {
      running = true;
      lastScrollY = window.scrollY || 0;
      raf = requestAnimationFrame(moteTick);
    }
  }

  if (fineQuery.matches) {
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. SUARA RUANG + SPEKTRUM WEB AUDIO (opt-in)
     ------------------------------------------------------------------------ */
  var audio = null;
  var audioCtx = null;
  var analyser = null;
  var freqData = null;
  var soundArmed = false;
  // Generasi percobaan play(): setiap play()/setSound()/error/pagehide menaikkan
  // nomor ini sehingga promise play() lama yang telat tidak pernah menimpa state baru.
  var playToken = 0;
  var loadFailed = false;
  var disposed = false;
  var reactive = false;
  var bass = 0, mid = 0, high = 0;
  var spectralMoteEnergy = 0;
  // Sudut piringan terakumulasi dari dt nyata (33⅓ rpm = 200 deg/detik), bukan
  // animasi CSS tak berujung: berhenti tepat di sudutnya saat audio jeda.
  var platterDeg = 0, lastAudioNow = 0, lastSpinWritten = '';
  var levels = [];
  var i;
  for (i = 0; i < 16; i++) levels.push(0);

  function notifyRoomAudio() {
    if (disposed) return;
    try { document.dispatchEvent(new CustomEvent('roomaudio:state')); } catch (_) {}
  }

  // Satu-satunya penulis state UI tombol Suara agar aria-pressed, aria-label,
  // title, dan kelas room-audio-on tidak pernah berbeda-beda saat async settle.
  function syncSoundUi() {
    if (disposed) return;
    body.classList.toggle('room-audio-on', soundArmed);
    if (!soundBtn) return;
    soundBtn.setAttribute('aria-pressed', String(soundArmed));
    if (loadFailed) {
      soundBtn.disabled = true;
      soundBtn.setAttribute('aria-label', 'Musik ruang tidak dapat dimuat');
      soundBtn.title = 'Musik ruang tidak dapat dimuat';
      return;
    }
    soundBtn.setAttribute('aria-label', soundArmed ? 'Matikan musik ruang dengar' : 'Nyalakan musik ruang dengar');
    soundBtn.title = soundArmed ? 'Musik ruang: hidup' : 'Musik ruang: mati';
  }

  function onMediaError() {
    if (disposed) return;
    loadFailed = true;
    soundArmed = false;
    playToken++;
    if (audio && !audio.paused) audio.pause();
    syncSoundUi();
    notifyRoomAudio();
    kickAudioLoop();
  }

  function onRoomMediaState() {
    if (disposed) return;
    notifyRoomAudio();
    kickAudioLoop();
  }

  function ensureAudio() {
    if (audio) return audio;
    audio = new Audio('assets/room-demo.mp3');
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.72;
    ['play', 'pause', 'playing', 'canplay', 'waiting', 'emptied'].forEach(function (name) {
      audio.addEventListener(name, onRoomMediaState);
    });
    audio.addEventListener('error', onMediaError);
    return audio;
  }

  function ensureGraph() {
    if (audioCtx || !audio) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      audioCtx = new AC();
      var src = audioCtx.createMediaElementSource(audio);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.78;
      src.connect(analyser);
      analyser.connect(audioCtx.destination);
      freqData = new Uint8Array(analyser.frequencyBinCount);
      reactive = true;
    } catch (_) {
      reactive = false;
    }
  }

  function audioPlaying() {
    return !!(soundArmed && !loadFailed && audio && !audio.paused && !audio.ended && !audio.error && audio.readyState >= 2);
  }

  function spectrumTick(now) {
    audioRaf = 0;
    var activeAudio = audioPlaying();
    var rawDt = lastAudioNow ? Math.max(0, now - lastAudioNow) : 16.67;
    var dt = Math.min(120, Math.max(1, rawDt));
    var spinDt = Math.min(250, rawDt);
    lastAudioNow = now;
    if (activeAudio && !quiet()) {
      platterDeg = (platterDeg + (spinDt / 1000) * 200 * (0.86 + bass * 0.32)) % 3600;
    }
    // v3.15.40: peluruhan & serangan berbasis waktu (dt), bukan per-frame.
    // Pada 120Hz tidak 2x terlalu cepat, pada 30Hz / WebView hemat daya tidak
    // 2-4x lebih lambat; mid & high ikut diperiksa sebelum dinyatakan hening.
    var step = dt / 16.67;
    if (activeAudio && reactive && analyser && freqData) {
      analyser.getByteFrequencyData(freqData);
      var n = freqData.length;
      var bSum = 0, mSum = 0, hSum = 0;
      for (var k = 0; k < n; k++) {
        var v = freqData[k] / 255;
        if (k < 6) bSum += v;
        else if (k < 28) mSum += v;
        else hSum += v;
      }
      var aBass = 1 - Math.pow(0.65, step);
      var aMid = 1 - Math.pow(0.70, step);
      var aLvl = 1 - Math.pow(0.58, step);
      bass += (bSum / 6 - bass) * aBass;
      mid += (mSum / 22 - mid) * aMid;
      high += (hSum / Math.max(1, n - 28) - high) * aMid;
      for (var s = 0; s < 16; s++) {
        var bin = Math.min(n - 1, Math.floor(Math.pow(s / 15, 1.55) * (n * 0.78)));
        var target = clamp((freqData[bin] / 255) * 1.15, 0.04, 1);
        levels[s] += (target - levels[s]) * aLvl;
      }
    } else if (activeAudio) {
      // Fallback lembut bila Web Audio tidak tersedia.
      var beat = (Math.sin(now * 0.0052) + 1) * 0.5;
      var aFb = 1 - Math.pow(0.80, step);
      bass += (0.25 + beat * 0.3 - bass) * aFb;
      mid += (0.2 + (1 - beat) * 0.25 - mid) * aFb;
      high *= Math.pow(0.9, step);
      var aWave = 1 - Math.pow(0.75, step);
      for (var f = 0; f < 16; f++) {
        var wave = 0.18 + 0.22 * (Math.sin(now * 0.006 + f * 0.7) + 1) * 0.5;
        levels[f] += (wave - levels[f]) * aWave;
      }
    } else {
      // Peluruhan eksponensial berbasis waktu (elapsedMs): konsisten di 30/60/120Hz
      // maupun saat CPU sibuk, untuk ketiga kanal FFT maupun 16 bar spektrum.
      var dFft = Math.pow(0.86, step);
      var dLvl = Math.pow(0.82, step);
      bass *= dFft; mid *= dFft; high *= dFft;
      var settled = bass < 0.008 && mid < 0.008 && high < 0.008;
      for (var d = 0; d < 16; d++) {
        levels[d] *= dLvl;
        if (levels[d] < 0.01) levels[d] = 0; else settled = false;
      }
      if (settled) {
        bass = mid = high = 0;
        paintAudio(true);
        lastAudioNow = 0;
        return;
      }
    }
    paintAudio(false);
    audioRaf = requestAnimationFrame(spectrumTick);
  }

  function setBodyVar(name, value) {
    if (body.style.getPropertyValue(name) !== value) body.style.setProperty(name, value);
  }

  function paintAudio(finalZero) {
    var visual = quiet() ? 0 : 1;
    var zero = finalZero || quiet();
    setBodyVar('--room-bass', (zero ? 0 : bass * visual).toFixed(3));
    setBodyVar('--room-mid', (zero ? 0 : mid * visual).toFixed(3));
    setBodyVar('--room-high', (zero ? 0 : high * visual).toFixed(3));
    spectralMoteEnergy = zero ? 0 : clamp(bass * 0.52 + mid * 0.34 + high * 0.24, 0, 1);
    // Tiga kanal EQ (rendah / tengah / tinggi) dari bin FFT nyata untuk bar EQ
    // di chip hero, figur Act 2, dan kartu Act 3. Bernilai 0 saat hening sehingga
    // CSS menampilkan ketinggian istirahat yang tenang, bukan denyut GIF.
    var eqA = zero ? 0 : clamp((bass * 0.85 + levels[1] * 0.45) * 1.25, 0, 1);
    var eqB = zero ? 0 : clamp((mid * 0.85 + levels[6] * 0.45) * 1.25, 0, 1);
    var eqC = zero ? 0 : clamp((high * 1.05 + levels[11] * 0.5) * 1.25, 0, 1);
    setBodyVar('--room-eq-a', eqA.toFixed(3));
    setBodyVar('--room-eq-b', eqB.toFixed(3));
    setBodyVar('--room-eq-c', eqC.toFixed(3));
    if (!quiet()) {
      var spin = platterDeg.toFixed(2) + 'deg';
      if (spin !== lastSpinWritten) {
        lastSpinWritten = spin;
        body.style.setProperty('--room-spin', spin);
      }
    } else if (lastSpinWritten !== '0.00deg') {
      lastSpinWritten = '0.00deg';
      body.style.setProperty('--room-spin', '0deg');
    }
    for (var s = 0; s < spectrumBars.length; s++) {
      var lv = zero ? 0.06 : Math.max(0.06, levels[s % levels.length]);
      var tr = 'scaleY(' + lv.toFixed(3) + ')';
      if (spectrumBars[s].style.transform !== tr) spectrumBars[s].style.transform = tr;
    }
  }

  function kickAudioLoop() {
    if (!audioRaf) audioRaf = requestAnimationFrame(spectrumTick);
  }

  // AbortError (DOMException code 20) terjadi ketika play() yang masih menunggu
  // data dipotong oleh pause() (scroll menghentikan jelajah, tab disembunyikan),
  // load(), atau play() berikutnya. Ini alur kontrol normal, BUKAN audio rusak.
  // Pesan fallback menjaga WebView/Safari lama yang memakai DOMException generik.
  function isInterruptedPlay(err) {
    if (!err) return false;
    if (err.name === 'AbortError' || err.code === 20) return true;
    return /interrupted by (a call to pause|a new load|a new play)/i.test(String(err.message || ''));
  }

  function onPlayRejected(err, token) {
    // 1. Play() lama yang sudah digantikan percobaan baru, disarm, error media,
    //    atau pagehide: abaikan sepenuhnya agar tidak merusak state terkini.
    if (disposed || loadFailed || token !== playToken) return;
    if (audio && audio.error) return; // ditangani onMediaError()
    // 2. Interupsi pause()/load()/play() baru: pertahankan soundArmed & tombol!
    if (isInterruptedPlay(err)) return;
    // 3. Pengguna memang sudah mematikan Suara sebelum promise ini settle.
    if (!soundArmed) return;
    // 4. Kegagalan nyata (mis. NotAllowedError kebijakan autoplay / NotSupportedError):
    //    cabut arm dan sinkronkan seluruh atribut tombol secara konsisten.
    soundArmed = false;
    if (audio && !audio.paused) audio.pause();
    syncSoundUi();
    notifyRoomAudio();
  }

  function tryPlayAudio() {
    if (!soundArmed || loadFailed || disposed) return;
    var el = ensureAudio();
    if (loadFailed || disposed) return;
    var token = ++playToken;
    ensureGraph();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    var p;
    try {
      p = el.play();
    } catch (err) {
      onPlayRejected(err, token);
      return;
    }
    if (p && typeof p.then === 'function') {
      p.then(function () {
        if (disposed || token !== playToken || !soundArmed || loadFailed) return;
        kickAudioLoop();
      }, function (err) {
        onPlayRejected(err, token);
      });
    }
    kickAudioLoop();
  }

  function setSound(on) {
    if (disposed) return;
    // Invalidasi promise play() sebelumnya SEBELUM pause()/play() dipanggil.
    playToken++;
    soundArmed = !!on && !loadFailed;
    syncSoundUi();
    if (soundArmed) {
      tryPlayAudio();
      // Jika halaman belum sedang berjalan, mulai perjalanan halaman juga
      // (kecuali reduced-motion, di mana musik tetap bisa diputar mandiri).
      if (!quiet() && mainToggle && !body.classList.contains('exp-playing') && !mainToggle.disabled) {
        mainToggle.click();
      }
    } else if (audio) {
      if (!audio.paused) audio.pause();
      kickAudioLoop();
    }
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', function () {
      setSound(!soundArmed);
    });
  }

  // Sinkronkan audio dengan tombol Play/Pause transport halaman.
  var playClassObserver = new MutationObserver(function () {
    var pagePlaying = body.classList.contains('exp-playing');
    if (!soundArmed || !audio) return;
    if (pagePlaying) {
      if (audio.paused) tryPlayAudio();
    } else if (!audio.paused) {
      audio.pause();
      kickAudioLoop();
    }
  });
  playClassObserver.observe(body, { attributes: true, attributeFilter: ['class'] });

  /* ------------------------------------------------------------------------
     3. PIRINGAN INTERAKTIF ACT 4 (scratch to scrub + needle toggle)
     ------------------------------------------------------------------------ */
  var scratchTracking = false;
  var scratching = false;
  var scratchPointerId = null;
  var scratchPointerType = 'mouse';
  var scratchX = 0;
  var scratchY = 0;
  var scratchStartP = 0;
  var scratchMoved = false;
  var suppressScratchClick = false;
  var scratchLastX = 0;
  var scratchVel = 0;
  var scratchRpm = 0;

  function notifyScratch() {
    if (disposed) return;
    try { document.dispatchEvent(new CustomEvent('roomscratch:state')); } catch (_) {}
  }

  if (peakCanvas) {
    function beginScratch(e) {
      scratching = true;
      scratchMoved = true;
      scratchLastX = e ? e.clientX : scratchX;
      scratchVel = 0;
      scratchRpm = 0;
      peakStage && peakStage.classList.add('is-scratching');
      if (body.classList.contains('exp-playing') && mainToggle) mainToggle.click();
      if (e && e.cancelable) e.preventDefault();
      if (scratchPointerType !== 'mouse') {
        try { peakCanvas.setPointerCapture(scratchPointerId); } catch (_) {}
      }
      notifyScratch();
    }
    peakCanvas.addEventListener('pointerdown', function (e) {
      if (quiet() || scratchTracking) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      scratchTracking = true;
      scratching = false;
      scratchMoved = false;
      scratchPointerId = e.pointerId;
      scratchPointerType = e.pointerType || 'mouse';
      scratchX = e.clientX;
      scratchY = e.clientY;
      scratchLastX = e.clientX;
      scratchVel = 0;
      scratchRpm = 0;
      scratchStartP = window.ExperienceTransport ? window.ExperienceTransport.getState().progress : 0;
      // Mouse langsung menggosok seperti sebelumnya; sentuhan/pen menunggu niat
      // horizontal (>8px dan >1.2x |dy|) agar gulir vertikal (touch-action:
      // pan-y di CSS) dan ketuk untuk play/pause tetap native.
      if (scratchPointerType === 'mouse') beginScratch(e);
    });
    window.addEventListener('pointermove', function (e) {
      if (!scratchTracking || e.pointerId !== scratchPointerId) return;
      var dx = e.clientX - scratchX;
      var dy = e.clientY - scratchY;
      if (!scratching) {
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) beginScratch(e);
        else if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          scratchTracking = false;
          scratchPointerId = null;
          return;
        } else return;
      }
      if (Math.abs(dx) > 2) scratchMoved = true;
      // Laju gosokan instan (px/event) diterjemahkan ke deviasi RPM bertanda:
      // menarik ke kanan mempercepat piringan, ke kiri memundurkannya; berhenti
      // menggerakkan tangan mengembalikan laju mendekati 33⅓ rpm.
      var stepX = e.clientX - scratchLastX;
      scratchLastX = e.clientX;
      scratchVel = scratchVel * 0.45 + stepX * 0.55;
      scratchRpm = clamp(scratchVel * 5.5, -45, 66);
      notifyScratch();
      if (!window.ExperienceTransport) return;
      var span = Math.max(320, window.innerWidth || 1024);
      window.ExperienceTransport.seek(scratchStartP + (dx / span) * 0.28);
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    var endScratch = function (e) {
      if (!scratchTracking || (e && e.pointerId !== scratchPointerId)) return;
      var wasScratching = scratching;
      scratchTracking = false;
      scratching = false;
      scratchPointerId = null;
      scratchVel = 0;
      scratchRpm = 0;
      peakStage && peakStage.classList.remove('is-scratching');
      if (wasScratching) notifyScratch();
      if (wasScratching && scratchMoved) {
        suppressScratchClick = true;
        setTimeout(function () { suppressScratchClick = false; }, 140);
      }
    };
    window.addEventListener('pointerup', endScratch, { passive: true });
    window.addEventListener('pointercancel', endScratch, { passive: true });
    peakCanvas.addEventListener('click', function (e) {
      if (suppressScratchClick || scratchMoved) {
        suppressScratchClick = false;
        scratchMoved = false;
        if (e) { e.stopPropagation(); e.preventDefault(); }
        return;
      }
      if (quiet() || !mainToggle || mainToggle.disabled) return;
      mainToggle.click();
    });
  }

  /* ------------------------------------------------------------------------
     Lifecycle
     ------------------------------------------------------------------------ */
  window.addEventListener('resize', resizeMotes, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (disposed) return;
    syncMotes();
    // Menyembunyikan tab saat play() masih memuat juga memicu AbortError pada
    // promise yang tertunda; onPlayRejected mempertahankan soundArmed agar saat
    // kembali ke tab ini jelajah/audio bisa dilanjutkan tanpa arm terlepas.
    if (document.hidden && audio && !audio.paused) audio.pause();
    else if (!document.hidden && soundArmed && body.classList.contains('exp-playing')) tryPlayAudio();
  });
  if (reduceQuery.addEventListener) {
    reduceQuery.addEventListener('change', function () {
      syncMotes();
      paintAudio(false);
      if (quiet() && soundArmed && body.classList.contains('exp-playing') && mainToggle) {
        // experience.js menghentikan auto-scroll pada reduced-motion; audio ikut jeda.
        setSound(false);
      }
    });
  }
  window.addEventListener('pagehide', function () {
    disposed = true;
    playToken++;
    if (raf) cancelAnimationFrame(raf);
    if (audioRaf) cancelAnimationFrame(audioRaf);
    raf = audioRaf = 0;
    running = false;
    playClassObserver.disconnect();
    if (audio) audio.pause();
  });

  window.ExperienceRoom = {
    setSound: setSound,
    getState: function () {
      return {
        soundArmed: soundArmed,
        audioPlaying: audioPlaying(),
        playToken: playToken,
        loadFailed: loadFailed,
        reactive: reactive,
        bass: Number(bass.toFixed(3)),
        mid: Number(mid.toFixed(3)),
        high: Number(high.toFixed(3)),
        spectralMoteEnergy: Number(spectralMoteEnergy.toFixed(3)),
        platterDeg: Number(platterDeg.toFixed(2)),
        motes: motes.length,
        animating: running && !quiet(),
        scratching: scratching,
        scratchRpm: Number(scratchRpm.toFixed(2)),
        scratchBend: Number(clamp(scratchVel / 24, -1, 1).toFixed(3))
      };
    }
  };

  resizeMotes();
  syncMotes();
  paintAudio(true);
})();
