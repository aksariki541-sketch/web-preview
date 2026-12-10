#!/usr/bin/env node
/** Browser regression for the living refresh:
 *  - /experience/: touch scratch on Act 4 vinyl (horizontal locks, vertical pan-y
 *    stays native, tap toggles play), touch scroll-light sweep, Act 3 arrow keys.
 *  - Portfolio: Basecamp live WITA sky phase, revisit-summit control, keyboard
 *    focus sheen on project windows, and zero horizontal overflow at 320/390px.
 *
 * Run: CHROME_PATH=/usr/local/bin/chromium npm run test:living
 */
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = process.env.LIVING_EVIDENCE_DIR || resolve(root, 'test-results/living-refresh');
mkdirSync(output, { recursive: true });
const executablePath = process.env.CHROME_PATH || [
  '/usr/local/bin/chromium', '/usr/bin/chromium', '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find(existsSync);
if (!executablePath) throw new Error('Set CHROME_PATH to an installed Chrome/Chromium executable.');

const types = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
  '.woff': 'font/woff', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon'
};
const server = createServer((request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    let file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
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

async function touchDrag(page, x, y, dx, dy, steps = 8, sample) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }] });
  for (let i = 1; i <= steps; i++) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: x + (dx * i) / steps, y: y + (dy * i) / steps, id: 1 }]
    });
    await page.waitForTimeout(18);
    if (sample && i === Math.ceil(steps / 2)) await sample();
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

try {
  // ---------------------------------------------------- 1. /experience/ touch --
  const touchCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'no-preference'
  });
  const tp = await touchCtx.newPage();
  const touchErrors = [];
  tp.on('pageerror', e => touchErrors.push(e.message));
  await tp.goto(`${base}/experience/`, { waitUntil: 'networkidle' });
  await tp.waitForFunction(() => window.ExperienceTransport && window.ExperienceRoom);

  const mxStart = await tp.locator('.hero').evaluate(el => Number(getComputedStyle(el).getPropertyValue('--sc-mx')));
  await tp.evaluate(() => window.scrollTo({ top: window.innerHeight * 0.9, behavior: 'instant' }));
  await tp.waitForTimeout(350);
  const heroLight = await tp.locator('.hero').evaluate(el => ({
    flag: el.getAttribute('data-exp-touch-light'),
    mx: Number(getComputedStyle(el).getPropertyValue('--sc-mx'))
  }));
  check(heroLight.flag === '1' && Math.abs(heroLight.mx - mxStart) > 0.1,
    'experience touch: Act 1 lamp light sweeps with scroll on touch devices');

  // Jump to Act 4 (needle drop) and test horizontal touch scratch.
  // (Pin buttons I/A/L/J/P are hidden on phones by design; use the public API.)
  await tp.evaluate(() => ExperienceTransport.jumpToAct(3));
  await tp.waitForFunction(() => ExperienceTransport.getState().chapterIndex === 3);
  await tp.waitForTimeout(400);
  // Start playback via transport so we can prove scratching pauses it and the
  // synthetic post-drag click does not resume it.
  await tp.locator('#transportToggle').click();
  await tp.waitForFunction(() => ExperienceTransport.getState().playing === true);

  const canvasBox = await tp.locator('.peak__canvas').boundingBox();
  const cx = canvasBox.x + canvasBox.width * 0.5;
  const cy = canvasBox.y + canvasBox.height * 0.5;
  const pBefore = await tp.evaluate(() => ExperienceTransport.getState().progress);
  let scratchSeen = false;
  await touchDrag(tp, cx, cy, -110, 4, 10, async () => {
    scratchSeen = await tp.evaluate(() => ExperienceRoom.getState().scratching);
  });
  await tp.waitForTimeout(220);
  const afterScratch = await tp.evaluate(() => ({
    p: ExperienceTransport.getState().progress,
    playing: ExperienceTransport.getState().playing,
    scratching: ExperienceRoom.getState().scratching
  }));
  check(scratchSeen && afterScratch.p < pBefore - 0.004 && !afterScratch.scratching,
    'experience touch: horizontal finger drag scratches Act 4 record backwards');
  check(afterScratch.playing === false,
    'experience touch: scratch pauses playback and suppressed click never resumes it');

  // Vertical drag on the same canvas must scroll natively without scratching.
  const yBefore = await tp.evaluate(() => window.scrollY);
  let verticalScratch = false;
  await touchDrag(tp, cx, cy, 3, -110, 10, async () => {
    verticalScratch = await tp.evaluate(() => ExperienceRoom.getState().scratching);
  });
  await tp.waitForTimeout(200);
  const yAfter = await tp.evaluate(() => window.scrollY);
  // Swiping a finger upward (dy < 0) scrolls the page downward (scrollY grows).
  check(!verticalScratch && yAfter > yBefore + 30,
    `experience touch: vertical finger drag keeps native pan-y scrolling without scratch lock (dy=${(yAfter - yBefore).toFixed(1)}px)`);

  // Tap on the canvas toggles playback cleanly.
  const playBeforeTap = await tp.evaluate(() => ExperienceTransport.getState().playing);
  await tp.touchscreen.tap(cx, cy);
  await tp.waitForTimeout(150);
  const playAfterTap = await tp.evaluate(() => ExperienceTransport.getState().playing);
  check(playAfterTap === !playBeforeTap, 'experience touch: tapping Act 4 canvas toggles play/pause');
  check(touchErrors.length === 0, 'experience touch: no browser runtime errors');
  await touchCtx.close();

  // ------------------------------------------ 2. /experience/ desktop arrows --
  const deskCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  const dp = await deskCtx.newPage();
  await dp.goto(`${base}/experience/`, { waitUntil: 'networkidle' });
  await dp.waitForFunction(() => window.ExperienceTransport);
  await dp.locator('[data-cue-index="2"]').click();
  await dp.waitForFunction(() => ExperienceTransport.getState().chapterIndex === 2);
  await dp.locator('.track[data-track-index="1"]').focus();
  await dp.keyboard.press('ArrowRight');
  await dp.waitForFunction(() => ExperienceTransport.getState().activeTrack === 2);
  check(await dp.evaluate(() => document.activeElement?.getAttribute('data-track-index')) === '2',
    'experience desktop: ArrowRight advances centered track and moves focus');
  await dp.keyboard.press('ArrowLeft');
  await dp.waitForFunction(() => ExperienceTransport.getState().activeTrack === 1);
  check(await dp.evaluate(() => !document.querySelector('.hero').hasAttribute('data-exp-touch-light')),
    'experience desktop: fine pointer keeps mouse-owned spotlight untouched');
  await deskCtx.close();

  // ------------------------------------- 3. /experience/ reduced-motion touch --
  const rmCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce'
  });
  const rp = await rmCtx.newPage();
  await rp.goto(`${base}/experience/`, { waitUntil: 'networkidle' });
  await rp.waitForTimeout(400);
  check(await rp.evaluate(() => !document.querySelector('.hero').hasAttribute('data-exp-touch-light')),
    'experience reduced-motion touch: static light, no scroll sweep');
  await rmCtx.close();

  // ------------------------------------------------------- 4. Portfolio web --
  for (const width of [320, 390, 1440]) {
    const pctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'no-preference' });
    const pp = await pctx.newPage();
    const pErrors = [];
    pp.on('pageerror', e => pErrors.push(e.message));
    await pp.goto(`${base}/`, { waitUntil: 'domcontentloaded' });
    await pp.waitForFunction(() => !document.getElementById('site-splash') && window.PortfolioLiving && PortfolioLiving.getState().grounds === 8 && document.querySelector('.cs-clock'));
    await pp.waitForTimeout(300);

    const expectedPhase = await pp.evaluate(() => {
      const h = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Makassar', hour: 'numeric', hour12: false }).format(new Date()));
      return h >= 5 && h < 8 ? 'dawn' : h >= 8 && h < 16 ? 'day' : h >= 16 && h < 19 ? 'dusk' : 'night';
    });
    const basecamp = await pp.evaluate(() => ({
      attr: document.querySelector('.contact-summit').getAttribute('data-sky-phase'),
      state: PortfolioLiving.getState().skyPhase,
      clockTitle: document.querySelector('.cs-clock')?.title || '',
      revisit: !!document.querySelector('.cs-revisit')
    }));
    const phaseWord = expectedPhase === 'night' ? 'malam' : expectedPhase === 'day' ? 'terang' : expectedPhase === 'dawn' ? 'fajar' : 'senja';
    check(basecamp.attr === expectedPhase && basecamp.state === expectedPhase && basecamp.clockTitle.includes(phaseWord) && basecamp.revisit,
      `portfolio ${width}px: Basecamp reflects real WITA sky phase (${expectedPhase}) ${JSON.stringify(basecamp)}`);

    await pp.locator('#contact').scrollIntoViewIfNeeded();
    await pp.waitForTimeout(500);
    check(await pp.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      `portfolio ${width}px: no horizontal overflow at Basecamp with revisit control`);
    if (width === 1440) {
      await pp.screenshot({ path: resolve(output, 'basecamp-1440.png') });
    }

    if (width === 1440) {
      // Keyboard focus-visible sheen on a project window.
      await pp.locator('#projects').scrollIntoViewIfNeeded();
      await pp.locator('.project-card').first().focus();
      await pp.keyboard.press('Tab');
      await pp.keyboard.press('Shift+Tab');
      // Poll keadaan akhir (activeElement + :focus-visible + opacity sheen)
      // alih-alih sleep tetap 250 ms yang rentan di bawah beban CPU saat CSS
      // transition sheen belum tuntas.
      await pp.waitForFunction(() => {
        const c = document.querySelector('.project-card');
        return c && document.activeElement === c && c.matches(':focus-visible');
      }, null, { timeout: 4000 });
      check(true, 'portfolio desktop: Tab then Shift+Tab returns keyboard focus-visible to project card');
      await pp.waitForFunction(() => {
        const c = document.querySelector('.project-card');
        return Number(getComputedStyle(c.querySelector('.project-thumb'), '::after').opacity) > 0.9;
      }, null, { timeout: 4000 });
      check(true, 'portfolio desktop: keyboard focus-visible lights project window sheen');

      // Revisit-summit button rewinds from Basecamp to the 2.023 mdpl peak.
      await pp.locator('#contact').scrollIntoViewIfNeeded();
      await pp.waitForTimeout(300);
      await pp.locator('.cs-revisit').click();
      await pp.waitForFunction(() => PortfolioLiving.getState().ascentProgress > 0.96 && PortfolioLiving.getState().ascentAlt >= 2022, null, { timeout: 8000 });
      const summit = await pp.evaluate(() => PortfolioLiving.getState());
      check(summit.ascentAlt >= 2022 && summit.ascentProgress > 0.96,
        'portfolio desktop: "Kunjungi puncak" rewinds Basecamp to the 2.023 mdpl summit');
      await pp.screenshot({ path: resolve(output, 'revisit-summit-1440.png') });
    }
    check(pErrors.length === 0, `portfolio ${width}px: no browser runtime errors`);
    await pctx.close();
  }

  console.log(`\n${checks} living refresh checks passed. Screenshots: ${output}`);
} finally {
  await browser.close();
  server.close();
}
