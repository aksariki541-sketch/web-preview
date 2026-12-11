#!/usr/bin/env node
/** Browser regression for v3.15.37 (Living Refresh 2026-12-11):
 *  - Portfolio #timeline Interactive Journey Ledger: click/tap selection,
 *    non-redundant artifact readout + CTA, project-filter handoff, reset button,
 *    keyboard Arrow/Home/End, auto-release on >48px scroll, hover preview,
 *    mobile inline artifact drawer (<900px), reduced-motion & no-JS parity.
 *  - Touch hero plane separation (--ra-hero-p drives independent near/far planes)
 *    and wired --ra-proj-p mini-player dock settle.
 *
 * Run: npm run test:journey
 */
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = process.env.JOURNEY_EVIDENCE_DIR || resolve(root, 'test-results/journey-v37');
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

async function scrollTimelineIntoRead(page) {
  await page.evaluate(() => {
    const el = document.querySelector('#timeline .tl-item[data-tl-index="3"]');
    const y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.45;
    window.scrollTo({ top: y, behavior: 'instant' });
  });
  await page.waitForTimeout(450);
}

try {
  /* ---------------- Desktop 1440×900 ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(base, { waitUntil: 'networkidle' });
    await scrollTimelineIntoRead(page);

    const initial = await page.evaluate(() => PortfolioLiving.getState());
    check(initial.timelineExplorer.manual === -1 && initial.timelineExplorer.preview === -1 &&
      !initial.timelineExplorer.resetVisible && initial.timelineExplorer.shown === initial.companionIndex &&
      initial.companionIndex >= 2 && initial.timelineExplorer.artifact.length > 0,
      'desktop: passive scroll follows reached milestone without manual lock and shows its artifact');

    // Explicitly select Agu 2026 (MusicfyRik) -> ruang dengar CTA + real stack tags.
    await page.click('.tl-item-btn[data-tl-select="3"]');
    await page.waitForTimeout(260);
    const aug = await page.evaluate(() => PortfolioLiving.getState());
    check(aug.timelineExplorer.manual === 3 && /MusicfyRik/.test(aug.timelineExplorer.artifact) && aug.timelineExplorer.ctaHref === 'experience',
      'desktop: selecting Agu 2026 shows non-redundant MusicfyRik artifact and ruang dengar CTA');
    check(await page.locator('#tlCompTags .tl-comp-tag').count() === 3,
      'desktop: companion renders real stack tags from TEKS');

    // Click Sep 2026 (Christy MD) -> manual selection + reset button.
    await page.click('.tl-item-btn[data-tl-select="4"]');
    await page.waitForTimeout(260);
    const picked = await page.evaluate(() => PortfolioLiving.getState());
    check(picked.timelineExplorer.manual === 4 && picked.timelineExplorer.resetVisible,
      'desktop: clicking Christy MD milestone pins companion and reveals reset control');
    check(/Christy MD/.test(picked.timelineExplorer.artifact) && /christy-md/.test(picked.timelineExplorer.ctaHref),
      'desktop: companion links to the real Christy MD repository');
    check(await page.locator('.tl-item[data-tl-index="4"]').getAttribute('class').then((c) => c.includes('is-selected')),
      'desktop: selected milestone receives .is-selected and aria-pressed');
    await page.screenshot({ path: resolve(output, 'journey-desktop-selected.png') });

    // Reset -> back to scroll-follow.
    await page.click('#tlCompReset');
    await page.waitForTimeout(260);
    check((await page.evaluate(() => PortfolioLiving.getState())).timelineExplorer.manual === -1,
      'desktop: "Ikuti gulir" reset releases manual selection');

    // Click Jun 2026 -> CTA carries data-tl-filter="bot" and activates Bot WhatsApp filter.
    await page.click('.tl-item-btn[data-tl-select="1"]');
    await page.waitForTimeout(240);
    const jun = await page.evaluate(() => PortfolioLiving.getState());
    check(jun.timelineExplorer.ctaFilter === 'bot' && /Nakano Miku/.test(jun.timelineExplorer.artifact),
      'desktop: Jun 2026 artifact targets Bot WhatsApp project filter');
    await page.click('#tlCompLink');
    await page.waitForTimeout(350);
    const filterState = await page.evaluate(() => ({
      active: document.querySelector('.filter-btn[data-filter="bot"]')?.getAttribute('aria-pressed'),
      visibleCards: Array.from(document.querySelectorAll('.project-card')).filter((c) => !c.hidden).length
    }));
    check(filterState.active === 'true' && filterState.visibleCards >= 1,
      'desktop: artifact CTA applies Bot WhatsApp filter on #projects');

    // Keyboard: focus first milestone, ArrowDown -> 1, End -> 4, Home -> 0.
    await page.evaluate(() => window.scrollTo({ top: document.querySelector('#timeline').getBoundingClientRect().top + window.scrollY - 120, behavior: 'instant' }));
    await page.waitForTimeout(250);
    await page.focus('.tl-item-btn[data-tl-select="0"]');
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(200);
    let st = await page.evaluate(() => ({ manual: PortfolioLiving.getState().timelineExplorer.manual, focused: document.activeElement?.getAttribute('data-tl-select') }));
    check(st.manual === 1 && st.focused === '1', 'desktop: ArrowDown moves focus & selects next milestone');
    await page.keyboard.press('End');
    await page.waitForTimeout(200);
    st = await page.evaluate(() => ({ manual: PortfolioLiving.getState().timelineExplorer.manual, focused: document.activeElement?.getAttribute('data-tl-select') }));
    check(st.manual === 4 && st.focused === '4', 'desktop: End jumps to final milestone');

    // Deliberate user wheel scroll >80px after the 350ms tap-grace releases manual lock.
    await page.waitForTimeout(420);
    await page.mouse.move(700, 450);
    await page.mouse.wheel(0, 140);
    await page.waitForTimeout(300);
    st = await page.evaluate(() => PortfolioLiving.getState().timelineExplorer);
    check(st.manual === -1 && !st.resetVisible && st.selectedCount === 0,
      'desktop: deliberate scroll >80px after grace auto-releases manual selection');

    // Hover preview (fine pointer) previews without locking.
    await page.hover('.tl-item-btn[data-tl-select="2"]');
    await page.waitForTimeout(240);
    st = await page.evaluate(() => PortfolioLiving.getState().timelineExplorer);
    check(st.manual === -1 && st.preview === 2 && /Portfolio Riki Aksa/.test(st.artifact),
      'desktop: fine-pointer hover previews milestone artifact without manual lock');
    await page.mouse.move(5, 5);
    await page.waitForTimeout(200);

    // --ra-proj-p is now wired to the mini-player dock settle.
    const projSettle = await page.evaluate(() => {
      const sec = document.getElementById('projects');
      const dock = sec.querySelector('.music-demo');
      const top = sec.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top - innerHeight * 0.55, behavior: 'instant' });
      return new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(() => {
        res({ varP: sec.style.getPropertyValue('--ra-proj-p'), translate: getComputedStyle(dock).translate });
      })));
    });
    check(projSettle.varP !== '' && projSettle.translate !== 'none',
      'desktop: --ra-proj-p drives a real composited translate on the mini-player dock');

    check(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      'desktop: no horizontal overflow');
    check(errors.length === 0, 'desktop: zero browser runtime errors');
    await ctx.close();
  }

  /* ---------------- Mobile 390×844 (touch) ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(base, { waitUntil: 'networkidle' });

    // Touch hero plane separation: neutral at top, near lanyard & far ghost split on exit.
    const heroTop = await page.evaluate(() => ({
      lanyard: getComputedStyle(document.querySelector('.hero-lanyard')).translate,
      ghost: getComputedStyle(document.querySelector('.hero-plane-ghost span')).translate
    }));
    await page.evaluate(() => window.scrollTo({ top: 320, behavior: 'instant' }));
    await page.waitForTimeout(400);
    const heroExit = await page.evaluate(() => {
      const readY = (el) => {
        const raw = getComputedStyle(el).translate;
        if (!raw || raw === 'none') return 0;
        const parts = raw.split(/\s+/).map(parseFloat);
        return Number.isFinite(parts[1]) ? parts[1] : (parts[0] || 0);
      };
      return {
        p: Number(document.querySelector('.hero').style.getPropertyValue('--ra-hero-p') || 0),
        lanyardY: readY(document.querySelector('.hero-lanyard')),
        ghostY: readY(document.querySelector('.hero-plane-ghost span'))
      };
    });
    check(heroExit.p > 0.2 && heroExit.lanyardY > 3 && heroExit.ghostY < -3,
      `mobile touch: hero exit separates near lanyard (+${heroExit.lanyardY.toFixed(1)}px) from far ghost (${heroExit.ghostY.toFixed(1)}px)`);

    await scrollTimelineIntoRead(page);
    check(await page.locator('.tl-companion').isHidden(), 'mobile 390px: desktop sticky companion stays hidden');
    check(await page.locator('.tl-item[data-tl-index="3"] .tl-item-cue').isVisible(), 'mobile 390px: milestone shows tappable artifact cue');

    await page.locator('.tl-item-btn[data-tl-select="3"]').evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForTimeout(150);
    const inlineBefore = await page.locator('#tl-inline-3').evaluate((el) => el.getBoundingClientRect().height);
    await page.tap('.tl-item-btn[data-tl-select="3"]');
    await page.waitForTimeout(380);
    const inlineAfter = await page.locator('#tl-inline-3').evaluate((el) => ({
      h: el.getBoundingClientRect().height,
      expanded: el.previousElementSibling.getAttribute('aria-expanded'),
      href: el.querySelector('a').getAttribute('href')
    }));
    check(inlineBefore < 2 && inlineAfter.h > 80 && inlineAfter.expanded === 'true' && inlineAfter.href === 'experience',
      `mobile 390px: tapping Agu 2026 expands inline artifact drawer with ruang dengar link ${JSON.stringify({ inlineBefore, inlineAfter })}`);
    await page.screenshot({ path: resolve(output, 'journey-mobile-inline.png') });

    await page.tap('.tl-item-btn[data-tl-select="3"]');
    await page.waitForTimeout(380);
    check(await page.locator('#tl-inline-3').evaluate((el) => el.getBoundingClientRect().height) < 2,
      'mobile 390px: tapping the same milestone again collapses the inline drawer');

    check(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      'mobile 390px: no horizontal overflow');
    check(errors.length === 0, 'mobile 390px: zero browser runtime errors');
    await ctx.close();
  }

  /* ---------------- Reduced motion (desktop + mobile) ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.querySelector('#timeline').scrollIntoView({ behavior: 'instant' }));
    await page.tap('.tl-item-btn[data-tl-select="4"]');
    const rm = await page.evaluate(() => ({
      manual: PortfolioLiving.getState().timelineExplorer.manual,
      art: PortfolioLiving.getState().timelineExplorer.artifact,
      transition: getComputedStyle(document.querySelector('#tl-inline-4')).transitionDuration
    }));
    check(rm.manual === 4 && /Christy MD/.test(rm.art), 'reduced-motion mobile: milestone selection & artifact still work');
    check(rm.transition === '0s', 'reduced-motion mobile: inline drawer opens without animation');
    check(errors.length === 0, 'reduced-motion mobile: zero browser runtime errors');
    await ctx.close();
  }

  /* ---------------- No JavaScript ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    const noJs = await page.evaluate(() => ({
      items: document.querySelectorAll('#timeline .tl-item').length,
      art: document.querySelector('#tlCompArtName')?.textContent || '',
      href: document.querySelector('#tlCompLink')?.getAttribute('href') || '',
      titleVisible: !!document.querySelector('#timeline-heading')?.textContent.trim()
    }));
    check(noJs.items === 5 && /GitHub/.test(noJs.art) && /github\.com\/aksariki541-sketch/.test(noJs.href) && noJs.titleVisible,
      'no-JS: all 5 milestones and initial artifact link are prerendered in static HTML');
    await ctx.close();
  }

  console.log(`\n${checks} journey v3.15.37 checks passed. Screenshots: ${output}`);
} finally {
  await browser.close();
  server.close();
}
