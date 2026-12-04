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
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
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
