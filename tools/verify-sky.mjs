#!/usr/bin/env node
/** Browser regression for the #ascent living sky canvas + synced /experience/ room layer. */
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = process.env.SKY_EVIDENCE_DIR || resolve(root, 'test-results/sky');
mkdirSync(output, { recursive: true });
const executablePath = process.env.CHROME_PATH || [
  '/usr/local/bin/chromium', '/usr/bin/chromium', '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find(existsSync);
if (!executablePath) throw new Error('Set CHROME_PATH to an installed Chrome/Chromium executable.');
const types = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg'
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

function parseColor(str) {
  const m = String(str).match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const parts = m[1].split(',').map(s => Number(s.trim()));
  return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
}
function luminance({ r, g, b }) {
  const lin = [r, g, b].map(v => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}
function composite(fg, bg) {
  const a = fg.a ?? 1;
  return { r: fg.r * a + bg.r * (1 - a), g: fg.g * a + bg.g * (1 - a), b: fg.b * a + bg.b * (1 - a) };
}
function contrast(fg, bg) {
  const l1 = luminance(fg), l2 = luminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
async function headerProbe(page) {
  return page.evaluate(() => {
    const header = document.querySelector('.site-header');
    const navLink = header.querySelector('.nav a:not(.active)') || header.querySelector('.nav a');
    const brand = header.querySelector('.brand');
    const cs = getComputedStyle(header);
    return {
      attr: document.documentElement.getAttribute('data-sc-night-chrome'),
      state: window.PortfolioLiving ? PortfolioLiving.getState().headerNight : null,
      bg: cs.backgroundColor,
      navColor: getComputedStyle(navLink).color,
      brandColor: getComputedStyle(brand).color
    };
  });
}

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !document.getElementById('site-splash'), { timeout: 10000 });
  await page.waitForFunction(() => window.PortfolioLiving && PortfolioLiving.getState().skyFx.mounted);
  const topHeader = await headerProbe(page);
  const topBg = parseColor(topHeader.bg);
  check(topHeader.attr === null && topHeader.state === false && luminance(topBg) > 0.85,
    'night header: stays in default light tone at hero (top of page)');

  const idle = await page.evaluate(() => PortfolioLiving.getState().skyFx);
  check(idle.stars > 50 && idle.motes > 10, 'ascent sky: starfield & wind motes seeded');
  check(!idle.running && !idle.visible, 'ascent sky: loop stays asleep while #ascent is offscreen');

  // Scroll into the night phase of the climb (~0.30 of pinned travel).
  await page.evaluate(() => {
    const act = document.getElementById('ascent');
    const top = act.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: top + (act.offsetHeight - innerHeight) * 0.30, behavior: 'instant' });
  });
  await page.waitForFunction(() => PortfolioLiving.getState().skyFx.running === true);
  await page.waitForTimeout(500);
  const nightPixels = await page.evaluate(() => {
    const c = document.querySelector('.ascent__sky-fx');
    const ctx = c.getContext('2d');
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let lit = 0;
    for (let i = 3; i < data.length; i += 16) if (data[i] > 30) lit++;
    return lit;
  });
  check(nightPixels > 50, 'ascent sky: stars & motes visibly paint during night phase');
  await page.waitForFunction(() => document.documentElement.getAttribute('data-sc-night-chrome') === '1');
  await page.waitForTimeout(600);
  const nightHeader = await headerProbe(page);
  const nightBg = composite(parseColor(nightHeader.bg), { r: 11, g: 15, b: 22 });
  check(nightHeader.attr === '1' && nightHeader.state === true && luminance(nightBg) < 0.05,
    'night header: melts into dark glass over #ascent night sky');
  check(contrast(parseColor(nightHeader.navColor), nightBg) >= 4.5 &&
        contrast(parseColor(nightHeader.brandColor), nightBg) >= 4.5,
    'night header: nav & brand contrast >= 4.5:1 over night glass');
  await page.screenshot({ path: resolve(output, 'ascent-1440-night.png') });

  // Reach the summit -> golden shimmer sparks fire once.
  await page.evaluate(() => {
    const act = document.getElementById('ascent');
    const top = act.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: top + (act.offsetHeight - innerHeight), behavior: 'instant' });
  });
  await page.waitForFunction(() => PortfolioLiving.getState().skyFx.sparks > 0, null, { timeout: 4000 });
  check(true, 'ascent sky: summit arrival releases warm dawn shimmer');
  await page.waitForTimeout(250);
  await page.screenshot({ path: resolve(output, 'ascent-1440-summit.png') });
  check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'ascent sky: no horizontal overflow');

  // Scroll back to a light chapter (#timeline) -> header returns to light tone.
  await page.evaluate(() => {
    const tl = document.getElementById('timeline');
    window.scrollTo({ top: tl.getBoundingClientRect().top + scrollY - 120, behavior: 'instant' });
  });
  // Tunggu transisi 480ms benar-benar selesai (bukan sleep 550ms yang rapuh
  // ketika rAF tertunda di mesin 1-core), lalu ukur luminansi header nyata.
  await page.waitForFunction(() => {
    if (document.documentElement.hasAttribute('data-sc-night-chrome')) return false;
    const parts = (getComputedStyle(document.querySelector('.site-header')).backgroundColor.match(/[\d.]+/g) || []).map(Number);
    if (parts.length < 3) return false;
    const lin = parts.slice(0, 3).map(v => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2] > 0.85;
  }, null, { timeout: 4000 });
  const backHeader = await headerProbe(page);
  check(backHeader.state === false && luminance(parseColor(backHeader.bg)) > 0.85,
    'night header: returns to light tone when leaving #ascent for light chapters');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForFunction(() => PortfolioLiving.getState().skyFx.running === false);
  check(true, 'ascent sky: live reduced-motion stops the sky loop');
  check(errors.length === 0, 'ascent sky: no browser runtime errors');
  await context.close();

  // Phone viewport: hamburger & open menu stay readable over #ascent.
  const mobCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'no-preference' });
  const mob = await mobCtx.newPage();
  await mob.goto(base, { waitUntil: 'domcontentloaded' });
  await mob.waitForFunction(() => !document.getElementById('site-splash'), { timeout: 10000 });
  await mob.evaluate(() => {
    const act = document.getElementById('ascent');
    const top = act.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: top + (act.offsetHeight - innerHeight) * 0.4, behavior: 'instant' });
  });
  await mob.waitForFunction(() => document.documentElement.getAttribute('data-sc-night-chrome') === '1');
  await mob.waitForTimeout(550);
  await mob.locator('.menu-toggle').click();
  await mob.waitForFunction(() => document.getElementById('nav').classList.contains('open'));
  const mobMenu = await mob.evaluate(() => {
    const btn = document.querySelector('.menu-toggle');
    const nav = document.getElementById('nav');
    const link = nav.querySelector('a:not(.active)') || nav.querySelector('a');
    return {
      btnColor: getComputedStyle(btn).color,
      btnBg: getComputedStyle(btn).backgroundColor,
      navBg: getComputedStyle(nav).backgroundColor,
      linkColor: getComputedStyle(link).color
    };
  });
  check(contrast(parseColor(mobMenu.btnColor), parseColor(mobMenu.btnBg)) >= 4.5 &&
        contrast(parseColor(mobMenu.linkColor), parseColor(mobMenu.navBg)) >= 4.5,
    'night header (390px): hamburger & open menu links clear 4.5:1 contrast');
  await mob.screenshot({ path: resolve(output, 'ascent-390-menu-night.png') });
  await mob.locator('.menu-toggle').click();
  // On phones the stacked layout lets Basecamp reach the sticky header.
  await mob.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await mob.waitForFunction(() => !document.documentElement.hasAttribute('data-sc-night-chrome'));
  check((await headerProbe(mob)).state === false,
    'night header (390px): returns to light at Basecamp (#contact)');
  await mobCtx.close();

  // Dark theme: native dark tokens remain in charge (no double override).
  const darkCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark' });
  const darkPage = await darkCtx.newPage();
  await darkPage.goto(base, { waitUntil: 'domcontentloaded' });
  await darkPage.waitForFunction(() => !document.getElementById('site-splash'), { timeout: 10000 });
  await darkPage.evaluate(() => {
    const act = document.getElementById('ascent');
    const top = act.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: top + 400, behavior: 'instant' });
  });
  await darkPage.waitForTimeout(300);
  const darkHeader = await headerProbe(darkPage);
  const darkBg = parseColor(darkHeader.bg);
  check(darkHeader.attr === null && darkHeader.state === false &&
        luminance(darkBg) < 0.05 && contrast(parseColor(darkHeader.navColor), darkBg) >= 4.5,
    'night header: dark theme keeps native dark tokens with >= 4.5:1 contrast');
  await darkCtx.close();

  // Synced /experience/ on portfolio domain.
  const expCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const exp = await expCtx.newPage();
  const expErrors = [];
  exp.on('pageerror', e => expErrors.push(e.message));
  await exp.goto(`${base}/experience/`, { waitUntil: 'networkidle' });
  await exp.waitForFunction(() => window.ExperienceRoom && ExperienceRoom.getState().motes > 10);
  check(await exp.locator('#roomSoundBtn').getAttribute('aria-pressed') === 'false', 'portfolio /experience/: room sound button present and muted by default');
  await exp.locator('#roomSoundBtn').click();
  await exp.waitForFunction(() => ExperienceRoom.getState().audioPlaying === true);
  check(await exp.evaluate(() => ExperienceRoom.getState().reactive), 'portfolio /experience/: local audio + Web Audio spectrum active');
  await exp.screenshot({ path: resolve(output, 'portfolio-experience-room.png') });
  await exp.locator('#transportToggle').click();
  await exp.waitForFunction(() => ExperienceRoom.getState().audioPlaying === false);
  // v3.15.36: slow-network play()->scroll pause() keeps Suara armed; same-frame
  // micro-scroll re-arms the Act 4 dwell liner note.
  const raceCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const raceMp3 = readFileSync(resolve(root, 'experience/assets/room-demo.mp3'));
  await raceCtx.route('**/assets/room-demo.mp3*', async route => {
    await new Promise(r => setTimeout(r, 1500));
    await route.fulfill({ status: 200, contentType: 'audio/mpeg', body: raceMp3 });
  });
  const race = await raceCtx.newPage();
  const raceErrors = [];
  race.on('pageerror', e => raceErrors.push(e.message));
  await race.goto(`${base}/experience/`, { waitUntil: 'domcontentloaded' });
  await race.waitForSelector('html.sc-ready');
  const seekPeak = (frac) => race.evaluate(f => {
    const act = document.querySelector('.act--peak');
    const top = act.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: top + (act.offsetHeight - innerHeight) * f, behavior: 'instant' });
    ScrollCraft.instances[0].read();
  }, frac);
  await seekPeak(0.50);
  await race.locator('#roomSoundBtn').click();
  await race.mouse.move(195, 420);
  await race.mouse.wheel(0, -30);
  await race.waitForFunction(() => !ExperienceTransport.getState().playing);
  await seekPeak(0.48);
  await race.waitForTimeout(1900);
  await race.waitForFunction(() => ExperienceTransport.getState().peakDwelling === true, null, { timeout: 4000 });
  const armedState = await race.evaluate(() => ({
    armed: ExperienceRoom.getState().soundArmed,
    pressed: document.getElementById('roomSoundBtn').getAttribute('aria-pressed'),
    note: document.getElementById('peakDwellNote').textContent
  }));
  check(armedState.armed && armedState.pressed === 'true' && /tekan ▶ untuk memutar lagi/.test(armedState.note),
    'portfolio /experience/ slow-network play→scroll pause keeps Suara armed & dwell says tekan ▶');
  const f0 = await race.evaluate(() => ExperienceTransport.getState().peakFrame);
  await seekPeak(0.485);
  await race.waitForFunction(() => ExperienceTransport.getState().peakDwelling === false);
  await race.waitForFunction(() => ExperienceTransport.getState().peakDwelling === true, null, { timeout: 4000 });
  check((await race.evaluate(() => ExperienceTransport.getState().peakFrame)) === f0,
    'portfolio /experience/ micro-scroll within same frame bucket re-shows dwell note');
  check(raceErrors.length === 0, 'portfolio /experience/: slow-network race has zero page errors');
  await raceCtx.close();

  check(expErrors.length === 0, 'portfolio /experience/: no browser runtime errors');
  await expCtx.close();

  console.log(`\n${checks} living sky & room checks passed. Screenshots: ${output}`);
} finally {
  await browser.close();
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
}
