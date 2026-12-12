(() => {
  // v3.15.40 · scroll-craft recognition at first paint (devices.md):
  // Halaman sudah di-prerender penuh, jadi tidak boleh menahan pengunjung
  // 2,2–3,3 detik di layar kosong. Kunjungan berikutnya dalam sesi (atau
  // reduced-motion) dilepas sebelum paint lewat .splash-skip di <head>;
  // kunjungan pertama hanya menampilkan cap merek singkat (>=300ms, maks
  // 750ms) sampai hero siap digambar, lalu lenyap dalam 420ms.
  const splash = document.getElementById("site-splash");
  if (splash) {
    const rootEl = document.documentElement;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("ra_splash_seen") === "1"; } catch (_) {}
    window.__raSplashStart = Math.round(performance.now());
    const skip = seen || reduced || rootEl.classList.contains("splash-skip");
    try { sessionStorage.setItem("ra_splash_seen", "1"); } catch (_) {}
    if (skip) {
      rootEl.classList.add("splash-skip");
      splash.remove();
      window.__raSplashMs = Math.round(performance.now());
    } else {
      const started = performance.now();
      window.__raSplashStart = Math.round(started);
      const fill = document.getElementById("splash-fill");
      const percent = document.getElementById("splash-percent");
      let finished = false;
      let closing = false;
      let frame = 0;
      let safetyTimer = 0;
      let readyTimer = 0;
      const draw = (value) => {
        if (percent) percent.textContent = `${String(value).padStart(2, "0")}%`;
        if (fill) fill.style.transform = `scaleX(${value / 100})`;
      };
      const tick = (now) => {
        if (closing) return;
        draw(Math.min(99, Math.max(1, Math.floor(1 + ((now - started) / 420) * 99))));
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      const finishSplash = () => {
        if (finished) return;
        finished = true;
        clearTimeout(safetyTimer);
        clearTimeout(readyTimer);
        const wait = Math.max(0, 260 - (performance.now() - started));
        readyTimer = setTimeout(() => {
          closing = true;
          cancelAnimationFrame(frame);
          draw(100);
          splash.classList.add("is-done");
          setTimeout(() => {
            splash.remove();
            window.__raSplashMs = Math.round(performance.now());
          }, 320);
        }, wait);
      };
      const whenHeroPainted = () => {
        requestAnimationFrame(finishSplash);
      };
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(whenHeroPainted).catch(whenHeroPainted);
      } else if (document.readyState === "complete") {
        whenHeroPainted();
      } else {
        window.addEventListener("load", whenHeroPainted, { once: true });
      }
      safetyTimer = setTimeout(finishSplash, 450);
    }
  }

  const T = window.TEKS;
  if (!T) return;

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const ICONS = {
    backTop:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    menu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    moon:
      '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><mask id="ra-moon-cut"><rect width="100" height="100" fill="#000"/><circle cx="50" cy="50" r="35" fill="#fff"/><circle cx="64" cy="38" r="28" fill="#000"/></mask></defs><circle cx="50" cy="50" r="35" style="fill:var(--moon-fill,#f2cf5a)" mask="url(#ra-moon-cut)"/><circle cx="24" cy="34" r="3.4" style="fill:var(--moon-fill,#f2cf5a)" opacity=".85"/><circle cx="20" cy="62" r="2.4" style="fill:var(--moon-fill,#f2cf5a)" opacity=".7"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4v10.2a3.2 3.2 0 1 1-3.1-3.2"/><path d="M14 4c.5 2.8 2.2 4.4 5 4.8"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 11.8a8.1 8.1 0 0 1-11.9 7L4 20l1.2-4.1a8.1 8.1 0 1 1 15-4.1Z"/><path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.2.6l-.5.6c-.1.2-.1.4 0 .6.5.8 1.1 1.4 1.9 1.9.2.1.4.1.6-.1l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.3.5 0 .4-.3.9-.7 1.1-.4.3-.9.4-1.4.2-1.6-.5-3-1.4-4.2-2.6-1.1-1.1-2-2.5-2.4-4-.1-.3 0-.7.2-1Z"/></svg>',
  };


  /* ------------------------------------------------------------------ *
   * Stickman kecil — berjalan masuk, mendorong sakelar, lalu pergi.
   * Versi ringan: SVG + Web Animations API (digerakkan browser/compositor).
   * Tanpa canvas, tanpa requestAnimationFrame, tanpa audio.
   * Animasi hanya hidup saat dipicu klik, lalu berhenti sendiri.
   * ------------------------------------------------------------------ */
  const STICKMAN = `
    <svg class="walker" id="walker" viewBox="0 0 22 40" aria-hidden="true" focusable="false">
      <g class="wk-flip">
        <g class="wk-bob">
          <g transform="translate(11,24)"><g class="wk-leg wk-leg-a"><line x1="0" y1="0" x2="0" y2="14"/></g></g>
          <g transform="translate(11,24)"><g class="wk-leg wk-leg-b"><line x1="0" y1="0" x2="0" y2="13.4"/></g></g>
          <g transform="translate(11,13)"><g class="wk-arm wk-arm-a"><line x1="0" y1="0" x2="0" y2="9.4"/></g></g>
          <g transform="translate(11,13)"><g class="wk-arm wk-arm-b"><line x1="0" y1="0" x2="0" y2="9.4"/></g></g>
          <line class="wk-body" x1="11" y1="9" x2="11" y2="24"/>
          <circle class="wk-head" cx="11" cy="5.6" r="3.6"/>
        </g>
      </g>
    </svg>`;

  /* ------------------------------------------------------------------ *
   * Garis kontur peta topografi — bidang latar hero (dekoratif).
   * Dua gugus "gunung" dari lingkaran ketinggian konsentris, plus satu
   * penanda puncak kecil. Digambar tipis; warna diatur dari CSS.
   * ------------------------------------------------------------------ */
  const CONTOUR_SVG = `
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" focusable="false">
      <g transform="translate(310 250) rotate(-8)">
        <ellipse rx="46" ry="32"/>
        <ellipse rx="92" ry="63" transform="rotate(6)"/>
        <ellipse rx="140" ry="96" transform="rotate(-5)"/>
        <ellipse rx="190" ry="130" transform="rotate(8)"/>
        <ellipse rx="245" ry="168" transform="rotate(-6)"/>
        <path class="ct-flag" d="M0 -32 L0 -52 L16 -46 L0 -40 Z"/>
      </g>
      <g transform="translate(920 560) rotate(7)">
        <ellipse rx="52" ry="36"/>
        <ellipse rx="104" ry="72" transform="rotate(-7)"/>
        <ellipse rx="158" ry="110" transform="rotate(5)"/>
        <ellipse rx="214" ry="149" transform="rotate(-8)"/>
        <ellipse rx="272" ry="190" transform="rotate(6)"/>
      </g>
    </svg>`;

  /* ------------------------------------------------------------------ *
   * Tema (mode gelap / terang)
   * ------------------------------------------------------------------ */
  const THEME_KEY = "ra-theme";
  const THEME_COLOR = { light: "#ebebea", dark: "#121214" };

  const readStored = () => {
    try {
      const v = localStorage.getItem(THEME_KEY);
      return v === "dark" || v === "light" ? v : null;
    } catch (e) {
      return null;
    }
  };

  const systemDark = () =>
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  const isDarkActive = () => {
    const stored = readStored();
    if (stored) return stored === "dark";
    return systemDark();
  };

  const syncThemeColor = () => {
    const dark = isDarkActive();
    const metas = document.querySelectorAll('meta[name="theme-color"]');
    const target = dark ? THEME_COLOR.dark : THEME_COLOR.light;
    if (!metas.length) return;
    // Setelah pengguna memilih tema secara manual, satu meta sudah cukup:
    // nilai media-based tidak lagi relevan.
    if (readStored()) {
      metas[0].removeAttribute("media");
      Array.from(metas)
        .slice(1)
        .forEach((m) => m.remove());
    }
    metas[0].setAttribute("content", target);
  };

  if (T.meta) {
    if (T.meta.lang) document.documentElement.lang = T.meta.lang;
    if (T.meta.title) document.title = T.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && T.meta.description) descMeta.setAttribute("content", T.meta.description);
  }

  const skipLink = document.getElementById("skip-link");
  if (skipLink) skipLink.textContent = T.a11y.skipLink;

  const backTop = document.getElementById("back-top");
  if (backTop) {
    backTop.setAttribute("aria-label", T.a11y.backTop);
    backTop.innerHTML = ICONS.backTop;
  }

  const header = document.getElementById("site-header");
  if (header) {
    const navLinksHtml = T.header.nav
      .map((item) => `<a href="${esc(item.href)}">${esc(item.label)}</a>`)
      .join("");
    const brandMarkInner = T.header.photo
      ? `<img class="brand-avatar" src="${esc(T.header.photo)}" alt="" width="30" height="30" decoding="async" />`
      : esc(T.header.mark);
    header.innerHTML = `
      <div class="header-inner">
        <a class="brand" href="#home" aria-label="${esc(T.a11y.brandHome)}"><span class="brand-mark" aria-hidden="true">${brandMarkInner}</span><span>${esc(T.header.brandName)}</span></a>
        <div class="header-right">
          <nav class="nav" id="nav" aria-label="${esc(T.a11y.mainNav)}">${navLinksHtml}</nav>
          <button class="theme-toggle" id="theme-toggle" type="button" role="switch" aria-checked="false" aria-label="${esc(T.a11y.themeSwitch)}" title="${esc(T.a11y.themeToDark)}">
            <span class="theme-knob" aria-hidden="true">
              <span class="ti i-moon">${ICONS.moon}</span>
            </span>
          </button>
          <button class="menu-toggle" type="button" aria-label="${esc(T.a11y.menuOpen)}" aria-expanded="false" aria-controls="nav">
            ${ICONS.menu}
          </button>
        </div>
      </div>
      ${STICKMAN}
    `;
  }

  const main = document.getElementById("home");
  if (main) {
    const heroActionsHtml = T.hero.actions
      .map(
        (btn) =>
          `<a class="button button-${esc(btn.variant)}" href="${esc(btn.href)}">${esc(btn.label)} <span aria-hidden="true">${esc(btn.icon)}</span></a>`
      )
      .join("");

    // Pecah judul hero per huruf untuk keluar kinetik berjenjang saat di-scroll.
    // Pembaca layar membaca satu kata utuh lewat aria-label; textContent tetap
    // identik sehingga prerender SEO dan audit heading tidak berubah.
    const heroTitleText = String(T.hero.title || "");
    const heroTitleCharsHtml = Array.from(heroTitleText)
      .map(
        (ch, i) =>
          `<span class="hero-char" style="--ci:${i}" aria-hidden="true">${ch === " " ? "&nbsp;" : esc(ch)}</span>`
      )
      .join("");

    const socialsHtml = T.about.socials
      .map(
        (s) => `
          <a class="social-card" data-net="${esc(s.icon)}" href="${esc(s.href)}" target="_blank" rel="noopener noreferrer">
            <span class="social-card-icon" aria-hidden="true">${ICONS[s.icon] || ""}</span>
            <span class="social-card-text">
              <span class="social-card-name">${esc(s.name)}</span>
              <span class="social-card-handle">${esc(s.handle || "")}</span>
            </span>
          </a>`
      )
      .join("");

    const factsHtml = T.about.facts
      .map((f) => `<div class="fact"><b>${esc(f.label)}</b><span>${esc(f.value)}</span></div>`)
      .join("");

    const chipsHtml = T.about.chips.map((c) => `<span>${esc(c)}</span>`).join("");

    const projectCardHtml = (p) => `
        <a class="project-card${p.featuredWide ? " project-wide" : ""}" href="${esc(p.href)}" target="_blank" rel="noopener noreferrer" data-categories="${esc((p.categories || []).join(" "))}" data-live="${p.live === false ? "0" : "1"}">
          <div class="project-thumb">
            <img src="${esc(p.preview)}" alt="Preview ${esc(p.title)}" width="640" height="400" loading="lazy" decoding="async" />
          </div>
          <div class="project-body">
            <div class="project-meta-row">
              <span class="project-badge"><span class="project-no">${esc(p.no)}</span> ${esc(p.tag)}</span>
              <span class="project-open">${esc(T.projects.ctaLabel)} <span aria-hidden="true">${esc(T.projects.arrow)}</span></span>
            </div>
            <h3 class="project-title">${esc(p.title)}</h3>
            <p class="project-domain">${esc(p.domain)}</p>
            <p class="project-desc">${esc(p.description)}</p>
            ${
              p.stack && p.stack.length
                ? `<ul class="project-stack">${p.stack
                    .map((s) => `<li>${esc(s)}</li>`)
                    .join("")}</ul>`
                : ""
            }
          </div>
        </a>`;

    const projectsGridHtml = T.projects.items.map(projectCardHtml).join("");

    const filtersHtml = T.projects.filters
      .map(
        (flt, i) =>
          `<button type="button" class="filter-btn${i === 0 ? " is-active" : ""}" data-filter="${esc(flt.id)}" aria-pressed="${i === 0 ? "true" : "false"}">${esc(flt.label)}</button>`
      )
      .join("");

    const christyLinksHtml = T.christy.links
      .map(
        (l) =>
          `<a class="button button-${esc(l.variant)}" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`
      )
      .join("");

    const christySpecsHtml = T.christy.specs
      .map(
        (s) =>
          `<div class="spec-cell"><span class="spec-val">${esc(s.value)}</span><span class="spec-lbl">${esc(s.label)}</span></div>`
      )
      .join("");

    const christyCommandsHtml = T.christy.commands
      .map(
        (c) =>
          `<li class="cmd-row"><span class="cmd-key">${esc(c.cmd)}</span><span class="cmd-val">${esc(c.desc)}</span></li>`
      )
      .join("");

    const focusItemsHtml = T.interests.items
      .map(
        (item) => `
        <li class="focus-item">
          <span class="focus-no">${esc(item.no)}</span>
          <div>
            <strong>${esc(item.name)}</strong>
            <span>${esc(item.detail)}</span>
          </div>
        </li>`
      )
      .join("");

    const peaksHtml = T.hiking.peaks
      .map(
        (pk) =>
          `<li class="peak-row"><span class="peak-name">${esc(pk.name)}</span><span class="peak-height">${esc(pk.height)}</span><div class="peak-bar"><span style="--w:${esc(pk.width)}"></span></div></li>`
      )
      .join("");

    /* Profil punggungan gunung dari ketinggian ASLI di teks.js (dekoratif,
       aria-hidden). Digambar mengikuti --sc-p dan dilalui titik pendaki yang
       tersinkron dengan altimeter halaman di scrollcraft-living.js. */
    const ridgePeaks = (T.hiking.peaks || [])
      .map((pk) => ({ name: pk.name, mdpl: parseInt(String(pk.height).replace(/\D/g, ""), 10) || 0 }))
      .filter((pk) => pk.mdpl > 0);
    let hikingRidgeHtml = "";
    if (ridgePeaks.length) {
      const maxMdpl = Math.max(...ridgePeaks.map((pk) => pk.mdpl));
      const floorY = 82;
      const spanX = 260;
      const pts = [
        { x: 8, y: floorY, mdpl: 0 },
        ...ridgePeaks.map((pk, i) => ({
          x: +(34 + (i * spanX) / Math.max(ridgePeaks.length - 1, 1)).toFixed(1),
          y: +(floorY - 8 - (pk.mdpl / maxMdpl) * 56).toFixed(1),
          mdpl: pk.mdpl,
        })),
        { x: 312, y: floorY, mdpl: 0 },
      ];
      // Catmull-Rom ke kubik Bezier (tegangan lembut) agar lereng tampak alami.
      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[Math.max(0, i - 1)];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[Math.min(pts.length - 1, i + 2)];
        const c1x = +(p1.x + (p2.x - p0.x) / 6).toFixed(1);
        const c1y = +(p1.y + (p2.y - p0.y) / 6).toFixed(1);
        const c2x = +(p2.x - (p3.x - p1.x) / 6).toFixed(1);
        const c2y = +(p2.y - (p3.y - p1.y) / 6).toFixed(1);
        d += ` C ${c1x} ${c1y} ${c2x} ${c2y} ${p2.x} ${p2.y}`;
      }
      const markers = pts
        .slice(1, -1)
        .map(
          (pt, i) =>
            `<line class="ridge-drop" x1="${pt.x}" y1="${pt.y}" x2="${pt.x}" y2="${floorY}" /><g class="ridge-pt" data-peak-index="${i}" transform="translate(${pt.x} ${pt.y})"><circle r="3.4"></circle></g>`
        )
        .join("");
      hikingRidgeHtml = `<div class="ridge-wrap" aria-hidden="true"><svg class="ridge-svg" viewBox="0 0 320 88" focusable="false"><line class="ridge-base" x1="0" y1="${floorY}" x2="320" y2="${floorY}" /><path class="ridge-area" d="${d} L 312 86 L 8 86 Z" /><path class="ridge-line" pathLength="1" d="${d}" />${markers}<g class="ridge-hiker" transform="translate(8 ${floorY})"><path class="ridge-hiker-pole" d="M 0 -10.5 L 0 -6.5"></path><circle class="ridge-hiker-ring" r="6.5"></circle><circle class="ridge-hiker-dot" r="2.8"></circle></g></svg></div>`;
    }

    const timelineItems = (T.timeline && T.timeline.items) || [];
    const firstMilestone = timelineItems[0] || { date: "", title: "", detail: "" };
    const lastMilestone = timelineItems[timelineItems.length - 1] || firstMilestone;
    const renderArtifactTags = (tags) =>
      (Array.isArray(tags) ? tags : [])
        .map((tag) => `<span class="tl-comp-tag">${esc(tag)}</span>`)
        .join("");

    const timelineHtml = timelineItems
      .map((t, i) => {
        const art = t.artifact || null;
        const inlineArt = art
          ? `<div class="tl-inline-artifact" id="tl-inline-${i}">
              <div class="tl-inline-artifact-inner">
                <span class="tl-comp-artifact-label">Artefak terkait</span>
                <strong class="tl-comp-artifact-name">${esc(art.label)}</strong>
                <p class="tl-comp-artifact-note">${esc(art.note || "")}</p>
                <span class="tl-comp-tags">${renderArtifactTags(art.tags)}</span>
                <a class="tl-comp-link tl-inline-link" href="${esc(art.href)}"${art.external ? ' target="_blank" rel="noopener noreferrer"' : ""}${art.filter ? ` data-tl-filter="${esc(art.filter)}"` : ""}>${esc(art.cta)} <span aria-hidden="true">↗</span></a>
              </div>
            </div>`
          : "";
        return `
          <li class="tl-item" data-tl-index="${i}">
            <button type="button" class="tl-item-btn" data-tl-select="${i}" aria-pressed="false"${art ? ` aria-controls="tl-inline-${i}"` : ""}>
              <span class="tl-date">${esc(t.date)}</span>
              <span class="tl-body">
                <strong>${esc(t.title)}</strong>
                <span class="tl-detail">${esc(t.detail)}</span>
              </span>
              ${art ? '<span class="tl-item-cue" aria-hidden="true">Lihat artefak</span>' : ""}
            </button>
            ${inlineArt}
          </li>`;
      })
      .join("");

    const firstArt = firstMilestone.artifact || {
      label: "Kumpulan Karya",
      note: "",
      tags: [],
      cta: "Lihat karya",
      href: "#projects",
    };

    const timelineCompanionHtml = timelineItems.length
      ? `<aside class="tl-companion" aria-label="Catatan perjalanan yang sedang dibaca">
          <div class="tl-companion-inner">
            <div class="tl-comp-head">
              <span class="tl-comp-label">Catatan Perjalanan</span>
              <span class="tl-comp-head-right">
                <button type="button" class="tl-comp-reset" id="tlCompReset" hidden>Ikuti gulir ↺</button>
                <span class="tl-comp-stamp" id="tlCompStamp">${esc(firstMilestone.date)}</span>
              </span>
            </div>
            <strong class="tl-comp-title" id="tlCompTitle">${esc(firstMilestone.title)}</strong>
            <div class="tl-comp-artifact">
              <span class="tl-comp-artifact-label">Artefak terkait · <span id="tlCompStep">1/${timelineItems.length}</span></span>
              <strong class="tl-comp-artifact-name" id="tlCompArtName">${esc(firstArt.label)}</strong>
              <p class="tl-comp-detail" id="tlCompDetail">${esc(firstArt.note || firstMilestone.detail)}</p>
              <span class="tl-comp-tags" id="tlCompTags">${renderArtifactTags(firstArt.tags)}</span>
            </div>
            <div class="tl-comp-track" aria-hidden="true">${timelineItems.map(() => "<i></i>").join("")}</div>
            <div class="tl-comp-foot">
              <span class="tl-comp-range">${esc(firstMilestone.date)} · ${esc(lastMilestone.date)}</span>
              <a class="tl-comp-link" id="tlCompLink" href="${esc(firstArt.href)}"${firstArt.external ? ' target="_blank" rel="noopener noreferrer"' : ""}${firstArt.filter ? ` data-tl-filter="${esc(firstArt.filter)}"` : ""}>${esc(firstArt.cta)} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </aside>`
      : "";

    const socialChips = ((T.about && T.about.socials) || [])
      .filter((s) => s && s.href && s.icon !== "whatsapp")
      .map((s) => ({ label: `${s.name} ↗`, href: s.href }));
    const contactSecondary =
      (T.contact && Array.isArray(T.contact.secondary) && T.contact.secondary.length
        ? T.contact.secondary
        : socialChips) || [];
    const contactSecondaryHtml = contactSecondary
      .map(
        (s) =>
          `<a class="contact-chip" href="${esc(s.href)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>`
      )
      .join("");

    const hikingPeaks = (T.hiking && T.hiking.peaks) || [];
    const summitPeak = hikingPeaks[hikingPeaks.length - 1] || null;
    const summitHeightParts = summitPeak ? /^([\d.]+)(.*)$/.exec(String(summitPeak.height).trim()) : null;
    const contactSummitHtml = summitPeak
      ? `<aside class="contact-summit" aria-label="Puncak pendakian tertinggi Riki">
          <div class="cs-top">
            <span class="cs-dot" aria-hidden="true"></span>
            <span>Basecamp Terakhir · Terbuka Kolaborasi</span>
          </div>
          <div class="cs-altitude">
            <strong>${esc(summitHeightParts ? summitHeightParts[1] : summitPeak.height)}</strong>
            <span>${esc(summitHeightParts ? summitHeightParts[2].trim() : "mdpl")}</span>
          </div>
          <p class="cs-peak">${esc(summitPeak.name)} · ${hikingPeaks.length} puncak tercatat</p>
          <svg class="cs-ridge" viewBox="0 0 240 48" aria-hidden="true" focusable="false">
            <path class="cs-ridge-fill" d="M4 42 L48 32 L86 35 L128 22 L168 24 L214 8 L236 42 Z" />
            <path class="cs-ridge-line" pathLength="1" d="M4 42 L48 32 L86 35 L128 22 L168 24 L214 8" />
            <g class="cs-flag" transform="translate(214 8)">
              <line x1="0" y1="0" x2="0" y2="-13" />
              <path d="M0 -13 L10 -10 L0 -7 Z" />
            </g>
          </svg>
          <p class="cs-note">${esc(T.footer ? T.footer.note : T.hero.subtitle)}</p>
        </aside>`
      : "";

    /* --- Babak puncak: PENDAKIAN 2.023 mdpl ---------------------------------
       Dibangun murni dari TEKS.hiking.peaks (5 puncak asli). Posisi X tiap
       puncak sebanding dengan ketinggiannya (0..summit) sehingga titik pendaki
       yang bergerak linear terhadap ketinggian selalu tepat di atas garis rute. */
    const ascentData = T.ascent || null;
    let ascentHtml = "";
    if (ascentData && ridgePeaks.length) {
      const maxMdpl = ridgePeaks[ridgePeaks.length - 1].mdpl;
      const x0 = 36;
      const x1 = 1164;
      const y0 = 356;
      const y1 = 78;
      const xFor = (mdpl) => +(x0 + (mdpl / maxMdpl) * (x1 - x0)).toFixed(1);
      const yFor = (mdpl) => +(y0 - (mdpl / maxMdpl) * (y0 - y1)).toFixed(1);
      // Titik antar-puncak (saddle & bahu gunung) membuat profil terasa seperti
      // jalur pendakian sungguhan — naik, turun ke leher gunung, lalu mendaki
      // lagi — sementara setiap puncak tetap berada pada koordinat ketinggiannya.
      const peakPt = (idx) => ({ x: xFor(ridgePeaks[idx].mdpl), y: yFor(ridgePeaks[idx].mdpl), mdpl: ridgePeaks[idx].mdpl, name: ridgePeaks[idx].name });
      const midPt = (a, b, t, dy) => ({
        x: +(a.x + (b.x - a.x) * t).toFixed(1),
        y: +(a.y + (b.y - a.y) * t + dy).toFixed(1),
        mdpl: 0,
      });
      const p0 = { x: x0, y: y0, mdpl: 0 };
      const p1 = peakPt(0);
      const p2 = peakPt(1);
      const p3 = peakPt(2);
      const p4 = peakPt(3);
      const p5 = peakPt(4);
      const routePts = [
        p0,
        midPt(p0, p1, 0.42, 14),
        p1,
        midPt(p1, p2, 0.55, 7),
        p2,
        p3,
        midPt(p3, p4, 0.28, 24),
        midPt(p3, p4, 0.62, -12),
        midPt(p3, p4, 0.82, 8),
        p4,
        midPt(p4, p5, 0.30, 18),
        midPt(p4, p5, 0.68, -10),
        p5,
      ];
      let routeD = `M ${routePts[0].x} ${routePts[0].y}`;
      for (let i = 0; i < routePts.length - 1; i++) {
        const p0 = routePts[Math.max(0, i - 1)];
        const p1 = routePts[i];
        const p2 = routePts[i + 1];
        const p3 = routePts[Math.min(routePts.length - 1, i + 2)];
        const c1x = +(p1.x + (p2.x - p0.x) / 6).toFixed(1);
        const c1y = +(p1.y + (p2.y - p0.y) / 6).toFixed(1);
        const c2x = +(p2.x - (p3.x - p1.x) / 6).toFixed(1);
        const c2y = +(p2.y - (p3.y - p1.y) / 6).toFixed(1);
        routeD += ` C ${c1x} ${c1y} ${c2x} ${c2y} ${p2.x} ${p2.y}`;
      }
      const fmtMdpl = (n) => new Intl.NumberFormat("id-ID").format(n);
      // Posisi label diatur per puncak supaya Pokura, Buu Oge, dan Bulu Lolo
      // yang berdekatan tidak pernah saling menimpa (desktop & HP).
      const labelLayout = [
        { anchor: "end", dx: -12, nameY: 28, mdplY: 42 },     // Pokura: kiri-bawah garis
        { anchor: "end", dx: -14, nameY: -22, mdplY: -8 },    // Buu Oge: kiri-atas garis
        { anchor: "start", dx: 16, nameY: -18, mdplY: -4 },   // Bulu Lolo: kanan-atas
        { anchor: "middle", dx: 0, nameY: -26, mdplY: -12 },  // Toro Ngkilo Koloi: atas
        { anchor: "end", dx: -24, nameY: -22, mdplY: -8 },    // Telaga Angin: kiri-atas puncak, bebas dari garis & bendera
      ];
      const summitIndex = ridgePeaks.length - 1;
      const ascentMarkers = routePts
        .filter((pt) => pt.mdpl > 0)
        .map((pt, i) => {
          const isSummit = i === summitIndex;
          const lay = labelLayout[i] || labelLayout[labelLayout.length - 1];
          return `<g class="ascent-pt" data-mdpl="${pt.mdpl}" data-peak-index="${i}" transform="translate(${pt.x} ${pt.y})">
            <line class="ascent-pt-drop" x1="0" y1="0" x2="0" y2="${y0 - pt.y}"></line>
            <circle class="ascent-pt-hit" r="22"></circle>
            <circle class="ascent-pt-halo" r="11"></circle>
            <circle class="ascent-pt-dot" r="4.2"></circle>
            <text class="ascent-pt-name" x="${lay.dx}" y="${lay.nameY}" text-anchor="${lay.anchor}">${esc(pt.name)}</text>
            <text class="ascent-pt-mdpl" x="${lay.dx}" y="${lay.mdplY}" text-anchor="${lay.anchor}">${fmtMdpl(pt.mdpl)} mdpl</text>
            ${isSummit ? '<g class="ascent-flag" transform="translate(0 -2)"><line x1="0" y1="0" x2="0" y2="-28"></line><path d="M0 -28 L16 -23 L0 -18 Z"></path></g>' : ""}
          </g>`;
        })
        .join("");
      const ascentTicks = routePts
        .filter((pt) => pt.mdpl > 0)
        .map(
          (pt) =>
            `<i class="ascent-tick" data-mdpl="${pt.mdpl}" style="left:${((pt.mdpl / maxMdpl) * 100).toFixed(2)}%" title="${esc(pt.name)} (${fmtMdpl(pt.mdpl)} mdpl)"></i>`
        )
        .join("");

      ascentHtml = `
      <section class="section ascent" id="ascent" aria-labelledby="ascent-heading" data-sc-verify-state="0">
        <div class="ascent__stage card" data-sc-stage data-sc-spotlight="">
          <div class="ascent__sky" aria-hidden="true">
            <img class="ascent__sky-img" src="assets/ascent/sky-plate.webp" srcset="assets/ascent/sky-plate-mobile.webp 900w, assets/ascent/sky-plate.webp 1920w" sizes="100vw" alt="" width="1920" height="1080" loading="lazy" decoding="async">
          </div>
          <div class="ascent__ridge-far" data-sc-parallax="-0.05" aria-hidden="true">
            <svg viewBox="0 0 1200 260" preserveAspectRatio="none" focusable="false">
              <path d="M0 260 L0 170 C120 130 210 185 330 142 C460 96 560 162 690 118 C830 70 940 138 1060 96 C1120 76 1170 84 1200 72 L1200 260 Z"></path>
            </svg>
          </div>
          <div class="ascent__sunbreak" aria-hidden="true"></div>
          <div class="ascent__scrim" aria-hidden="true"></div>
          <div class="ascent__mist ascent__mist--a" aria-hidden="true"></div>
          <div class="ascent__mist ascent__mist--b" aria-hidden="true"></div>

          <div class="ascent__copy">
            <p class="script-label ascent__label">${esc(ascentData.label)}</p>
            <h2 class="ascent__title" id="ascent-heading" data-sc-cue="0 1 0 0.10" data-sc-kinetic="lines">${esc(ascentData.heading)}</h2>
            <p class="ascent__lede" data-sc-cue="0 1 0.03 0.10">${esc(ascentData.lede)}</p>
          </div>

          <div class="ascent__hud" data-sc-cue="0 1 0 0.10">
            <span class="ascent__hud-label">${esc(ascentData.altitudeLabel)}</span>
            <div class="ascent__alt"><strong class="ascent__alt-num">2.023</strong><span class="ascent__alt-unit">mdpl</span></div>
            <span class="ascent__camp">Puncak ${esc(ridgePeaks[ridgePeaks.length - 1].name)}</span>
          </div>

          <div class="ascent__route-wrap" aria-hidden="true">
            <svg class="ascent__svg" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax meet" focusable="false">
              <defs>
                <linearGradient id="ascentFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#d6b98c" stop-opacity="0.20"></stop>
                  <stop offset="100%" stop-color="#0c1017" stop-opacity="0.02"></stop>
                </linearGradient>
              </defs>
              <path class="ascent-route-area" d="${routeD} L ${x1} ${y0} L ${x0} ${y0} Z" fill="url(#ascentFill)"></path>
              <path class="ascent-route-base" d="${routeD}"></path>
              <path class="ascent-route-line" pathLength="1" d="${routeD}"></path>
              ${ascentMarkers}
              <g class="ascent-climber" transform="translate(${x1} ${y1})">
                <circle class="ascent-climber-pulse" r="18"></circle>
                <circle class="ascent-climber-glow" r="16"></circle>
                <circle class="ascent-climber-ring" r="7"></circle>
                <circle class="ascent-climber-dot" r="3.2"></circle>
              </g>
            </svg>
          </div>

          <div class="ascent__controls" data-sc-cue="0 1 0.05 0.10">
            <div class="ascent__rail" id="ascent-rail" role="slider" tabindex="0"
                 aria-label="${esc(ascentData.railLabel)}"
                 aria-valuemin="0" aria-valuemax="${maxMdpl}" aria-valuenow="${maxMdpl}"
                 aria-valuetext="${fmtMdpl(maxMdpl)} mdpl, Puncak ${esc(ridgePeaks[ridgePeaks.length - 1].name)}">
              <span class="ascent__rail-track" aria-hidden="true">
                <span class="ascent__rail-fill"></span>
                ${ascentTicks}
              </span>
            </div>
            <div class="ascent__controls-meta">
              <span>${esc(ascentData.summary)}</span>
              <span class="ascent__hint">${esc(ascentData.hint)}</span>
            </div>
          </div>
        </div>
      </section>`;
    }

    main.innerHTML = `
      <section class="hero card" aria-labelledby="hero-title">
        <div class="hero-content">
          <p class="hero-mark">${esc(T.hero.mark)}</p>
          <h1 id="hero-title" aria-label="${esc(heroTitleText)}"><span class="hero-title-inner" aria-hidden="true">${heroTitleCharsHtml}</span></h1>
          <p class="hero-name">${esc(T.hero.name)}</p>
          <p class="hero-subtitle">${esc(T.hero.subtitle)}</p>
          <div class="hero-rule"><span>${esc(T.hero.rule)}</span></div>
          <div class="hero-actions">${heroActionsHtml}</div>
        </div>
        <div class="hero-lanyard" id="hero-lanyard" role="img" aria-label="Kartu identitas 3D interaktif Riki Aksa. Geser untuk mengayun, ketuk untuk membalik." data-front="assets/lanyard/front-v6.jpg" data-back="assets/lanyard/back-v6.jpg" data-strap="assets/lanyard/strap-v4.png"></div>
      </section>

      <section class="section" id="about" aria-labelledby="about-heading">
        <div class="about-card card">
          <div class="profile-frame">
            <img class="profile-photo" src="${esc(T.about.photo)}" alt="${esc(T.about.photoAlt || T.hero.name)}" width="480" height="480" fetchpriority="high" decoding="async" />
          </div>
          <div class="about-copy">
            <div class="about-title-row">
              <h2 id="about-heading">${esc(T.about.heading)}</h2>
            </div>
            <p class="about-text">${esc(T.about.description)}</p>
            <div class="about-facts">${factsHtml}</div>
            <div class="interest-chips">${chipsHtml}</div>
          </div>
          <nav class="social-grid" aria-label="${esc(T.a11y.socialLinks)}">${socialsHtml}</nav>
        </div>
      </section>

      <section class="section section-card card" id="projects" aria-labelledby="projects-heading">
        <div class="section-top">
          <div>
            <p class="script-label">${esc(T.projects.label)}</p>
            <h2 class="feature-title" id="projects-heading">${esc(T.projects.heading)}</h2>
          </div>
          <p class="section-subtext">${esc(T.projects.subtext)}</p>
        </div>
        <div class="filter-bar" role="group" aria-label="${esc(T.a11y.filterGroup)}">
          <span class="filter-label" aria-hidden="true">${esc(T.projects.filterLabel)}</span>
          <div class="filter-buttons">${filtersHtml}</div>
        </div>
        <div class="projects-grid" id="projects-grid">${projectsGridHtml}</div>
        <p class="filter-status" id="filter-status" role="status" aria-live="polite"></p>
      </section>

      <section class="section section-card card" id="christy" aria-labelledby="christy-heading">
        <div class="christy-header">
          <div>
            <p class="script-label">${esc(T.christy.label)}</p>
            <h2 class="feature-title" id="christy-heading">${esc(T.christy.heading)}</h2>
          </div>
          <div class="christy-links">${christyLinksHtml}</div>
        </div>
        <div class="christy-grid">
          <div>
            <p class="christy-desc">${esc(T.christy.description)}</p>
            <div class="spec-grid">${christySpecsHtml}</div>
          </div>
          <div class="cmd-box">
            <div class="cmd-head">${esc(T.christy.commandsTitle)}</div>
            <ul class="cmd-list">${christyCommandsHtml}</ul>
          </div>
        </div>
      </section>

      <div class="two-col">
        <section class="feature-card card section" id="interests" aria-labelledby="interest-heading">
          <div>
            <p class="script-label">${esc(T.interests.label)}</p>
            <h2 class="feature-title" id="interest-heading">${esc(T.interests.heading)}</h2>
            <ul class="focus-list">${focusItemsHtml}</ul>
          </div>
        </section>

        <section class="feature-card card section" id="hiking" aria-labelledby="hiking-heading">
          <div>
            <p class="script-label">${esc(T.hiking.label)}</p>
            <h2 class="feature-title" id="hiking-heading">${esc(T.hiking.heading)}</h2>
            ${hikingRidgeHtml}
            <ol class="peak-list">${peaksHtml}</ol>
          </div>
          <p class="hiking-foot">${esc(T.hiking.footnote)}</p>
        </section>
      </div>

      <section class="section section-card card" id="timeline" aria-labelledby="timeline-heading">
        <div class="section-top">
          <div>
            <p class="script-label">${esc(T.timeline.label)}</p>
            <h2 class="feature-title" id="timeline-heading">${esc(T.timeline.heading)}</h2>
          </div>
          <p class="section-subtext">${esc(T.timeline.subtext)}</p>
        </div>
        <div class="timeline-layout">
          <ol class="timeline">${timelineHtml}</ol>
          ${timelineCompanionHtml}
        </div>
      </section>

      ${ascentHtml}

      <section class="section" id="contact" aria-labelledby="contact-heading">
        <div class="contact-card card">
          <div class="contact-layout">
            <div class="contact-main">
              <p class="script-label">${esc(T.contact.label)}</p>
              <h2 class="feature-title" id="contact-heading">${esc(T.contact.heading)}</h2>
              <p class="contact-desc">${esc(T.contact.description)}</p>
              <a class="contact-cta" href="${esc(T.contact.primary.href)}" target="_blank" rel="noopener noreferrer">
                <span class="contact-cta-icon" aria-hidden="true">${ICONS[T.contact.primary.icon] || ICONS.whatsapp}</span>
                <span class="contact-cta-text">
                  <strong>${esc(T.contact.primary.label)}</strong>
                  <small>${esc(T.contact.primary.note)}</small>
                </span>
                <span class="contact-cta-arrow" aria-hidden="true">↗</span>
              </a>
              ${
                contactSecondaryHtml
                  ? `<div class="contact-alt">
                <span class="contact-alt-label">${esc(T.contact.secondaryLabel || "Kanal & kode terbuka")}</span>
                <div class="contact-chips">${contactSecondaryHtml}</div>
              </div>`
                  : ""
              }
            </div>
            ${contactSummitHtml}
          </div>
        </div>
      </section>
    `;

    /* --- Scrollcraft: susunan dan tampilan awal tetap dipertahankan.
       Motion diperkaya mengikuti standar scroll-craft: hero berlapis tiga
       bidang kedalaman (kontur topografi, kata hantu, cahaya pointer),
       judul bagian kinetik, wipe reveal pada foto profil, dan stagger
       baris perintah. Layout, kartu, dan tipografi asli tidak berubah. */
    const hero = main.querySelector(".hero");
    if (hero) {
      hero.setAttribute("data-sc-act", "flow");
      hero.setAttribute("data-sc-spotlight", "");
      // Empat bidang latar dekoratif independen (kontur, ghost type, horizon
      // pegunungan, dan cahaya pointer); konten dan lanyard tetap utuh.
      hero.insertAdjacentHTML(
        "afterbegin",
        `<div class="hero-plane hero-plane-contour" data-sc-parallax="-0.08" aria-hidden="true">${CONTOUR_SVG}</div>
         <div class="hero-plane hero-plane-ghost" data-sc-parallax="-0.24" aria-hidden="true"><span>RIKI</span></div>
         <div class="hero-plane hero-plane-horizon" data-sc-parallax="0.11" aria-hidden="true">
           <svg viewBox="0 0 1200 120" preserveAspectRatio="none" focusable="false">
             <path class="hero-horizon-fill" d="M0 120 L0 94 C110 72 200 98 320 68 C430 40 530 78 660 52 C780 28 890 66 1020 34 C1100 16 1160 28 1200 18 L1200 120 Z"></path>
             <path class="hero-horizon-line" d="M0 94 C110 72 200 98 320 68 C430 40 530 78 660 52 C780 28 890 66 1020 34 C1100 16 1160 28 1200 18"></path>
           </svg>
           <span class="hero-horizon-coord">0°55'S 119°52'E · 2.023 MDPL</span>
           <span class="hero-horizon-beacon"><i></i></span>
         </div>
         <div class="hero-plane hero-plane-light" data-sc-parallax="0.05" aria-hidden="true"></div>`
      );
      const content = hero.querySelector(".hero-content");
      content.setAttribute("data-sc-in", "");
      content.setAttribute("data-sc-stagger", "65");
      const primaryAction = content.querySelector(".button-dark");
      if (primaryAction) primaryAction.setAttribute("data-sc-magnet", "0.18");
      const secondaryAction = content.querySelector(".button-light");
      if (secondaryAction) secondaryAction.setAttribute("data-sc-magnet", "0.12");
    }

    const about = main.querySelector("#about");
    if (about) {
      about.setAttribute("data-sc-act", "flow");
      const card = about.querySelector(".about-card");
      card.setAttribute("data-sc-in", "");
      card.setAttribute("data-sc-stagger", "55");
      const frame = about.querySelector(".profile-frame");
      if (frame) {
        frame.setAttribute("data-sc-reveal", "up");
        frame.setAttribute("data-sc-reveal-at", "0.02 0.28");
      }
      // Judul seksi bergantian chars / words supaya tidak ada device yang
      // sama dua kali berturut-turut (aturan scroll-craft). Ramp 0..0.10 agar
      // saat #about sudah mengintip di dasar layar 1440x900 pada y=0, huruf
      // terakhir ("E") tidak pernah berhenti terpotong setengah.
      const aboutTitle = about.querySelector("#about-heading");
      if (aboutTitle) {
        aboutTitle.setAttribute("data-sc-cue", "0 1 0.10 0");
        aboutTitle.setAttribute("data-sc-kinetic", "chars");
      }
      about.querySelectorAll(".social-card").forEach((social) => {
        social.setAttribute("data-sc-spotlight", "");
      });
    }

    const projects = main.querySelector("#projects");
    if (projects) {
      projects.setAttribute("data-sc-act", "flow");
      projects.querySelector(".section-top").setAttribute("data-sc-in", "");
      const projectsTitle = projects.querySelector(".feature-title");
      if (projectsTitle) {
        projectsTitle.setAttribute("data-sc-cue", "0.04");
        projectsTitle.setAttribute("data-sc-kinetic", "words");
      }
      const grid = projects.querySelector(".projects-grid");
      grid.setAttribute("data-sc-in", "");
      grid.setAttribute("data-sc-stagger", "55");
      grid.querySelectorAll(".project-card").forEach((card) => {
        card.setAttribute("data-sc-tilt", "3");
        // Cahaya mengikuti kursor di atas kartu (hanya pointer halus).
        card.setAttribute("data-sc-spotlight", "");
      });
    }

    const christy = main.querySelector("#christy");
    if (christy) {
      christy.setAttribute("data-sc-act", "flow");
      christy.querySelector(".christy-header").setAttribute("data-sc-in", "");
      const christyTitle = christy.querySelector(".feature-title");
      if (christyTitle) {
        christyTitle.setAttribute("data-sc-cue", "0.04");
        christyTitle.setAttribute("data-sc-kinetic", "chars");
      }
      const christyPrimary = christy.querySelector(".christy-links .button-dark");
      if (christyPrimary) christyPrimary.setAttribute("data-sc-magnet", "0.14");
      const grid = christy.querySelector(".christy-grid");
      grid.setAttribute("data-sc-in", "");
      grid.setAttribute("data-sc-stagger", "70");
      const cmdList = christy.querySelector(".cmd-list");
      if (cmdList) {
        cmdList.setAttribute("data-sc-in", "");
        cmdList.setAttribute("data-sc-stagger", "42");
      }
      const firstSpec = christy.querySelector(".spec-val");
      const realNumber = firstSpec && firstSpec.textContent.trim().match(/^(\d+)(\+?)$/);
      if (realNumber) {
        firstSpec.innerHTML = `<span data-sc-count="0 ${realNumber[1]}" data-sc-count-at="0.06 0.44">${realNumber[1]}</span>${realNumber[2]}`;
      }
    }

    const twoCol = main.querySelector(".two-col");
    if (twoCol) {
      twoCol.setAttribute("data-sc-act", "flow");
      twoCol.querySelectorAll(".feature-card").forEach((card) => card.setAttribute("data-sc-in", ""));
      const focusList = twoCol.querySelector(".focus-list");
      if (focusList) {
        focusList.setAttribute("data-sc-in", "");
        focusList.setAttribute("data-sc-stagger", "50");
      }
      const hiking = twoCol.querySelector("#hiking");
      const peakList = hiking && hiking.querySelector(".peak-list");
      if (peakList) {
        peakList.setAttribute("data-sc-in", "");
        peakList.setAttribute("data-sc-stagger", "45");
      }
      const interestTitle = twoCol.querySelector("#interest-heading");
      if (interestTitle) {
        interestTitle.setAttribute("data-sc-cue", "0.04");
        interestTitle.setAttribute("data-sc-kinetic", "words");
      }
      const hikingTitle = twoCol.querySelector("#hiking-heading");
      if (hikingTitle) {
        hikingTitle.setAttribute("data-sc-cue", "0.04");
        hikingTitle.setAttribute("data-sc-kinetic", "chars");
      }
    }

    const timelineSection = main.querySelector("#timeline");
    if (timelineSection) {
      timelineSection.setAttribute("data-sc-act", "flow");
      timelineSection.querySelector(".section-top").setAttribute("data-sc-in", "");
      const timeline = timelineSection.querySelector(".timeline");
      timeline.setAttribute("data-sc-in", "");
      timeline.setAttribute("data-sc-stagger", "55");
      // Per kata (bukan wipe clip-path satu kotak): saat judul membungkus jadi
      // 2 baris di HP, wipe satu kotak mengiris setengah glif antar-baris.
      // Mask per kata menjaga tiap baris terbaca bersih di semua posisi gulir.
      const timelineTitle = timelineSection.querySelector("#timeline-heading");
      if (timelineTitle) {
        // Satu nilai cue = enter + hold (dua nilai berarti enter..leave!).
        timelineTitle.setAttribute("data-sc-cue", "0.02");
        timelineTitle.setAttribute("data-sc-kinetic", "words");
      }
    }

    const ascent = main.querySelector("#ascent");
    if (ascent) {
      ascent.setAttribute("data-sc-act", "pin");
      ascent.setAttribute("data-sc-span", "2.8");
      ascent.setAttribute("data-sc-dwell", "0.12");
    }

    const contact = main.querySelector("#contact");
    if (contact) {
      contact.setAttribute("data-sc-act", "flow");
      const card = contact.querySelector(".contact-card");
      card.setAttribute("data-sc-in", "");
      card.setAttribute("data-sc-spotlight", "");
      const contactTitle = contact.querySelector(".feature-title");
      if (contactTitle) {
        contactTitle.setAttribute("data-sc-cue", "0.05");
        contactTitle.setAttribute("data-sc-kinetic", "words");
      }
      const cta = contact.querySelector(".contact-cta");
      if (cta) cta.setAttribute("data-sc-magnet", "0.16");
    }

    /* --- Ground hidup: latar halaman bergeser warna per seksi saat di-scroll.
       Format "terang gelap"; dibaca oleh scrollcraft-living.js. Seksi pertama
       memakai --bg asli sehingga tampilan awal halaman tidak berubah sama sekali.
       Kartu tetap putih/gelap seperti semula, hanya celah di sekitarnya yang
       ikut berganti suasana: hangat (tentang), sejuk (proyek), hijau (bot
       WhatsApp), lumut (pendakian), pasir (perjalanan), lalu netral (kontak). --- */
    const GROUNDS = [
      [".hero", "#ebebea #121214"],
      ["#about", "#ede6da #17130f"],
      ["#projects", "#dfe6ee #0e1218"],
      ["#christy", "#dde9e1 #0d150f"],
      [".two-col", "#e2e6d6 #13150d"],
      ["#timeline", "#ece3d3 #18130c"],
      /* Senja → malam puncak → fajar Basecamp: ground ikut menggelap sebelum
         panggung full-bleed #ascent masuk dan kembali terang saat kontak tiba,
         sehingga tidak ada selubang pastel terang di kiri/kanan panggung. */
      ["#ascent", "#0b0f16 #0b0f16"],
      ["#contact", "#e5e5eb #141318"],
    ];
    GROUNDS.forEach(([selector, ground]) => {
      const el = main.querySelector(selector);
      if (el) el.setAttribute("data-ground", ground);
    });

    /* --- Kartu sosial menyala saat ditekan --- */
    const socialCards = Array.from(main.querySelectorAll(".social-card"));
    const lepasNyala = new WeakMap();

    socialCards.forEach((card) => {
      const nyalakan = () => card.classList.add("is-lit");

      // padamkan dengan jeda singkat supaya nyalanya sempat terlihat
      const padamkan = () => {
        clearTimeout(lepasNyala.get(card));
        lepasNyala.set(
          card,
          setTimeout(() => card.classList.remove("is-lit"), 520)
        );
      };

      card.addEventListener("pointerdown", nyalakan);
      card.addEventListener("pointerup", padamkan);
      card.addEventListener("pointercancel", padamkan);
      card.addEventListener("pointerleave", padamkan);

      // nyala juga saat dikunjungi lewat keyboard
      card.addEventListener("focus", nyalakan);
      card.addEventListener("blur", padamkan);
    });

    /* --- Filter proyek --- */
    const filterButtons = Array.from(main.querySelectorAll(".filter-btn"));
    const projectCards = Array.from(main.querySelectorAll(".project-card"));
    const filterStatus = main.querySelector("#filter-status");

    const applyFilter = (id) => {
      let shown = 0;
      projectCards.forEach((card) => {
        const cats = (card.getAttribute("data-categories") || "").split(/\s+/).filter(Boolean);
        const match = id === "semua" || cats.includes(id);
        card.hidden = !match;
        if (match) shown += 1;
      });
      filterButtons.forEach((btn) => {
        const active = btn.getAttribute("data-filter") === id;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      if (filterStatus) {
        filterStatus.textContent = id === "semua" ? "" : `${shown} ${T.a11y.filterResults}`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const update = () => applyFilter(btn.getAttribute("data-filter"));
        if (window.PortfolioMotion) window.PortfolioMotion.filterProjects(update);
        else update();
      });
    });
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `<span>${esc(T.footer.copyright)}</span><span>${esc(T.footer.note)}</span>`;
  }

  /* ------------------------------------------------------------------ *
   * Sakelar tema
   * ------------------------------------------------------------------ */
  /* --- Stickman: logika animasi (dipanggil setelah header dirender) --- */
  const walkerEl = document.getElementById("walker");
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let walkerAnim = null;
  let walkerTimers = [];

  const stopWalker = () => {
    walkerTimers.forEach(clearTimeout);
    walkerTimers = [];
    if (walkerAnim) {
      try {
        walkerAnim.cancel();
      } catch (e) {}
      walkerAnim = null;
    }
    if (walkerEl) walkerEl.classList.remove("is-walking", "is-pushing", "is-flipped");
  };

  const playWalker = (toDark, onPush) => {
    // tanpa elemen, tanpa dukungan WAAPI, atau pengguna minta gerak minimal
    if (!walkerEl || prefersReduced || typeof walkerEl.animate !== "function") {
      onPush();
      return;
    }

    const header = document.querySelector(".site-header");
    const toggle = document.getElementById("theme-toggle");
    const knob = toggle && toggle.querySelector(".theme-knob");
    if (!header || !toggle || !knob) {
      onPush();
      return;
    }

    stopWalker();

    const hb = header.getBoundingClientRect();
    const tb = toggle.getBoundingClientRect();
    const w = walkerEl.offsetWidth || 18;
    const push = Math.max(10, toggle.clientWidth - knob.offsetWidth - 8);
    const dir = toDark ? 1 : -1;

    // berhenti tepat di samping knob, lalu dorong sejauh langkah knob
    const arrive = toDark ? tb.left - hb.left - w - 3 : tb.right - hb.left + 3;
    const start = toDark
      ? Math.max(-w - 12, arrive - 420)
      : Math.min(hb.width + 12, arrive + 420);

    const walkIn = Math.min(560, Math.max(320, Math.abs(arrive - start) * 1.4));
    const pushTime = 300;
    const exitTime = 380;
    const total = walkIn + pushTime + exitTime;

    walkerEl.classList.add("is-walking");
    if (!toDark) walkerEl.classList.add("is-flipped");

    walkerAnim = walkerEl.animate(
      [
        { transform: `translateX(${start}px)`, opacity: 0 },
        { transform: `translateX(${start + dir * 24}px)`, opacity: 1, offset: 0.05 },
        { transform: `translateX(${arrive}px)`, opacity: 1, offset: walkIn / total },
        {
          transform: `translateX(${arrive + dir * push}px)`,
          opacity: 1,
          offset: (walkIn + pushTime) / total,
        },
        {
          transform: `translateX(${arrive + dir * (push + 96)}px)`,
          opacity: 1,
          offset: Math.min(0.97, (walkIn + pushTime + exitTime * 0.75) / total),
        },
        { transform: `translateX(${arrive + dir * (push + 160)}px)`, opacity: 0 },
      ],
      // fill "none" (bukan "forwards"): setelah selesai, animasi tidak
      // meninggalkan transform di posisi akhir. Kalau tertinggal tergeser
      // jauh ke kanan, elemen itu memperlebar area scroll halaman.
      { duration: total, easing: "linear", fill: "none" }
    );

    walkerTimers.push(
      setTimeout(() => {
        walkerEl.classList.remove("is-walking");
        walkerEl.classList.add("is-pushing");
      }, walkIn - 20)
    );

    walkerTimers.push(setTimeout(onPush, walkIn + 40));

    walkerTimers.push(
      setTimeout(() => {
        walkerEl.classList.remove("is-pushing");
        walkerEl.classList.add("is-walking");
      }, walkIn + pushTime - 30)
    );

    walkerTimers.push(
      setTimeout(() => {
        // lepaskan objek animasi agar tidak menyisakan transform
        if (walkerAnim) {
          try {
            walkerAnim.cancel();
          } catch (e) {}
          walkerAnim = null;
        }
        walkerEl.classList.remove("is-walking", "is-pushing", "is-flipped");
      }, total + 70)
    );
  };


  const themeButton = document.getElementById("theme-toggle");
  const syncThemeButton = () => {
    if (!themeButton) return;
    const dark = isDarkActive();
    themeButton.setAttribute("aria-checked", String(dark));
    themeButton.setAttribute("title", dark ? T.a11y.themeToLight : T.a11y.themeToDark);
  };

  let themeTransitionTimer;
  const applyTheme = (mode) => {
    const root = document.documentElement;
    // Class is set before the attribute so existing colors interpolate only on interaction.
    root.classList.add("theme-changing");
    root.setAttribute("data-theme", mode);
    clearTimeout(themeTransitionTimer);
    themeTransitionTimer = setTimeout(() => root.classList.remove("theme-changing"), 300);
    try {
      localStorage.setItem(THEME_KEY, mode);
    } catch (e) {}
    syncThemeButton();
    syncThemeColor();
  };

  // tema tujuan yang sedang menunggu stickman menyelesaikan dorongannya
  let pendingTheme = null;

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const current = pendingTheme || (isDarkActive() ? "dark" : "light");
      const next = current === "dark" ? "light" : "dark";
      pendingTheme = next;
      playWalker(next === "dark", () => {
        pendingTheme = null;
        applyTheme(next);
      });
    });
  }

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      if (!readStored()) {
        syncThemeButton();
        syncThemeColor();
      }
    };
    if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
    else if (mq.addListener) mq.addListener(onSystemChange);
  }

  syncThemeButton();
  syncThemeColor();

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const progress = document.getElementById("scroll-progress");

  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", T.a11y.menuOpen);
    nav.classList.remove("open");
  };

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      menuButton.setAttribute("aria-label", open ? T.a11y.menuOpen : T.a11y.menuClose);
      nav.classList.toggle("open", !open);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("click", (event) => {
      if (
        nav.classList.contains("open") &&
        !nav.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const navLinks = nav ? Array.from(nav.querySelectorAll('a[href^="#"]')) : [];
  const navTargets = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  let activeNavId = "";
  const setActiveNav = (id) => {
    if (!id || id === activeNavId) return;
    activeNavId = id;
    navLinks.forEach((link) => {
      const current = link.hash === `#${id}`;
      link.classList.toggle("active", current);
      if (current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  // Garis baca deterministik: seksi yang melewati 32% tinggi layar (di bawah
  // sticky header) menjadi aktif. Di dasar halaman, Kontak selalu menang meski
  // kartunya pendek — IntersectionObserver lama sering tertahan di Christy MD.
  const updateActiveNav = () => {
    if (!navTargets.length) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max > 0 && window.scrollY >= max - 6) {
      setActiveNav(navTargets[navTargets.length - 1].id);
      return;
    }
    const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
    const probe = Math.max(headerBottom + 12, (window.innerHeight || 1) * 0.32);
    let current = "";
    for (const target of navTargets) {
      const rect = target.getBoundingClientRect();
      if (rect.top <= probe && rect.bottom > headerBottom + 4) current = target.id;
    }
    if (!current) {
      const first = navTargets[0].getBoundingClientRect();
      if (first.top > probe) current = "";
    }
    activeNavId = current || "__none__";
    navLinks.forEach((link) => {
      const on = !!current && link.hash === `#${current}`;
      link.classList.toggle("active", on);
      if (on) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  let ticking = false;
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (progress) progress.style.transform = `scaleX(${ratio})`;
    if (backTop) backTop.classList.toggle("visible", window.scrollY > 420);
    updateActiveNav();
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    },
    { passive: true }
  );
  window.addEventListener("portfolio:layout", updateProgress);
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();
})();
