/* Portfolio motion adapter for nateherkai/scroll-craft (MIT).
   Keep the upstream engine untouched; enhancement must never hide the content. */
(() => {
  "use strict";
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const animations = new Map();
  let craft = null;
  let layoutFrame = 0;

  // Own the existing WebGL component's lifecycle through its public mount API.
  // Its autoMount respects data-mounted. Static artwork is visible until the
  // canvas is ready, and reduced-motion changes can really release the renderer.
  const lanyard = document.getElementById("hero-lanyard");
  const lanyardLabel = lanyard?.getAttribute("aria-label");
  let lanyardDispose = null;
  let lanyardObserver = null;
  let lanyardIdleHandle = 0;
  let lanyardMountTimer = 0;
  let lanyardVisibilityObserver = null;
  let lanyardNearViewport = true;
  let webglSupported;
  let lanyardTier = "pending";
  if (lanyard) {
    lanyard.dataset.mounted = "1";
    lanyard.classList.add("is-static");
    lanyard.setAttribute("aria-label", "Kartu identitas Riki Aksa");
  }

  function cancelScheduledLanyard() {
    if (lanyardIdleHandle && "cancelIdleCallback" in window) window.cancelIdleCallback(lanyardIdleHandle);
    if (lanyardMountTimer) clearTimeout(lanyardMountTimer);
    lanyardIdleHandle = 0;
    lanyardMountTimer = 0;
  }

  // v3.15.40: jangan kompilasi shader WebGL Three.js secara sinkron saat
  // DOMContentLoaded — itu memblokir main thread (dan menahan splash/LCP)
  // pada perangkat lemah. Poster statis front-v6.jpg sudah tampil sejak paint
  // pertama; kanvas 3D dipasang saat browser idle (maks 900ms) lalu observer
  // melepas .is-static begitu kanvas siap.
  // v3.15.40: R3F di lanyard.js memakai frameloop="always" (60fps tanpa henti).
  // Lepas renderer WebGL saat hero keluar viewport (poster statis front-v6.jpg
  // yang sama tampil mulus), dan pasang kembali saat hero mendekat — menghemat
  // baterai/GPU serta menjaga scroll babak Proyek -> Puncak tetap ringan.
  function observeLanyardVisibility() {
    if (!lanyard || lanyardVisibilityObserver || !("IntersectionObserver" in window)) return;
    lanyardVisibilityObserver = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      lanyardNearViewport = !!(entry && entry.isIntersecting);
      if (!lanyardNearViewport && lanyardDispose) {
        cancelScheduledLanyard();
        if (lanyardObserver) lanyardObserver.disconnect();
        lanyardObserver = null;
        lanyardDispose();
        lanyardDispose = null;
        lanyard.classList.add("is-static");
        lanyard.setAttribute("aria-label", "Kartu identitas Riki Aksa");
      } else if (lanyardNearViewport && !lanyardDispose && !motion.matches && !document.hidden) {
        scheduleLanyard();
      }
    }, { rootMargin: "0px 0px" });
    lanyardVisibilityObserver.observe(lanyard);
  }

  function scheduleLanyard() {
    if (!lanyard || motion.matches || document.hidden || !lanyardNearViewport || lanyardDispose || lanyardIdleHandle || lanyardMountTimer) return;
    if (webglSupported === false) return;
    const start = () => {
      lanyardIdleHandle = 0;
      lanyardMountTimer = 0;
      syncLanyard();
    };
    if ("requestIdleCallback" in window) {
      lanyardIdleHandle = window.requestIdleCallback(start, { timeout: 900 });
    } else {
      lanyardMountTimer = window.setTimeout(start, 90);
    }
  }

  // v3.15.40: WebGL2 saja tidak cukup. Pada rasterizer perangkat lunak
  // (SwiftShader / llvmpipe / basic render) atau HP hemat daya / Data Saver,
  // kompilasi shader PBR + simulasi kain Three.js memblokir main thread
  // 1–7 detik tepat setelah first paint (terukur longtask 6.834 ms di live
  // mobile headless) dan memboroskan baterai pada frameloop 60fps.
  // Poster front-v6.jpg adalah render kartu yang sama: tampil tajam sejak
  // paint pertama dengan tinggi kotak yang identik (nol CLS). WebGL interaktif
  // tetap menyala di desktop pointer halus dengan GPU perangkat keras.
  function detectLanyardWebGL() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn && conn.saveData) {
      lanyardTier = "save-data";
      return false;
    }
    let coarse = false;
    try { coarse = window.matchMedia("(hover: none), (pointer: coarse)").matches; } catch (_) {}
    const cores = Number(navigator.hardwareConcurrency) || 0;
    const memory = Number(navigator.deviceMemory) || 0;
    const narrow = window.matchMedia("(max-width: 820px)").matches;
    if (coarse && (narrow || (cores > 0 && cores <= 4) || (memory > 0 && memory <= 4))) {
      lanyardTier = "touch-static";
      return false;
    }
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      if (!gl) {
        lanyardTier = "no-webgl2";
        return false;
      }
      let renderer = "";
      try {
        const ext = gl.getExtension("WEBGL_debug_renderer_info");
        renderer = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) || "");
      } catch (_) {}
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)) {
        lanyardTier = "software-gl";
        return false;
      }
      lanyardTier = "webgl";
      return true;
    } catch (_) {
      lanyardTier = "no-webgl2";
      return false;
    }
  }

  function syncLanyard() {
    if (!lanyard) return;
    if (motion.matches || document.hidden || !lanyardNearViewport) {
      cancelScheduledLanyard();
      if (lanyardObserver) lanyardObserver.disconnect();
      if (lanyardDispose) lanyardDispose();
      lanyardDispose = null;
      lanyard.classList.add("is-static");
      lanyard.setAttribute("aria-label", "Kartu identitas Riki Aksa");
      return;
    }
    if (!window.Lanyard3D || lanyardDispose) return;
    if (webglSupported === undefined) {
      webglSupported = detectLanyardWebGL();
    }
    if (!webglSupported) return;
    try {
      lanyardObserver = new MutationObserver(() => {
        if (!lanyard.querySelector("canvas")) return;
        lanyard.classList.remove("is-static");
        lanyard.setAttribute("aria-label", lanyardLabel);
        lanyardObserver.disconnect();
        refreshLayout();
      });
      lanyardObserver.observe(lanyard, { childList: true, subtree: true });
      lanyardDispose = window.Lanyard3D.mount(lanyard, {
        frontImage: lanyard.dataset.front,
        backImage: lanyard.dataset.back,
        strapImage: lanyard.dataset.strap,
        anchor: "center",
        size: window.matchMedia("(max-width: 820px)").matches ? .9 : .84
      });
    } catch (_) { lanyard.classList.add("is-static"); }
  }

  function settle() {
    animations.forEach(animation => animation.cancel());
    animations.clear();
    document.querySelectorAll("[data-sc-count]").forEach(element => {
      const end = element.getAttribute("data-sc-count").trim().split(/\s+/).pop();
      if (Number.isFinite(Number(end))) element.textContent = end;
    });
  }

  function unmount() {
    cancelScheduledLanyard();
    if (lanyardObserver) lanyardObserver.disconnect();
    lanyardObserver = null;
    if (lanyardDispose) lanyardDispose();
    lanyardDispose = null;
    if (lanyard) {
      lanyard.classList.add("is-static");
      lanyard.setAttribute("aria-label", "Kartu identitas Riki Aksa");
    }
    if (craft) craft.destroy();
    craft = null;
    window.portfolioScroll = null;
  }

  function mount() {
    unmount();
    // Saat reduced-motion / tab hidden, syncLanyard memastikan renderer lama
    // dilepas & poster statis aktif; selain itu mount 3D ditunda sampai idle.
    observeLanyardVisibility();
    if (motion.matches || document.hidden) syncLanyard();
    else scheduleLanyard();
    if (motion.matches || document.hidden || !window.ScrollCraft) {
      settle();
      return;
    }
    try {
      craft = window.ScrollCraft.mount(document.body);
      window.portfolioScroll = craft;
    } catch (error) {
      unmount();
      document.documentElement.classList.remove("sc-ready");
      settle();
      console.warn("Scrollcraft unavailable; portfolio remains readable.");
    }
  }

  function refreshLayout() {
    cancelAnimationFrame(layoutFrame);
    layoutFrame = requestAnimationFrame(() => {
      layoutFrame = 0;
      if (craft) craft.layout();
      window.dispatchEvent(new Event("portfolio:layout"));
    });
  }

  function filterProjects(update) {
    const cards = [...document.querySelectorAll(".project-card")];
    settle();
    const before = new Map(cards.filter(card => !card.hidden)
      .map(card => [card, card.getBoundingClientRect()]));
    update(); // Semantics, focus and aria-pressed update immediately.
    if (!motion.matches && !document.hidden) {
      cards.filter(card => !card.hidden).forEach((card, index) => {
        if (typeof card.animate !== "function") return;
        card.classList.add("sc-in");
        const old = before.get(card);
        const next = card.getBoundingClientRect();
        // Individual translate composes with Scrollcraft's pointer tilt rather
        // than fighting it for the same transform property.
        const from = old
          ? { translate: `${old.left - next.left}px ${old.top - next.top}px`, opacity: 1 }
          : { translate: "0px 14px", opacity: 0 };
        const animation = card.animate([from, { translate: "0px 0px", opacity: 1 }], {
          duration: 420,
          delay: old ? 0 : Math.min(index * 35, 140),
          easing: "cubic-bezier(.22,1,.36,1)",
          fill: "backwards"
        });
        animations.set(card, animation);
        animation.onfinish = () => {
          animation.cancel();
          if (animations.get(card) === animation) animations.delete(card);
        };
      });
    }
    refreshLayout();
  }

  motion.addEventListener("change", () => { settle(); mount(); });
  document.addEventListener("visibilitychange", mount);
  window.addEventListener("pagehide", () => {
    settle();
    cancelAnimationFrame(layoutFrame);
    unmount();
    if (lanyardVisibilityObserver) lanyardVisibilityObserver.disconnect();
    lanyardVisibilityObserver = null;
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) {
      if (lanyard && !lanyardVisibilityObserver) observeLanyardVisibility();
      mount();
    }
  });
  // Image/font loading and filtering can change act positions after first paint.
  document.querySelectorAll("main img").forEach(image => {
    if (!image.complete) image.addEventListener("load", refreshLayout, { once: true });
  });

  window.PortfolioMotion = {
    filterProjects,
    refresh: refreshLayout,
    getState: () => ({
      reduced: motion.matches,
      instances: window.ScrollCraft?.instances.length || 0,
      animations: animations.size,
      lanyardMounted: !!lanyardDispose,
      lanyardPending: !!(lanyardIdleHandle || lanyardMountTimer),
      lanyardNearViewport,
      lanyardTier
    })
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleLanyard, { once: true });
  } else scheduleLanyard();
  mount();
})();
