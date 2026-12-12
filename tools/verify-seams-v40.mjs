#!/usr/bin/env node
/** Browser regression v3.15.40: npm run test:seams
 * Memverifikasi:
 *  1. Splash non-blocking (kunjungan pertama < 1.4s; kunjungan sesi & reduced-motion instan).
 *  2. Keluar kinetik PORTFOLIO per huruf (--cy valid, bukan `%` di calc()).
 *  2b. Judul kinetik terpecah luruh sebagai grup (--ra-chrome-o) sebelum
 *      menyentuh sticky header, di tema terang & gelap, lalu pulih utuh.
 *  2c. Nol CLS: tinggi hero identik antara poster statis & kanvas WebGL, dan
 *      slot jejak Basecamp (.cs-trace) tidak menggeser dokumen saat mendaki.
 *  2d. Lanyard tiering: software-GL & HP sentuh memakai poster statis tanpa
 *      longtask shader; desktop GPU halus mount-idle -> dispose -> remount.
 *  3. Sambungan #ascent -> #contact: 2.023 mdpl tepat di puncak, copy/HUD/kontrol
 *     menutup sebelum unpin, nol sentuhan header / tumpang-tindih Basecamp,
 *     ground fajar + punggungan tetap hidup sampai Basecamp tiba.
 *  4. Momentum gulir berbasis dt settle penuh ke nol.
 *  5. Paritas mirror /experience/: ground opaque, nol cue to > 1, FRAME 32/32.
 * Serves this checkout on an ephemeral localhost port; never accesses production.
 */
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = process.env.SEAMS_EVIDENCE_DIR || resolve(root, 'test-results/seams-v40');
mkdirSync(output, { recursive: true });
const executablePath = process.env.CHROME_PATH || [
  '/opt/playwright-browsers/chromium-1243/chrome-linux64/chrome',
  '/usr/local/bin/chromium', '/usr/bin/chromium', '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find(existsSync);
if (!executablePath) throw new Error('Set CHROME_PATH to an installed Chrome/Chromium executable.');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ico': 'image/x-icon' };
const server = createServer((request, response) => {
try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
    if (!file.startsWith(root + sep)) { response.writeHead(403).end(); return; }
    response.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    response.end(readFileSync(file));
  } catch (_) { if (!response.headersSent && !response.writableEnded) response.writeHead(404); try { response.end(); } catch (_) {} }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  function disableWebGL(context) {
  // Software WebGL (SwiftShader/SwANGLE) pada mesin 1-core memblokir kompositor
  // selama detik-an saat compile shader Three.js. Uji sambungan gulir & momentum
  // memakai jalur fallback non-WebGL2 yang resmi didukung scrollcraft-init.js
  // (poster statis front-v6.jpg tetap tampil; engine ScrollCraft & kanvas 2D
  // langit #ascent tetap berjalan penuh).
  return context.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type === 'webgl2' || type === 'webgl' || type === 'experimental-webgl') return null;
      return orig.call(this, type, ...args);
    };
  });
}


let checks = 0;
function check(value, message) { assert.ok(value, message); checks++; console.log('PASS', message); }

try {
  // 1. Splash: first visit fast, repeat session visit & reduced motion instant.
  const splashCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  await disableWebGL(splashCtx);
  const sp = await splashCtx.newPage();
  const splashErrors = [];
  sp.on('pageerror', e => splashErrors.push(e.message));
  const t0 = Date.now();
  await sp.goto(base, { waitUntil: 'domcontentloaded' });
  await sp.waitForFunction(() => !document.getElementById('site-splash') && window.__raSplashMs > 0, null, { timeout: 6000, polling: 100 });
  const firstMs = Date.now() - t0;
  const splashTiming = await sp.evaluate(() => ({ gone: window.__raSplashMs, start: window.__raSplashStart || 0 }));
  const visibleMs = splashTiming.gone - splashTiming.start;
  check(visibleMs > 0 && visibleMs < 1400 && splashTiming.gone < 3500 && firstMs < 4000,
    `first-visit splash lifts promptly (${visibleMs}ms visible, ${splashTiming.gone}ms in-page; was 2220-3320ms+)`);
  check(splashErrors.length === 0, 'first-visit boot has zero runtime errors');
  check(await sp.locator('#hero-title').evaluate(el => {
    const r = el.getBoundingClientRect();
    return r.height > 20 && Number(getComputedStyle(el).opacity) === 1;
  }), 'hero PORTFOLIO heading visible immediately after first-visit stamp');

  const t1 = Date.now();
  await sp.reload({ waitUntil: 'domcontentloaded' });
  const repeatState = await sp.evaluate(() => ({
    skipClass: document.documentElement.classList.contains('splash-skip'),
    splashPresent: !!document.getElementById('site-splash'),
    display: document.getElementById('site-splash') ? getComputedStyle(document.getElementById('site-splash')).display : 'removed'
  }));
  await sp.waitForFunction(() => !document.getElementById('site-splash'), null, { timeout: 1000 });
  check(repeatState.skipClass && (repeatState.display === 'none' || repeatState.display === 'removed') && Date.now() - t1 < 3000,
    `repeat session visit skips splash before paint (display:none pre-paint, ${Date.now() - t1}ms wall)`);
  await sp.screenshot({ path: resolve(output, 'hero-first-paint.png') });
  await splashCtx.close();

  const rmCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await disableWebGL(rmCtx);
  const rm = await rmCtx.newPage();
  const t2 = Date.now();
  await rm.goto(base, { waitUntil: 'domcontentloaded' });
  await rm.waitForFunction(() => !document.getElementById('site-splash'), null, { timeout: 1000 });
  const rmSplash = await rm.evaluate(() => ({ skip: document.documentElement.classList.contains('splash-skip'), visibleMs: (window.__raSplashMs || 0) - (window.__raSplashStart || 0) }));
  check(rmSplash.skip && rmSplash.visibleMs <= 16 && Date.now() - t2 < 8000,
    `reduced-motion visit skips splash instantly (${rmSplash.visibleMs}ms visible, pre-paint skip)`);
  await rmCtx.close();

  // 2. Hero kinetic per-character exit uses valid --cy (no `%` in calc()).
  const heroCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  await disableWebGL(heroCtx);
  const hp = await heroCtx.newPage();
  await hp.goto(base, { waitUntil: 'domcontentloaded' });
  await hp.waitForFunction(() => !document.getElementById('site-splash') && document.documentElement.classList.contains('sc-ready'));
  const heroExit = await hp.evaluate(async () => {
    const hero = document.querySelector('.hero');
    const target = hero.getBoundingClientRect().top + scrollY + hero.getBoundingClientRect().height * 0.75 * 0.55;
    window.scrollTo({ top: Math.round(target), behavior: 'instant' });
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const chars = Array.from(document.querySelectorAll('#hero-title .hero-char')).map(el => {
      const cs = getComputedStyle(el);
      const parts = cs.translate === 'none' ? [0, 0] : cs.translate.split(/\s+/).map(v => parseFloat(v) || 0);
      return { ci: Number(cs.getPropertyValue('--ci')), cy: Number(cs.getPropertyValue('--cy')), ty: parts[1] || 0, rotate: cs.rotate, opacity: Number(cs.opacity), rawTranslate: cs.translate };
    });
    return { heroP: Number(hero.style.getPropertyValue('--ra-hero-p')), chars };
  });
  check(heroExit.heroP > 0.4 && heroExit.heroP < 0.7, `hero exit progress mid-flight (${heroExit.heroP})`);
  check(heroExit.chars.every(c => c.rawTranslate !== 'none' && Math.abs(c.ty) > 2),
    'every PORTFOLIO letter translates vertically during hero exit (valid CSS translate)');
  check(heroExit.chars.some(c => c.cy === -1 && c.ty < 0) && heroExit.chars.some(c => c.cy === 1 && c.ty > 0),
    'odd/even PORTFOLIO letters scatter in opposite vertical directions (--cy)');
  check(heroExit.chars.every(c => c.opacity < 1 && c.opacity > 0.2),
    'PORTFOLIO letters dissolve progressively without vanishing abruptly');
  const lanyardFallback = await hp.evaluate(() => ({
    isStatic: document.getElementById('hero-lanyard').classList.contains('is-static'),
    bg: getComputedStyle(document.getElementById('hero-lanyard')).backgroundImage,
    mounted: PortfolioMotion.getState().lanyardMounted
  }));
  check(lanyardFallback.isStatic && !lanyardFallback.mounted && /front-v6\.jpg/.test(lanyardFallback.bg),
    'non-WebGL2 device keeps static 3D lanyard poster without blocking scroll');
  await hp.screenshot({ path: resolve(output, 'hero-kinetic-exit.png') });
  await heroCtx.close();

  // 2b. Split kinetic headings dissolve as a group before touching the sticky
  // header (.sc-is-split is locked to opacity:1 !important by scrollcraft.css,
  // so paintChrome must drive --ra-chrome-o, never inline opacity).
  for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    for (const theme of ['light', 'dark']) {
      const chCtx = await browser.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500, reducedMotion: 'no-preference' });
      await disableWebGL(chCtx);
      const cp = await chCtx.newPage();
      await cp.goto(base, { waitUntil: 'domcontentloaded' });
      await cp.waitForFunction(() => !document.getElementById('site-splash') && window.PortfolioLiving && document.documentElement.classList.contains('sc-ready'));
      if (theme === 'dark') {
        await cp.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
      }
      const chromeWalk = await cp.evaluate(async () => {
        const header = document.querySelector('.site-header');
        const out = [];
        const settle = async () => {
          if (window.portfolioScroll) window.portfolioScroll.read();
          await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        };
        const maxY = document.documentElement.scrollHeight - innerHeight;
        for (const id of ['interest-heading', 'hiking-heading', 'contact-heading']) {
          const el = document.getElementById(id);
          const docTop = el.getBoundingClientRect().top + scrollY;
          const hh = header.getBoundingClientRect().height;
          const read = () => {
            const r = el.getBoundingClientRect();
            const units = Array.from(el.querySelectorAll('.sc-split__i'));
            return {
              top: r.top, headerBottom: header.getBoundingClientRect().bottom,
              groupOp: Number(getComputedStyle(el).opacity),
              maxUnitOp: Math.max(...units.map(u => Number(getComputedStyle(u).opacity) || 0)),
              under: el.classList.contains('is-under-chrome'),
              varO: el.style.getPropertyValue('--ra-chrome-o'),
              chromeWroteInline: el.dataset.raChromeWritten !== undefined
            };
          };
          scrollTo({ top: Math.min(maxY, Math.round(docTop - hh - 13)), behavior: 'instant' });
          await settle();
          const mid = read();
          scrollTo({ top: Math.min(maxY, Math.round(docTop - hh + 4)), behavior: 'instant' });
          await settle();
          const under = read();
          scrollTo({ top: Math.min(maxY, Math.round(docTop - hh - 90)), behavior: 'instant' });
          await settle();
          const restored = read();
          out.push({ id, mid, under, restored });
        }
        return out;
      });
      for (const row of chromeWalk) {
        const tag = `${vp.width}px ${theme} #${row.id}`;
        if (row.mid.top > row.mid.headerBottom + 26) {
          // Short trailing section on tall desktop: page bottom stops before
          // the heading enters the 26px header fade zone, so it must stay 1.
          check(!row.mid.under && row.mid.groupOp === 1,
            `${tag}: stays fully opaque when page bottom keeps it clear of header (top=${row.mid.top.toFixed(1)})`);
        } else {
          check(row.mid.under && row.mid.groupOp > 0.25 && row.mid.groupOp < 0.75 && !row.mid.chromeWroteInline,
            `${tag}: group opacity follows --ra-chrome-o mid-fade (${row.mid.groupOp}) without inline override`);
        }
        if (row.under.top < row.under.headerBottom) {
          check(row.under.groupOp === 0,
            `${tag}: fully dissolved before sliding under sticky header (top=${row.under.top.toFixed(1)} < ${row.under.headerBottom})`);
        } else {
          check(!row.under.under && row.under.groupOp === 1,
            `${tag}: never falsely faded while still below header (top=${row.under.top.toFixed(1)})`);
        }
        check(!row.restored.under && row.restored.groupOp === 1 && row.restored.varO === '' && row.restored.maxUnitOp > 0.9,
          `${tag}: restores cleanly below header with engine unit reveal intact (${row.restored.maxUnitOp})`);
      }
      await chCtx.close();
    }
  }

  // 2c. Zero layout shift: hero lanyard static<->WebGL box & Basecamp trace rail.
  for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
    const clsCtx = await browser.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500, reducedMotion: 'no-preference' });
    await disableWebGL(clsCtx);
    const cp = await clsCtx.newPage();
    await cp.goto(base, { waitUntil: 'domcontentloaded' });
    await cp.waitForFunction(() => !document.getElementById('site-splash') && window.PortfolioLiving && document.documentElement.classList.contains('sc-ready'));
    await cp.evaluate(() => document.fonts.ready);
    const cls = await cp.evaluate(async () => {
      const settle = async () => {
        if (window.portfolioScroll) window.portfolioScroll.read();
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      };
      const docTop = el => Math.round(el.getBoundingClientRect().top + scrollY);
      const hero = document.querySelector('.hero');
      const lanyard = document.getElementById('hero-lanyard');
      const contact = document.getElementById('contact');
      const footer = document.getElementById('site-footer');
      const ascent = document.getElementById('ascent');
      const trace = () => document.querySelector('.cs-trace');

      const heroStaticH = Math.round(hero.getBoundingClientRect().height);
      lanyard.classList.remove('is-static');
      await settle();
      const heroCanvasH = Math.round(hero.getBoundingClientRect().height);
      lanyard.classList.add('is-static');
      await settle();

      scrollTo({ top: 0, behavior: 'instant' });
      await settle();
      const before = {
        docH: document.documentElement.scrollHeight,
        contactTop: docTop(contact),
        footerTop: docTop(footer),
        traceH: Math.round(trace().getBoundingClientRect().height),
        traceHidden: trace().hidden,
        traceVisibleState: PortfolioLiving.getState().visitorTrace.visible
      };

      // Record two deliberate interactions (filtering projects legitimately
      // changes #projects height; capture the post-filter baseline before climb).
      document.querySelector('.filter-btn[data-filter="bot"]').click();
      document.querySelectorAll('.cmd-row')[1].click();
      await settle();
      const baseline = {
        docH: document.documentElement.scrollHeight,
        contactTop: docTop(contact),
        footerTop: docTop(footer),
        traceH: Math.round(trace().getBoundingClientRect().height),
        items: PortfolioLiving.getState().visitorTrace.items.length
      };

      // Climb to the summit so maxClimbedAlt records 2.023 mdpl and populates chips.
      const aTop = docTop(ascent);
      const travel = ascent.offsetHeight - innerHeight;
      scrollTo({ top: aTop + travel * 0.55, behavior: 'instant' });
      await settle();
      const midClimb = {
        docH: document.documentElement.scrollHeight,
        contactTop: docTop(contact),
        footerTop: docTop(footer),
        traceH: Math.round(trace().getBoundingClientRect().height)
      };
      scrollTo({ top: aTop + travel, behavior: 'instant' });
      await settle();
      scrollTo({ top: docTop(contact) - 40, behavior: 'instant' });
      await settle();
      const rail = document.querySelector('.cs-trace-list');
      const after = {
        docH: document.documentElement.scrollHeight,
        contactTop: docTop(contact),
        footerTop: docTop(footer),
        traceH: Math.round(trace().getBoundingClientRect().height),
        traceHidden: trace().hidden,
        items: PortfolioLiving.getState().visitorTrace.items,
        maxClimbedAlt: PortfolioLiving.getState().visitorTrace.maxClimbedAlt,
        railScrollable: rail.classList.contains('is-scrollable'),
        railTab: rail.getAttribute('tabindex'),
        overflow: document.documentElement.scrollWidth > innerWidth
      };
      rail.focus();
      rail.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
      rail.scrollLeft = rail.scrollWidth;
      rail.dispatchEvent(new Event('scroll'));
      await settle();
      const railEnd = { scrollLeft: rail.scrollLeft, atEnd: rail.classList.contains('is-at-end') };
      return { heroStaticH, heroCanvasH, before, baseline, midClimb, after, railEnd };
    });
    const tag = `${vp.width}px CLS`;
    check(cls.heroStaticH === cls.heroCanvasH,
      `${tag}: hero height identical between static poster and WebGL lanyard (${cls.heroStaticH}px)`);
    check(cls.baseline.items === 2 && cls.baseline.docH === cls.midClimb.docH && cls.baseline.docH === cls.after.docH &&
      cls.baseline.contactTop === cls.midClimb.contactTop && cls.baseline.contactTop === cls.after.contactTop &&
      cls.baseline.footerTop === cls.after.footerTop,
      `${tag}: document height & Basecamp/footer offsets stay fixed while climbing (${cls.baseline.docH}px)`);
    check(cls.before.traceH === cls.baseline.traceH && cls.before.traceH === cls.midClimb.traceH && cls.before.traceH === cls.after.traceH && cls.before.traceH >= 58 && cls.before.traceH <= 60,
      `${tag}: Basecamp trace slot keeps fixed height (${cls.before.traceH}px border-box + 12px margin)`);
    check(cls.before.traceHidden && !cls.before.traceVisibleState && !cls.after.traceHidden && cls.after.items.length === 3 && cls.after.maxClimbedAlt === 2023,
      `${tag}: trace state flips from empty placeholder to 3 real chips incl. 2.023 mdpl summit without layout shift`);
    check(cls.after.railScrollable && cls.after.railTab === '0' && !cls.after.overflow && cls.railEnd.scrollLeft > 0 && cls.railEnd.atEnd,
      `${tag}: overflowing chip rail is keyboard-focusable, scrolls to end, clears edge fade & causes no page overflow`);
    await cp.screenshot({ path: resolve(output, `basecamp-trace-${vp.width}.png`) });
    await clsCtx.close();
  }

  // 2d. Lanyard tiering: software GL & touch phones keep crisp static poster
  // (no multi-second shader-compile longtask); hardware fine-pointer desktop
  // mounts on idle, disposes offscreen, and remounts on return.
  {
    const SWIFT = 'ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)';
    const HW = 'ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Direct3D11 vs_5_0 ps_5_0, D3D11)';
    const stubGL = (renderer, cores) => `
      Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => ${cores} });
      const orig = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        const ctx = orig.call(this, type, ...args);
        if (ctx && (type === 'webgl2' || type === 'webgl')) {
          const origGetParam = ctx.getParameter.bind(ctx);
          ctx.getParameter = p => {
            if (p === 0x9246 || p === 0x1F01) return ${JSON.stringify(renderer)};
            return origGetParam(p);
          };
          ctx.getExtension = name => name === 'WEBGL_debug_renderer_info'
            ? { UNMASKED_RENDERER_WEBGL: 0x9246, UNMASKED_VENDOR_WEBGL: 0x9245 }
            : (name === 'WEBGL_lose_context' ? { loseContext() {} } : orig.getExtension(name));
        }
        return ctx;
      };
    `;

    // Software rasterizer: static poster, zero canvas, no boot longtask > 400ms.
    const swCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
    await swCtx.addInitScript(stubGL(SWIFT, 8));
    await swCtx.addInitScript(() => {
      window.__bootLongtasks = [];
      try {
        new PerformanceObserver(list => {
          for (const e of list.getEntries()) window.__bootLongtasks.push(Math.round(e.duration));
        }).observe({ entryTypes: ['longtask'] });
      } catch (_) {}
    });
    const swp = await swCtx.newPage();
    await swp.goto(base, { waitUntil: 'domcontentloaded' });
    await swp.waitForFunction(() => !document.getElementById('site-splash') && window.PortfolioMotion);
    await swp.waitForTimeout(1400);
    const swState = await swp.evaluate(() => ({
      tier: PortfolioMotion.getState().lanyardTier,
      mounted: PortfolioMotion.getState().lanyardMounted,
      isStatic: document.getElementById('hero-lanyard').classList.contains('is-static'),
      canvases: document.querySelectorAll('#hero-lanyard canvas').length,
      maxLongtask: Math.max(0, ...window.__bootLongtasks)
    }));
    check(swState.tier === 'software-gl' && !swState.mounted && swState.isStatic && swState.canvases === 0,
      `software WebGL (SwiftShader) keeps static lanyard poster without compiling PBR shaders (${swState.tier})`);
    // Budget < 1.5s on a 1-core software canvas (boot seeds the offscreen #ascent
    // 2D sky canvas by contract + GC from prior contexts); the PBR shader-compile
    // stall this guards against measured 6,834ms before lanyard tiering.
    check(swState.maxLongtask < 1500, `software WebGL boot has no multi-second shader stall (max longtask ${swState.maxLongtask}ms)`);
    await swCtx.close();

    // Coarse-pointer phone with hardware GPU: static poster saves battery.
    const touchCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
    await touchCtx.addInitScript(stubGL(HW, 8));
    const tp = await touchCtx.newPage();
    await tp.goto(base, { waitUntil: 'domcontentloaded' });
    await tp.waitForFunction(() => !document.getElementById('site-splash') && window.PortfolioMotion);
    await tp.waitForTimeout(1100);
    const touchState = await tp.evaluate(() => ({
      tier: PortfolioMotion.getState().lanyardTier,
      mounted: PortfolioMotion.getState().lanyardMounted,
      isStatic: document.getElementById('hero-lanyard').classList.contains('is-static')
    }));
    check(touchState.tier === 'touch-static' && !touchState.mounted && touchState.isStatic,
      `touch phone keeps static lanyard poster even on hardware GPU (${touchState.tier})`);
    await touchCtx.close();

    // Hardware fine-pointer desktop: full idle mount -> offscreen dispose -> remount.
    const hwCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, hasTouch: false, reducedMotion: 'no-preference' });
    await hwCtx.addInitScript(stubGL(HW, 8));
    await hwCtx.addInitScript(() => {
      window.__lanyardSpy = { mounts: 0, disposes: 0 };
      Object.defineProperty(window, 'Lanyard3D', {
        configurable: true,
        get() {
          return {
            mount(el) {
              window.__lanyardSpy.mounts++;
              const c = document.createElement('canvas');
              c.className = 'lanyard-canvas';
              el.appendChild(c);
              return () => {
                window.__lanyardSpy.disposes++;
                c.remove();
              };
            }
          };
        },
        set() {}
      });
    });
    const hwp = await hwCtx.newPage();
    await hwp.goto(base, { waitUntil: 'domcontentloaded' });
    await hwp.waitForFunction(() => !document.getElementById('site-splash') && window.PortfolioMotion && PortfolioMotion.getState().lanyardMounted === true, null, { timeout: 5000 });
    const hwTop = await hwp.evaluate(() => ({
      tier: PortfolioMotion.getState().lanyardTier,
      isStatic: document.getElementById('hero-lanyard').classList.contains('is-static'),
      spy: window.__lanyardSpy
    }));
    check(hwTop.tier === 'webgl' && !hwTop.isStatic && hwTop.spy.mounts === 1 && hwTop.spy.disposes === 0,
      'hardware fine-pointer desktop mounts interactive lanyard on idle', hwTop);
    await hwp.evaluate(() => {
      const pr = document.getElementById('projects');
      scrollTo({ top: pr.getBoundingClientRect().top + scrollY, behavior: 'instant' });
    });
    await hwp.waitForFunction(() => PortfolioMotion.getState().lanyardMounted === false && window.__lanyardSpy.disposes === 1, null, { timeout: 5000 });
    const hwAway = await hwp.evaluate(() => ({
      isStatic: document.getElementById('hero-lanyard').classList.contains('is-static'),
      canvases: document.querySelectorAll('#hero-lanyard canvas').length,
      spy: window.__lanyardSpy
    }));
    check(hwAway.isStatic && hwAway.canvases === 0 && hwAway.spy.disposes === 1,
      'scrolling past hero disposes WebGL renderer and restores static poster', hwAway);
    await hwp.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await hwp.waitForFunction(() => PortfolioMotion.getState().lanyardMounted === true && window.__lanyardSpy.mounts === 2, null, { timeout: 5000 });
    check(true, 'returning to hero remounts interactive lanyard cleanly (mounts=2)');
    await hwCtx.close();
  }

  // 3. #ascent -> #contact seam across desktop & phones.
  for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
    const ctx = await browser.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500, reducedMotion: 'no-preference' });
    await disableWebGL(ctx);
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => !document.getElementById('site-splash') && window.PortfolioLiving && document.documentElement.classList.contains('sc-ready'));
    // Scroll near #ascent so native lazy-load fetches the sky plate, then wait
    // for decode so the ground check measures paint rather than network timing.
    await page.evaluate(() => {
      const a = document.getElementById('ascent');
      const im = document.querySelector('.ascent__sky-img');
      if (im) im.loading = 'eager';
      window.scrollTo({ top: a.getBoundingClientRect().top + scrollY - innerHeight * 0.5, behavior: 'instant' });
    });
    await page.waitForFunction(() => {
      const im = document.querySelector('.ascent__sky-img');
      return im && im.complete && im.naturalWidth > 0;
    }, null, { timeout: 8000 });
    await page.waitForTimeout(200);

    const seam = await page.evaluate(async () => {
      const ascent = document.getElementById('ascent');
      const stage = ascent.querySelector('.ascent__stage');
      const header = document.querySelector('.site-header');
      const contactCard = document.querySelector('.contact-card');
      const copyEls = [
        document.getElementById('ascent-heading'),
        ascent.querySelector('.ascent__lede'),
        ascent.querySelector('.ascent__hud'),
        ascent.querySelector('.ascent__controls')
      ];
      const routeWrap = ascent.querySelector('.ascent__route-wrap');
      const rail = document.getElementById('ascent-rail');
      const top = ascent.getBoundingClientRect().top + scrollY;
      const travel = ascent.offsetHeight - innerHeight;
      const maxY = document.documentElement.scrollHeight - innerHeight;
      const stops = [];

      const sample = async (y, label) => {
        window.scrollTo({ top: Math.min(maxY, Math.round(y)), behavior: 'instant' });
        if (window.portfolioScroll) window.portfolioScroll.read();
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        const hr = header.getBoundingClientRect();
        const sr = stage.getBoundingClientRect();
        const cr = contactCard.getBoundingClientRect();
        const st = PortfolioLiving.getState();
        const copyOps = copyEls.map(el => {
          const units = el.querySelectorAll('.sc-split__i');
          let u = 1;
          if (units.length) { u = 0; units.forEach(n => { u = Math.max(u, Number(getComputedStyle(n).opacity) || 0); }); }
          return (Number(getComputedStyle(el).opacity) || 0) * u;
        });
        const routeOp = Number(getComputedStyle(routeWrap).opacity) || 0;
        const visParts = copyEls.map((el, i) => {
          const r = el.getBoundingClientRect();
          return { i, op: copyOps[i], t: r.top, b: r.bottom, l: r.left, r: r.right };
        }).filter(p => p.op > 0.05 && Math.min(p.b, sr.bottom, innerHeight) > Math.max(p.t, sr.top, 0) + 2);
        const headerHits = visParts.filter(p => p.t < hr.bottom - 1 && p.b > 0).length;
        const contactOverlaps = visParts.filter(p => Number(getComputedStyle(contactCard).opacity) > 0.05 &&
          Math.min(p.b, sr.bottom) > cr.top + 1 && Math.min(p.r, cr.right) > cr.left + 1).length;
        // Ground check: stage sky/ridge keeps real pixel detail while visible.
        let groundSpread = -1;
        if (sr.bottom > 0 && sr.top < innerHeight) {
          const skyImg = ascent.querySelector('.ascent__sky-img');
          const stageBg = getComputedStyle(stage).backgroundColor;
          const ridgeLen = ascent.querySelector('.ascent-route-line').getTotalLength();
          const sunOp = Number(getComputedStyle(ascent.querySelector('.ascent__sunbreak')).opacity) || 0;
          groundSpread = (skyImg && skyImg.complete && skyImg.naturalWidth > 0 && stageBg !== 'rgba(0, 0, 0, 0)' && ridgeLen > 100 && sunOp > 0.05) ? 1 : 0;
        }
        stops.push({
          label, y: Math.round(scrollY),
          alt: st.ascentAlt, camp: st.ascentCamp, p: st.ascentProgress,
          maxCopyOp: Math.max(...copyOps), routeOp,
          railTab: rail.getAttribute('tabindex'),
          headerHits, contactOverlaps, groundSpread,
          stageBottom: Math.round(sr.bottom),
          contactOp: Number(getComputedStyle(contactCard).opacity) || 0,
          overflow: document.documentElement.scrollWidth > innerWidth
        });
      };

      await sample(top + travel * 0.90, 'late-pin');
      await sample(top + travel, 'pin-end');
      for (let u = 0.10; u <= 0.901; u += 0.10) {
        await sample(top + travel + u * innerHeight, `unpin-${u.toFixed(1)}`);
      }
      return stops;
    });

    const pinEnd = seam.find(s => s.label === 'pin-end');
    check(pinEnd.alt === 2023 && pinEnd.camp === 'Puncak Telaga Angin',
      `${vp.width}px: summit resolves to exact 2.023 mdpl · Puncak Telaga Angin (not 2.022)`);
    check(pinEnd.maxCopyOp < 0.05 && pinEnd.railTab === '-1',
      `${vp.width}px: ascent copy/HUD/controls close at p=1 and rail leaves tab order`);
    for (const s of seam) {
      check(!s.overflow, `${vp.width}px ${s.label}: no horizontal overflow`);
      check(s.headerHits === 0, `${vp.width}px ${s.label}: no ascent copy under sticky header`);
      check(s.contactOverlaps === 0, `${vp.width}px ${s.label}: no ascent copy overlapping Basecamp card`);
      if (s.label.startsWith('unpin-')) {
        check(s.maxCopyOp < 0.05, `${vp.width}px ${s.label}: closed ascent copy never resurrects near header (${s.maxCopyOp})`);
      }
      // Geometry-only gate (deterministic check count): whenever >80px of the
      // ascent stage is still on screen, its dawn sky & ridge ground must stay
      // painted — regardless of how far #contact's CSS fade-in has progressed.
      if (s.stageBottom > 80) {
        check(s.groundSpread === 1, `${vp.width}px ${s.label}: dawn sky & ridge ground stay painted (no blank tail)`);
      }
    }
    check(seam[seam.length - 1].contactOp > 0.95, `${vp.width}px: Basecamp contact card resolves fully`);
    check(errors.length === 0, `${vp.width}px: zero runtime errors across ascent seam`);
    await page.screenshot({ path: resolve(output, `ascent-seam-${vp.width}.png`) });
    await ctx.close();
  }

  // 4. Momentum settles to exact zero promptly (dt-based).
  const momCtx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'no-preference' });
  await disableWebGL(momCtx);
  const mp = await momCtx.newPage();
  await mp.goto(base, { waitUntil: 'domcontentloaded' });
  await mp.waitForFunction(() => !document.getElementById('site-splash') && window.PortfolioLiving);
  await mp.evaluate(() => {
    const tl = document.getElementById('timeline');
    window.scrollTo({ top: tl.getBoundingClientRect().top + scrollY, behavior: 'instant' });
  });
  await mp.waitForTimeout(150);
  await mp.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await mp.waitForFunction(() => {
    const s = PortfolioLiving.getState();
    return window.scrollY === 0 && s.bandVelocity === 0 && s.flow === 0 && s.lean === 0 && s.ascentGust === 0;
  }, null, { timeout: 5000 });
  check(true, 'dt-based scroll momentum, lean & ascent gust settle to exact zero');
  await momCtx.close();

  // 5. /experience/ mirror parity on portfolio origin.
  const expCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
  const ep = await expCtx.newPage();
  await ep.goto(`${base}/experience/`, { waitUntil: 'domcontentloaded' });
  await ep.waitForFunction(() => window.ExperienceTransport && ExperienceTransport.getState().instances === 1);
  const expAudit = await ep.evaluate(() => {
    const over = [];
    document.querySelectorAll('[data-sc-cue]').forEach(el => {
      const n = el.getAttribute('data-sc-cue').trim().split(/\s+/).map(Number);
      if (n.length >= 2 && n[1] > 1) over.push(el.getAttribute('data-sc-cue'));
    });
    const alpha = sel => (getComputedStyle(document.querySelector(sel)).backgroundColor.match(/[\d.]+/g) || [0,0,0,1])[3];
    return {
      over,
      railA: Number(alpha('.act--rail .sc-stage') ?? 1),
      peakA: Number(alpha('.act--peak .sc-stage') ?? 1),
      ctas: Array.from(document.querySelectorAll('.site-bar .brand, .site-bar__cta, .act--close .cta, .transport__link')).map(a => a.href)
    };
  });
  check(expAudit.over.length === 0, 'portfolio /experience/: no cue window extends past p=1');
  check(expAudit.railA >= 0.99 && expAudit.peakA >= 0.99, 'portfolio /experience/: Act 3 & Act 4 stages have opaque grounds');
  check(expAudit.ctas.length === 4 && expAudit.ctas.every(h => h === 'https://rikimusicfy.vercel.app/'),
    'portfolio /experience/: all 4 player CTAs point to live rikimusicfy.vercel.app');
  await ep.evaluate(() => {
    const a = document.querySelector('.act--peak');
    scrollTo({ top: a.getBoundingClientRect().top + scrollY + (a.offsetHeight - innerHeight), behavior: 'instant' });
    ScrollCraft.instances[0].read();
  });
  await ep.waitForFunction(() => document.getElementById('peakFrame').textContent === 'FRAME 32/32');
  check(true, 'portfolio /experience/: Act 4 sequence resolves to FRAME 32/32 at pin end');
  await ep.screenshot({ path: resolve(output, 'experience-mobile-summit.png') });
  await expCtx.close();

  console.log(`\n${checks} v3.15.40 seam & liveness checks passed. Screenshots: ${output}`);
} finally {
  await browser.close();
  server.close();
}
