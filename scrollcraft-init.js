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
  let webglSupported;
  if (lanyard) {
    lanyard.dataset.mounted = "1";
    lanyard.classList.add("is-static");
    lanyard.setAttribute("aria-label", "Kartu identitas Riki Aksa");
  }

  function syncLanyard() {
    if (!lanyard) return;
    if (motion.matches || document.hidden) {
      if (lanyardObserver) lanyardObserver.disconnect();
      if (lanyardDispose) lanyardDispose();
      lanyardDispose = null;
      lanyard.classList.add("is-static");
      lanyard.setAttribute("aria-label", "Kartu identitas Riki Aksa");
      return;
    }
    if (!window.Lanyard3D || lanyardDispose) return;
    if (webglSupported === undefined) {
      try {
        const gl = document.createElement("canvas").getContext("webgl2");
        webglSupported = !!gl;
        if (gl) gl.getExtension("WEBGL_lose_context")?.loseContext();
      } catch (_) { webglSupported = false; }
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
    if (craft) craft.destroy();
    craft = null;
    window.portfolioScroll = null;
  }

  function mount() {
    unmount();
    syncLanyard();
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
  });
  window.addEventListener("pageshow", event => { if (event.persisted) mount(); });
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
      animations: animations.size
    })
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncLanyard, { once: true });
  } else syncLanyard();
  mount();
})();
