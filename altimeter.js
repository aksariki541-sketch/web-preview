/**
 * altimeter.js: Signature move portfolio Riki Aksa.
 * ---------------------------------------------------------------------------
 * Scroll halaman diubah menjadi penanjakan gunung: progres baca dipetakan ke
 * ketinggian 0..2.023 mdpl, mengikuti daftar puncak asli yang pernah didaki
 * Riki (data diambil dari window.TEKS, bukan angka karangan).
 *
 * Kini juga interaktif:
 *   - Bilah elevasi memiliki penanda titik puncak asli dan bisa digeser/klik
 *     (atau tombol panah keyboard) untuk meloncat ke ketinggian mana pun.
 *   - Klik ikon gunung / pembacaan mdpl melompat ke seksi #hiking.
 *   - prefers-reduced-motion: angka langsung menetap, lompatan instan.
 * ---------------------------------------------------------------------------
 */
(() => {
  "use strict";

  const boot = () => {
    if (document.getElementById("altimeter")) return;

    const T = window.TEKS || {};
    const parseHeight = (s) => {
      const m = String(s || "").match(/([\d.]+)/);
      return m ? parseInt(m[1].replace(/\./g, ""), 10) : 0;
    };

    const route = ((T.hiking && T.hiking.peaks) || [])
      .map((p) => ({ name: p.name, mdpl: parseHeight(p.height) }))
      .filter((p) => p.mdpl > 0)
      .sort((a, b) => a.mdpl - b.mdpl);

    const summit = route.length ? route[route.length - 1].mdpl : 2023;
    const summitName = route.length ? route[route.length - 1].name : "";
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fmt = (n) => new Intl.NumberFormat("id-ID").format(n);

    const ticksHtml = route
      .map((p) => {
        const pct = Math.min(100, Math.max(0, (p.mdpl / summit) * 100)).toFixed(1);
        return `<i class="alt-tick" data-mdpl="${p.mdpl}" style="left:${pct}%" title="${p.name} (${fmt(p.mdpl)} mdpl)"></i>`;
      })
      .join("");

    const el = document.createElement("aside");
    el.className = "altimeter";
    el.id = "altimeter";
    el.setAttribute("aria-label", "Altimeter pendakian halaman");
    el.innerHTML = `
      <button type="button" class="alt-jump" aria-label="Lompat ke catatan pendakian gunung" title="Lihat daftar gunung">
        <svg class="alt-mount" viewBox="0 0 48 48" focusable="false" aria-hidden="true">
          <path class="alt-mount-fill" d="M5 40 L18 17 L24 25 L30 11 L43 40 Z" />
          <path class="alt-mount-line" d="M5 40 L18 17 L24 25 L30 11 L43 40" />
        </svg>
        <span class="alt-read">
          <span class="alt-value">
            <b id="alt-mdpl">0 mdpl</b>
            <i class="alt-dir" aria-hidden="true">▲</i>
          </span>
          <span id="alt-camp">Basecamp</span>
        </span>
      </button>
      <div class="alt-rail" id="alt-rail" role="slider" tabindex="0"
           aria-label="Geser ketinggian baca halaman"
           aria-valuemin="0" aria-valuemax="${summit}" aria-valuenow="0" aria-valuetext="0 mdpl, Basecamp">
        <span class="alt-rail-track" aria-hidden="true">
          <span class="alt-rail-fill" id="alt-rail-fill"></span>
          ${ticksHtml}
        </span>
      </div>`;
    document.body.appendChild(el);

    const jumpBtn = el.querySelector(".alt-jump");
    const railEl = el.querySelector("#alt-rail");
    const railFillEl = el.querySelector("#alt-rail-fill");
    const tickEls = Array.from(el.querySelectorAll(".alt-tick"));
    const mdplEl = el.querySelector("#alt-mdpl");
    const campEl = el.querySelector("#alt-camp");
    const fillEl = el.querySelector(".alt-mount-fill");

    let target = 0;
    let shown = 0;
    let currentH = 0;
    let camp = "";
    let raf = 0;
    let pulseTimer = 0;
    let dragging = false;
    let lastScrollY = window.scrollY || 0;
    let lastDir = 0;
    let dirTimer = 0;
    let lastPaintTime = 0;

    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const campName = (h, ratio) => {
      if (ratio >= 0.995) return summitName ? `Puncak ${summitName}` : "Puncak";
      let name = "Basecamp";
      for (const p of route) {
        if (h >= p.mdpl) name = p.name;
        else break;
      }
      return name;
    };

    const pulseSummit = () => {
      if (motion.matches) return;
      el.classList.add("is-summit-pass");
      clearTimeout(pulseTimer);
      pulseTimer = setTimeout(() => el.classList.remove("is-summit-pass"), 460);
    };

    const syncDirection = (dy) => {
      if (Math.abs(dy) < 1) return;
      // dir = 1: halaman digulir ke bawah (panah ▼); dir = -1: ke atas (▲).
      const dir = dy > 0 ? 1 : -1;
      lastDir = dir;
      el.classList.toggle("is-dir-down", dir > 0);
      el.classList.toggle("is-dir-up", dir < 0);
      if (motion.matches) {
        el.classList.remove("is-moving");
        return;
      }
      el.classList.add("is-moving");
      clearTimeout(dirTimer);
      // Tahan status aktif 650 ms setelah gulir berhenti supaya panah sempat
      // terlihat jelas oleh mata; arah terakhir tetap tersimpan setelahnya.
      dirTimer = setTimeout(() => {
        el.classList.remove("is-moving");
      }, 650);
    };

    const measure = () => {
      const max = maxScroll();
      const y = window.scrollY || 0;
      target = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      el.classList.toggle("is-live", y > 60 || dragging);
      const dy = y - lastScrollY;
      lastScrollY = y;
      syncDirection(dy);
    };

    const paint = (now) => {
      raf = 0;
      // Lerp berbasis waktu, bukan jumlah frame: alpha 0.16 setara 60 fps,
      // sehingga layar 120 Hz tidak 2x lebih cepat dan HP 30 fps tidak
      // tertinggal jauh di bawah angka #ascent saat pembaca tiba di dasar.
      const t = typeof now === "number" ? now : performance.now();
      const dt = lastPaintTime ? Math.min(250, Math.max(1, t - lastPaintTime)) : 16.667;
      lastPaintTime = t;
      const alpha = 1 - Math.pow(0.84, dt / 16.667);
      shown = motion.matches || dragging ? target : shown + (target - shown) * alpha;
      if ((target >= 0.9999 && target - shown < 0.2) || Math.abs(target - shown) < 0.0004) shown = target;
      const h = Math.round(shown * summit);
      currentH = h;
      mdplEl.textContent = `${fmt(h)} mdpl`;
      fillEl.style.transform = `scaleY(${shown.toFixed(4)})`;
      if (railFillEl) railFillEl.style.transform = `scaleX(${shown.toFixed(4)})`;

      tickEls.forEach((tick) => {
        const m = Number(tick.dataset.mdpl) || 0;
        tick.classList.toggle("is-passed", h >= m);
      });

      const c = campName(h, shown);
      if (c !== camp) {
        const hadCamp = camp !== "";
        camp = c;
        campEl.textContent = c;
        if (hadCamp && c !== "Basecamp") pulseSummit();
      }
      if (railEl) {
        railEl.setAttribute("aria-valuenow", String(h));
        railEl.setAttribute("aria-valuetext", `${fmt(h)} mdpl, ${c}`);
      }
      window.dispatchEvent(new CustomEvent("altimeter:change", { detail: { mdpl: h, progress: shown, camp: c } }));
      if (shown !== target) raf = requestAnimationFrame(paint);
      else lastPaintTime = 0;
    };

    const kick = () => {
      measure();
      if (!raf) {
        lastPaintTime = 0;
        raf = requestAnimationFrame(paint);
      }
    };

    const seekRatio = (ratio) => {
      const clamped = Math.min(1, Math.max(0, ratio));
      const top = clamped * maxScroll();
      const dy = top - lastScrollY;
      lastScrollY = top;
      window.scrollTo({ top, behavior: "instant" });
      target = clamped;
      shown = clamped;
      lastPaintTime = 0;
      el.classList.toggle("is-live", top > 60 || clamped > 0.02);
      syncDirection(dy);
      paint();
    };

    const seekMdpl = (mdpl) => {
      seekRatio((Number(mdpl) || 0) / summit);
    };

    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        const hiking = document.getElementById("hiking");
        if (!hiking) return;
        hiking.scrollIntoView({ behavior: motion.matches ? "instant" : "smooth", block: "center" });
      });
    }

    if (railEl) {
      const ratioFromEvent = (e) => {
        const r = railEl.getBoundingClientRect();
        return r.width > 0 ? (e.clientX - r.left) / r.width : 0;
      };
      railEl.addEventListener("pointerdown", (e) => {
        dragging = true;
        seekRatio(ratioFromEvent(e));
        e.preventDefault();
      });
      window.addEventListener("pointermove", (e) => {
        if (dragging) seekRatio(ratioFromEvent(e));
      }, { passive: true });
      const stopDrag = () => {
        if (!dragging) return;
        dragging = false;
        measure();
      };
      window.addEventListener("pointerup", stopDrag, { passive: true });
      window.addEventListener("pointercancel", stopDrag, { passive: true });

      railEl.addEventListener("keydown", (e) => {
        const step = e.shiftKey ? 0.12 : 0.04;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          seekRatio(target + step);
          e.preventDefault();
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          seekRatio(target - step);
          e.preventDefault();
        } else if (e.key === "Home") {
          seekRatio(0);
          e.preventDefault();
        } else if (e.key === "End") {
          seekRatio(1);
          e.preventDefault();
        }
      });
    }

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    window.addEventListener("portfolio:layout", kick);
    motion.addEventListener("change", kick);
    document.addEventListener("visibilitychange", () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!document.hidden) kick();
    });

    window.PortfolioAltimeter = {
      seekMdpl,
      seekRatio,
      pulse: pulseSummit,
      getState: () => ({
        mdpl: currentH,
        progress: Number(shown.toFixed(4)),
        camp,
        live: el.classList.contains("is-live"),
        moving: el.classList.contains("is-moving"),
        direction: lastDir < 0 ? "up" : lastDir > 0 ? "down" : "idle",
        hasDirectionIcon: !!el.querySelector(".alt-dir"),
        ticks: tickEls.length,
      }),
    };

    kick();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
