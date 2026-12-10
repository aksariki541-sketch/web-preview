#!/usr/bin/env node
/** Browser checks for the embedded MusicfyRik Scrollcraft experience. */
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = process.env.EXPERIENCE_EVIDENCE_DIR || resolve(root, 'test-results/experience');
mkdirSync(output, { recursive: true });
const executablePath = process.env.CHROME_PATH || [
  '/usr/local/bin/chromium', '/usr/bin/chromium', '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find(existsSync);
if (!executablePath) throw new Error('Set CHROME_PATH to an installed Chrome/Chromium executable.');

const types = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
  '.jpg': 'image/jpeg', '.png': 'image/png'
};
const server = createServer((request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    let file = resolve(root, '.' + pathname);
    if (!file.startsWith(root + sep)) { response.writeHead(403).end(); return; }
    if (existsSync(file) && statSync(file).isDirectory()) file = resolve(file, 'index.html');
    if (!existsSync(file)) throw new Error('not found');
    response.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    response.end(readFileSync(file));
  } catch (_) { response.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
let checks = 0;
const check = (value, message) => { assert.ok(value, message); checks++; console.log('PASS', message); };

try {
  const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  const desktop = await desktopContext.newPage();
  const errors = [];
  const failed = [];
  desktop.on('pageerror', error => errors.push(error.message));
  desktop.on('response', response => { if (response.status() >= 400 && response.url().startsWith(base)) failed.push(`${response.status()} ${response.url()}`); });
  await desktop.goto(`${base}/experience`, { waitUntil: 'networkidle' });
  await desktop.waitForFunction(() => window.ScrollCraft && ScrollCraft.instances.length === 1);
  check(await desktop.locator('main > section.act').count() === 5, 'experience desktop: five distinct acts render');
  check(await desktop.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'experience desktop: no horizontal overflow');
  check(await desktop.locator('h1').isVisible(), 'experience desktop: hero remains readable');
  check(await desktop.locator('#transportTrack[role="slider"]').count() === 1, 'experience desktop: real transport slider is accessible');

  await desktop.waitForFunction(() => performance.getEntriesByType('resource').filter(entry => entry.name.includes('/assets/frames/')).length === 32, null, { timeout: 10000 });
  check(true, 'experience desktop: all 32 local sequence frames are prewarmed');
  await desktop.screenshot({ path: resolve(output, 'experience-1440-hero.png') });

  const before = await desktop.locator('#tCur').textContent();
  await desktop.locator('[data-cue-index="2"]').click();
  await desktop.waitForFunction(text => document.getElementById('tCur').textContent !== text, before);
  await desktop.waitForTimeout(250);
  const transport = await desktop.evaluate(() => ({
    cue: document.getElementById('tCue').textContent,
    now: Number(document.getElementById('transportTrack').getAttribute('aria-valuenow')),
    scrollY
  }));
  check(transport.scrollY > 0 && transport.now > 0, 'experience desktop: transport cue scrubs page position');
  check(await desktop.locator('.act--rail').evaluate(el => el.getBoundingClientRect().top < innerHeight), 'experience desktop: cue reaches the tracklist act');
  await desktop.screenshot({ path: resolve(output, 'experience-1440-tracklist.png') });

  // v3.15.31 seam checks synced from rikimusicfy/public/experience:
  // Act 1 -> Act 2 handoff never shows a blank dark frame nor overlapping copy.
  const handoff = await desktop.evaluate(async () => {
    const hero = document.querySelector('.act--hero');
    const b2 = document.querySelector('.hero__beat2');
    const grid = document.querySelector('.flow-grid');
    const stage = hero.querySelector('[data-sc-stage]');
    const top = hero.getBoundingClientRect().top + scrollY;
    const travel = hero.offsetHeight - innerHeight;
    const stops = [];
    for (let y = Math.round(top + travel * 0.82); y <= Math.round(top + hero.offsetHeight * 0.94); y += Math.round(innerHeight * 0.10)) {
      window.scrollTo({ top: y, behavior: 'instant' });
      ScrollCraft.instances[0].read();
      await new Promise(r => setTimeout(r, 85));
      const br = b2.getBoundingClientRect(), sr = stage.getBoundingClientRect(), gr = grid.getBoundingClientRect();
      const b2Vis = Math.min(br.bottom, sr.bottom, innerHeight) - Math.max(br.top, sr.top, 0);
      const gridVis = Math.min(gr.bottom, innerHeight) - Math.max(gr.top, 0);
      const b2Op = b2Vis > 4 ? Number(getComputedStyle(b2).opacity) : 0;
      const gridOp = gridVis > 4 ? Number(getComputedStyle(grid).opacity) : 0;
      stops.push({ y: Math.round(scrollY), cover: Math.max(b2Op, gridOp), overlap: b2Op > 0.05 && gridOp > 0.05 && Math.min(br.bottom, sr.bottom) > gr.top + 1 });
    }
    return stops;
  });
  check(handoff.every(s => !s.overlap), 'experience desktop: Beat 2 and Act 2 copy never overlap during unpin');
  check(handoff.every(s => s.cover >= 0.5), 'experience desktop: Act 1 -> Act 2 handoff never leaves a blank dark frame');

  // Act 4 copy stays hidden on entry slide, then greets after lock above transport.
  const peakTop = await desktop.evaluate(() => {
    const act = document.querySelector('.act--peak');
    return act.getBoundingClientRect().top + scrollY;
  });
  const desktopVh = await desktop.evaluate(() => window.innerHeight);
  await desktop.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), Math.round(peakTop - desktopVh * 0.5));
  await desktop.waitForTimeout(120);
  check(await desktop.evaluate(() => Number(getComputedStyle(document.querySelector('.peak__copy')).opacity) < 0.05),
    'experience desktop: Act 4 copy hidden during entry slide (never crosses transport)');
  await desktop.evaluate(y => {
    const act = document.querySelector('.act--peak');
    const top = act.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: top + (act.offsetHeight - innerHeight) * 0.14, behavior: 'instant' });
    ScrollCraft.instances[0].read();
  }, peakTop);
  await desktop.waitForTimeout(150);
  const peakGreet = await desktop.evaluate(() => {
    const c = document.querySelector('.peak__copy').getBoundingClientRect();
    const b = document.getElementById('transport').getBoundingClientRect();
    return { op: Number(getComputedStyle(document.querySelector('.peak__copy')).opacity), bottom: c.bottom, barTop: b.top };
  });
  check(peakGreet.op >= 0.95 && peakGreet.bottom <= peakGreet.barTop - 4,
    'experience desktop: Act 4 copy greets fully inside safe zone once locked');

  check(await desktop.locator('.flow-figure[data-sc-spotlight] .flow-figure__groove').count() === 1,
    'experience desktop: Act 2 pointer spotlight and scroll-turned groove plane present');

  // v3.15.34 + v3.15.35 sync from rikimusicfy/public/experience:
  // live player CTAs, chip free of cue/parallax conflict, Act 4 late-pin hold,
  // and exact Act 3 rail landing on B2 at 52vw with data-sc-pan="0".
  const ctaHrefs = await desktop.locator('.site-bar .brand, .site-bar__cta, .act--close .cta, .transport__link').evaluateAll(els => els.map(el => el.href));
  check(ctaHrefs.length === 4 && ctaHrefs.every(h => h === 'https://rikimusicfy.vercel.app/'),
    'experience desktop: all player CTAs point to the live rikimusicfy.vercel.app host');
  check(await desktop.locator('.hero__chip').getAttribute('data-sc-parallax') === null &&
    await desktop.locator('.rail').getAttribute('data-sc-pan') === '0',
    'experience desktop: chip has no cue/parallax conflict and rail uses exact overflow pan');

  const lateHold = await desktop.evaluate(async () => {
    const peak = document.querySelector('.act--peak');
    const top = peak.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: top + (peak.offsetHeight - innerHeight) * 0.98, behavior: 'instant' });
    ScrollCraft.instances[0].read();
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const peakOp = Number(getComputedStyle(document.querySelector('.peak__copy')).opacity);
    const rail = document.querySelector('.act--rail');
    const rTop = rail.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: rTop + (rail.offsetHeight - innerHeight), behavior: 'instant' });
    ScrollCraft.instances[0].read();
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const b2 = document.querySelector('.track[data-track-index="3"]').getBoundingClientRect();
    return { peakOp, b2Center: b2.left + b2.width / 2, target: innerWidth * 0.52, active: ExperienceTransport.getState().activeTrack };
  });
  check(lateHold.peakOp >= 0.95, 'experience desktop: Act 4 copy holds full opacity through late pin (no empty dark unpin tail)');
  await seekActDesktop();
  async function seekActDesktop() {
    await desktop.evaluate(() => {
      const act = document.querySelector('.act--peak');
      const top = act.getBoundingClientRect().top + scrollY;
      window.scrollTo({ top: top + (act.offsetHeight - innerHeight) * 0.5, behavior: 'instant' });
      ScrollCraft.instances[0].read();
    });
    await desktop.waitForFunction(() => ExperienceTransport.getState().peakDwelling === true && Number(getComputedStyle(document.getElementById('peakDwellNote')).opacity) > 0.98);
  }
  const peakZones = await desktop.evaluate(() => {
    const r = (s) => document.querySelector(s).getBoundingClientRect();
    return { stamp: r('.peak__stamp'), note: r('.peak__dwell-note'), bar: r('#transport') };
  });
  check(peakZones.note.left >= peakZones.stamp.right + 16 &&
    Math.abs(peakZones.note.bottom - peakZones.stamp.bottom) <= 2 &&
    peakZones.note.bottom <= peakZones.bar.top - 24,
    'experience desktop: Act 4 dwell liner note shares stamp baseline with >=24px transport clearance');
  check(Math.abs(lateHold.b2Center - lateHold.target) <= 2.5 && lateHold.active === 3,
    'experience desktop: Act 3 rail lands final card B2 centered at 52vw at p=1');
  check(failed.length === 0, 'experience desktop: every local asset loads');
  check(errors.length === 0, 'experience desktop: no browser runtime errors');
  await desktopContext.close();

  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const mobile = await mobileContext.newPage();
  const mobileErrors = [];
  mobile.on('pageerror', error => mobileErrors.push(error.message));
  await mobile.goto(`${base}/experience`, { waitUntil: 'networkidle' });
  check(await mobile.evaluate(() => !window.ScrollCraft || ScrollCraft.instances.length === 0), 'experience reduced-motion: continuous engine stays unmounted');
  check(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'experience mobile: no horizontal overflow');
  check(await mobile.locator('.act--hero .sc-copy--lead:not(.hero__beat2)').evaluate(el => {
    const r = el.querySelector('h1').getBoundingClientRect();
    return getComputedStyle(el).opacity === '1' && r.height > 0 && r.top < innerHeight;
  }), 'experience reduced-motion: hero copy is visible');
  const readable = await mobile.locator('main > section.act').evaluateAll(acts => acts.every(act => getComputedStyle(act).opacity === '1'));
  check(readable, 'experience reduced-motion: every act stays readable');
  await mobile.screenshot({ path: resolve(output, 'experience-390-hero-reduced.png') });
  check(mobileErrors.length === 0, 'experience reduced-motion: no browser runtime errors');
  await mobileContext.close();

  console.log(`\n${checks} MusicfyRik experience checks passed. Screenshots: ${output}`);
} finally {
  await browser.close();
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
}
