#!/usr/bin/env node
/** Browser regression: npm run test:motion
 * CHROME_PATH=/path/to/chrome MOTION_EVIDENCE_DIR=/path/to/shots npm run test:motion
 * Serves this checkout on an ephemeral localhost port; never accesses production.
 */
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = process.env.MOTION_EVIDENCE_DIR || resolve(root, 'test-results/motion');
mkdirSync(output, { recursive: true });
const executablePath = process.env.CHROME_PATH || [
  '/usr/local/bin/chromium', '/usr/bin/chromium', '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find(existsSync);
if (!executablePath) throw new Error('Set CHROME_PATH to an installed Chrome/Chromium executable.');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4' };
const server = createServer((request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(root + sep)) { response.writeHead(403).end(); return; }
    response.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    response.end(readFileSync(file));
  } catch (_) { response.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const url = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
let checks = 0;
function check(value, message) { assert.ok(value, message); checks++; console.log('PASS', message); }
async function open(context) {
  const page = await context.newPage();
  page.on('console', message => { if (message.type() === 'warning') console.log('BROWSER', message.text()); });
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !document.getElementById('site-splash'), { timeout: 10000 });
  return page;
}
try {
  for (const width of [320, 390, 768, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'no-preference' });
    const page = await open(context);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px: no horizontal overflow`);
    check(await page.locator('.hero h1').evaluate(el => el.scrollWidth <= el.clientWidth + 1), `${width}px: complete hero heading fits`);
    check(await page.evaluate(() => PortfolioMotion.getState().instances === 1), `${width}px: one engine instance`);
    await page.screenshot({ path: resolve(output, `portfolio-${width}-hero.png`) });

    const count = await page.locator('.project-card').count();
    await page.locator('.filter-btn[data-filter="bot"]').click();
    await page.waitForFunction(() => PortfolioMotion.getState().animations === 0);
    const filtered = await page.locator('.project-card:not([hidden])').count();
    check(filtered > 0 && filtered < count, `${width}px: filter preserves matching cards`);
    check(await page.locator('.filter-btn[data-filter="bot"]').getAttribute('aria-pressed') === 'true', `${width}px: filter state accessible`);
    for (const category of ['web', '3d', 'bot', 'semua']) {
      await page.locator(`.filter-btn[data-filter="${category}"]`).click();
    }
    await page.waitForFunction(() => PortfolioMotion.getState().animations === 0);
    check(await page.locator('.project-card:not([hidden])').count() === count, `${width}px: rapid filters restore all cards`);
    await page.screenshot({ path: resolve(output, `portfolio-${width}-projects.png`) });

    await page.emulateMedia({ reducedMotion: 'reduce' });
    try {
      await page.waitForFunction(() => ScrollCraft.instances.length === 0, null, { timeout: 5000 });
    } catch (error) {
      console.error('Motion diagnostics:', await page.evaluate(() => ({ state: PortfolioMotion.getState(),
        actual: matchMedia('(prefers-reduced-motion: reduce)').matches, visibility: document.visibilityState, managed: !!window.portfolioScroll, contains: ScrollCraft.instances.includes(window.portfolioScroll) })), errors);
      throw error;
    }
    check(await page.locator('#hero-lanyard').evaluate(el => el.classList.contains('is-static')), `${width}px: reduced motion keeps static identity card`);
    for (const id of ['about', 'projects', 'christy', 'timeline', 'contact']) {
      await page.locator('#' + id).scrollIntoViewIfNeeded();
      const visible = await page.locator('#' + id).evaluate(el => Array.from(el.querySelectorAll('[data-sc-in], [data-sc-reveal], .sc-split__i'))
        .every(child => getComputedStyle(child).opacity === '1' && getComputedStyle(child).clipPath === 'none'));
      check(visible, `${width}px: reduced-motion ${id} stays readable`);
    }
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.waitForFunction(() => ScrollCraft.instances.length === 1);
    check(await page.locator('#christy .feature-title').innerText() !== '', `${width}px: remount preserves kinetic heading`);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.locator('#theme-toggle').click();
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    check(await page.locator('#theme-toggle').getAttribute('aria-checked') === 'true', `${width}px: theme switch still works`);
    if (width < 768) {
      await page.locator('.menu-toggle').click();
      check(await page.locator('.menu-toggle').getAttribute('aria-expanded') === 'true', `${width}px: mobile menu opens`);
      await page.keyboard.press('Escape');
      check(await page.locator('.menu-toggle').getAttribute('aria-expanded') === 'false', `${width}px: Escape closes menu`);
    }
    check(errors.length === 0, `${width}px: no browser runtime errors`);
    await context.close();
  }

  const fallbackContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await fallbackContext.route('**/scrollcraft.js?*', route => route.abort());
  const fallback = await open(fallbackContext);
  check(await fallback.evaluate(() => !document.documentElement.classList.contains('sc-ready')), 'missing engine: no hidden-content state');
  check(await fallback.locator('.profile-frame').evaluate(el => getComputedStyle(el).clipPath === 'none'), 'missing engine: portrait is not wiped away');
  await fallback.locator('.filter-btn[data-filter="bot"]').click();
  check(await fallback.locator('.project-card:not([hidden])').count() > 0, 'missing engine: filters still work');
  await fallbackContext.close();

  // Lapisan hidup (scrollcraft-living.js): ground per seksi, jejak timeline,
  // dan angka mdpl yang tumbuh bersama bar elevasinya.
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const livingContext = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion });
    // Simulasikan produksi saat ini: /api/demo menolak origin luar (403).
    await livingContext.route('https://musicfyrik.web.id/api/demo*', route => route.fulfill({
      status: 403, contentType: 'application/json', body: '{"status":false,"code":"CROSS_ORIGIN_DENIED"}'
    }));
    const living = await open(livingContext);
    const label = reducedMotion === 'reduce' ? 'reduced-motion living' : 'living';
    const livingErrors = [];
    living.on('pageerror', error => livingErrors.push(error.message));
    const realHeights = await living.evaluate(() => TEKS.hiking.peaks.map(peak => parseInt(String(peak.height).replace(/\D/g, ''), 10)).join());
    const top = await living.evaluate(() => PortfolioLiving.getState());
    check(top.grounds === 8, `${label}: eight section grounds registered`);
    await living.evaluate(() => window.scrollTo({ top: document.querySelector('#projects').getBoundingClientRect().top + scrollY - 40, behavior: 'instant' }));
    await living.waitForTimeout(700);
    const middle = await living.evaluate(() => PortfolioLiving.getState());
    check(middle.ground && middle.ground !== top.ground, `${label}: page ground follows the section being read`);
    check(await living.evaluate(() => getComputedStyle(document.body).backgroundColor === PortfolioLiving.getState().ground), `${label}: body paints the live ground`);

    // Mini-player: metadata malas otomatis jatuh ke MP3 lokal saat stream 403,
    // menampilkan durasi nyata & label jujur tanpa pernah autoplay.
    await living.waitForFunction(() => {
      const m = PortfolioLiving.getState().musicDemo;
      return m.source === 'fallback' && m.duration > 0;
    }, null, { timeout: 6000 });
    const md = await living.evaluate(() => ({
      ...PortfolioLiving.getState().musicDemo,
      time: document.querySelector('.music-demo .md-time').textContent,
      paused: document.querySelector('.music-demo audio').paused,
      playing: document.querySelector('.music-demo').getAttribute('data-playing')
    }));
    check(md.duration > 1 && !md.time.startsWith('0:00 / 0:00'), `${label}: demo player resolves real duration via local fallback`);
    check(md.paused && md.playing === 'false' && /Cuplikan lokal/.test(md.label), `${label}: demo player labels fallback honestly without autoplay`);

    // Garis nav aktif: mendarat pas di link seksi tanpa garis ::after ganda.
    await living.waitForFunction(() => {
      if (PortfolioLiving.getState().navGlider.animating) return false;
      const a = document.querySelector('#nav a[href="#projects"]');
      const g = document.querySelector('#nav .nav-glider');
      if (!a || !g) return false;
      const ar = a.getBoundingClientRect(); const gr = g.getBoundingClientRect();
      return Math.abs(gr.left - ar.left) <= 1.5 && Math.abs(gr.width - ar.width) <= 1.5;
    }, null, { timeout: 4000 });
    check(await living.evaluate(() => {
      const a = document.querySelector('#nav a[href="#projects"]');
      return PortfolioLiving.getState().navGlider.visible && parseFloat(getComputedStyle(a, '::after').opacity) === 0;
    }), `${label}: nav glider lands pixel-aligned without double underline`);

    await living.evaluate(() => {
      const el = document.querySelector('#christy');
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 40, behavior: 'instant' });
    });
    if (reducedMotion === 'reduce') {
      await living.waitForFunction(() => PortfolioLiving.getState().navGlider.hash === '#christy');
      check(await living.evaluate(() => !PortfolioLiving.getState().navGlider.animating), `${label}: nav glider snaps instantly in reduced motion`);
    } else {
      await living.waitForFunction(() => PortfolioLiving.getState().navGlider.animating);
      check(true, `${label}: nav glider glides when active section changes`);
    }
    await living.waitForFunction(() => {
      if (PortfolioLiving.getState().navGlider.animating) return false;
      const a = document.querySelector('#nav a[href="#christy"]');
      const gr = document.querySelector('#nav .nav-glider').getBoundingClientRect();
      const ar = a.getBoundingClientRect();
      return Math.abs(gr.left - ar.left) <= 1.5 && Math.abs(gr.width - ar.width) <= 1.5;
    }, null, { timeout: 4000 });
    check(true, `${label}: nav glider settles on the newly active link`);

    await living.evaluate(() => window.scrollTo({ top: document.querySelector('#projects').getBoundingClientRect().top + scrollY - 40, behavior: 'instant' }));
    if (reducedMotion === 'reduce') {
      check(top.trail === 1 && top.peaks.join() === realHeights, `${label}: trail and heights are final without motion`);
    } else {
      check(top.peaks.every(value => value === 0) && top.reached === 0, `${label}: heights and trail wait for the reader`);
    }
    await living.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await living.waitForTimeout(1800);
    const end = await living.evaluate(() => PortfolioLiving.getState());
    const items = await living.locator('.tl-item').count();
    check(end.trail === 1 && end.reached === items, `${label}: every timeline stop lights up by the end`);
    check(end.peaks.join() === realHeights, `${label}: heights settle on the real mdpl values`);
    check(await living.locator('.peak-height .ra-sr').first().innerText() !== '', `${label}: screen readers get the final height`);
    await living.waitForFunction(() => {
      const a = PortfolioAltimeter.getState();
      return a.mdpl === 2023 && a.progress === 1 && /Telaga Angin/.test(a.camp);
    }, null, { timeout: 4000 });
    check(end.ascentAlt === 2023 && end.atSummit, `${label}: ascent HUD and floating altimeter both resolve at 2.023 mdpl`);
    const themeBefore = await living.evaluate(() => document.documentElement.getAttribute('data-theme') || 'light');
    const themeAfter = themeBefore === 'dark' ? 'light' : 'dark';
    await living.click('#theme-toggle');
    // Tunggu stickman selesai mendorong sakelar (~600 ms), lalu satu paint ground.
    await living.waitForFunction(expected => document.documentElement.getAttribute('data-theme') === expected, themeAfter, { timeout: 5000 });
    await living.waitForFunction(expected => {
      const dark = expected === 'dark';
      const m = PortfolioLiving.getState().ground.match(/\d+/g);
      if (!m) return false;
      const [r, g, b] = m.map(Number);
      return dark ? r + g + b < 120 : r + g + b > 600;
    }, themeAfter, { timeout: 3000 });
    check(await living.evaluate(() => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      const [r, g, b] = PortfolioLiving.getState().ground.match(/\d+/g).map(Number);
      return dark ? r + g + b < 120 : r + g + b > 600;
    }), `${label}: ground follows the manual theme switch`);
    // Lapisan hidup 2026-12: pil filter meluncur, momentum baca, penjelajah puncak.
    await living.evaluate(() => {
      const el = document.querySelector('#projects');
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 80, behavior: 'instant' });
      PortfolioLiving.refresh();
    });
    await living.waitForTimeout(400);
    await living.click('.filter-btn[data-filter="semua"]');
    await living.waitForFunction(() => !PortfolioMotion.getState().animations && !PortfolioLiving.getState().filterPill.animating);
    const pillStart = await living.evaluate(() => PortfolioLiving.getState().filterPill);
    check(pillStart.ready && pillStart.width > 30, `${label}: filter pill measures the active button`);
    await living.click('.filter-btn[data-filter="bot"]');
    if (reducedMotion === 'reduce') {
      check(await living.evaluate(() => !PortfolioLiving.getState().filterPill.animating), `${label}: filter pill snaps instantly in reduced motion`);
    } else {
      check(await living.evaluate(() => PortfolioLiving.getState().filterPill.animating), `${label}: filter pill glides between categories`);
    }
    await living.waitForFunction(() => {
      if (PortfolioMotion.getState().animations || PortfolioLiving.getState().filterPill.animating) return false;
      const btn = document.querySelector('.filter-btn[data-filter="bot"]').getBoundingClientRect();
      const pr = document.querySelector('#projects .filter-pill').getBoundingClientRect();
      return Math.abs(pr.left - btn.left) <= 1.5 && Math.abs(pr.width - btn.width) <= 1.5;
    }, null, { timeout: 4000 });
    const pillFit = await living.evaluate(() => {
      const bar = document.querySelector('#projects .filter-buttons').getBoundingClientRect();
      const btn = document.querySelector('.filter-btn[data-filter="bot"]').getBoundingClientRect();
      const pill = document.querySelector('#projects .filter-pill');
      const pr = pill.getBoundingClientRect();
      return {
        aligned: Math.abs(pr.left - btn.left) <= 1.5 && Math.abs(pr.width - btn.width) <= 1.5,
        btnTransparent: getComputedStyle(document.querySelector('.filter-btn[data-filter="bot"]')).backgroundColor === 'rgba(0, 0, 0, 0)',
        pillOpaque: getComputedStyle(pill).opacity === '1',
        inside: pr.left >= bar.left - 1 && pr.right <= bar.right + 1
      };
    });
    check(pillFit.aligned && pillFit.inside, `${label}: filter pill lands pixel-aligned with active button`);
    check(pillFit.btnTransparent && pillFit.pillOpaque, `${label}: filter pill carries active fill without double painting`);
    await living.click('.filter-btn[data-filter="semua"]');
    await living.waitForFunction(() => {
      if (PortfolioMotion.getState().animations || PortfolioLiving.getState().filterPill.animating) return false;
      const btn = document.querySelector('.filter-btn[data-filter="semua"]').getBoundingClientRect();
      const pr = document.querySelector('#projects .filter-pill').getBoundingClientRect();
      return Math.abs(pr.left - btn.left) <= 1.5 && Math.abs(pr.width - btn.width) <= 1.5;
    }, null, { timeout: 4000 });

    // Momentum baca: tumbuh saat gulir cepat, lalu meluruh penuh sampai 0 (rAF ikut tidur).
    await living.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await living.waitForFunction(() => {
      const s = PortfolioLiving.getState();
      return window.scrollY === 0 && s.bandVelocity === 0 && s.flow === 0 && s.lean === 0;
    }, null, { timeout: 4000 });
    const rush = await living.evaluate(async () => {
      let peakFlow = 0;
      let peakLean = 0;
      for (let i = 0; i < 6; i++) {
        window.scrollBy({ top: 140, behavior: 'instant' });
        await new Promise(resolve => requestAnimationFrame(resolve));
        const s = PortfolioLiving.getState();
        peakFlow = Math.max(peakFlow, s.flow);
        peakLean = Math.max(peakLean, s.lean);
      }
      return { flow: peakFlow, lean: peakLean };
    });
    if (reducedMotion === 'reduce') {
      check(rush.flow === 0 && rush.lean === 0, `${label}: momentum stays zero in reduced motion`);
      check(await living.evaluate(() => {
        const r = getComputedStyle(document.querySelector('.ridge-hiker')).rotate;
        return r === '0deg' || r === 'none';
      }), `${label}: hiker heading stays upright in reduced motion`);
    } else {
      check(rush.flow > 0.05 && rush.lean > 0.05, `${label}: fast downward scroll wakes momentum and lean`);
      await living.waitForFunction(() => {
        const s = PortfolioLiving.getState();
        return s.flow === 0 && s.lean === 0 && s.bandVelocity === 0;
      }, null, { timeout: 4000 });
      check(true, `${label}: momentum decays fully back to rest`);
    }

    // Penjelajah puncak: fokus keyboard mempratinjau titik SVG, Enter memilih & melepas,
    // dan klik titik SVG memilih baris puncak yang sama.
    await living.evaluate(() => {
      const el = document.querySelector('#hiking');
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 120, behavior: 'instant' });
    });
    await living.locator('.peak-row').nth(1).focus();
    await living.waitForFunction(() => PortfolioLiving.getState().previewPeak === 1 &&
      document.querySelector('.ridge-pt[data-peak-index="1"]').classList.contains('is-preview'));
    check(true, `${label}: focusing a peak row previews its ridge point`);
    const hitStayedInvisible = await living.evaluate(() => {
      const pt = document.querySelector('.ridge-pt[data-peak-index="1"]');
      const hit = pt.querySelector('.ridge-hit');
      const dot = pt.querySelector('circle:not(.ridge-hit)');
      const hs = getComputedStyle(hit);
      return hs.fill === 'rgba(0, 0, 0, 0)' && hs.transform === 'none' && getComputedStyle(dot).fill !== 'rgba(0, 0, 0, 0)';
    });
    check(hitStayedInvisible, `${label}: ridge hit-area stays invisible while visible dot lights up`);
    await living.keyboard.press('Enter');
    check(await living.evaluate(() => PortfolioLiving.getState().selectedPeak === 1), `${label}: Enter selects the focused peak`);
    check(await living.locator('.peak-row').nth(1).getAttribute('aria-pressed') === 'true', `${label}: peak selection exposes aria-pressed`);
    await living.keyboard.press('Enter');
    check(await living.evaluate(() => PortfolioLiving.getState().selectedPeak === -1), `${label}: Enter again deselects the peak`);
    await living.locator('.ridge-pt[data-peak-index="2"] .ridge-hit').click({ force: true });
    check(await living.evaluate(() => PortfolioLiving.getState().selectedPeak === 2), `${label}: clicking a ridge point selects its peak row`);
    await living.keyboard.press('Escape');
    await living.evaluate(() => document.activeElement && document.activeElement.blur());

    check(livingErrors.length === 0, `${label}: no browser runtime errors`);
    await livingContext.close();
  }

  const staticContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const staticPage = await staticContext.newPage();
  await staticPage.goto(url);
  check((await staticPage.locator('main').innerText()).length > 3000, 'no JavaScript: complete prerendered content');
  check(await staticPage.locator('h1').isVisible(), 'no JavaScript: heading is visible');
  await staticContext.close();
  console.log(`\n${checks} portfolio browser checks passed. Screenshots: ${output}`);
} finally {
  await browser.close();
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
}
