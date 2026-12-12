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

    // Bar elevasi <=1100px menempel rata di tepi bawah, tidak menabrak tombol
    // back-to-top, dan menepi penuh saat kartu Basecamp #contact tampil.
    await page.evaluate(() => {
      const el = document.querySelector('#christy');
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + 140, behavior: 'instant' });
    });
    await page.waitForFunction(() => {
      const alt = document.getElementById('altimeter');
      return alt.classList.contains('is-live') && Number(getComputedStyle(alt).opacity) > 0.99;
    }, null, { timeout: 4000 });
    const dock = await page.evaluate(() => {
      const alt = document.getElementById('altimeter');
      const ar = alt.getBoundingClientRect();
      const bt = document.getElementById('back-top');
      const br = bt.getBoundingClientRect();
      const btShown = bt.classList.contains('visible') && Number(getComputedStyle(bt).opacity) > 0.9;
      const rail = document.getElementById('alt-rail').getBoundingClientRect();
      return {
        ar: { left: ar.left, right: ar.right, top: ar.top, bottom: ar.bottom, h: ar.height },
        opacity: Number(getComputedStyle(alt).opacity),
        brBottom: br.bottom, btShown, railW: rail.width, railH: rail.height, vh: innerHeight, vw: innerWidth
      };
    });
    check(dock.opacity > 0.99, `${width}px: altimeter live while reading #christy`);
    if (width <= 1100) {
      check(Math.abs(dock.ar.left) <= 1 && Math.abs(dock.ar.right - dock.vw) <= 1 && Math.abs(dock.ar.bottom - dock.vh) <= 1 && dock.ar.h <= 44,
        `${width}px: altimeter docks as slim bottom bar instead of covering card copy`);
      check(!dock.btShown || dock.brBottom <= dock.ar.top + 1, `${width}px: back-to-top clears docked altimeter`);
      check(dock.railW >= 52 && dock.railH >= 26, `${width}px: docked elevation rail has a generous touch target`);
    } else {
      check(dock.ar.left >= 16 && dock.ar.bottom <= dock.vh - 14, `${width}px: wide desktop keeps floating altimeter pill`);
    }
    await page.evaluate(() => {
      const el = document.querySelector('#contact .contact-summit');
      const r = el.getBoundingClientRect();
      window.scrollTo({ top: r.top + scrollY - (innerHeight - r.height) / 2, behavior: 'instant' });
    });
    await page.waitForFunction(() => {
      const alt = document.getElementById('altimeter');
      return document.body.classList.contains('is-at-basecamp') &&
        Number(getComputedStyle(alt).opacity) === 0 &&
        alt.getBoundingClientRect().top >= innerHeight + 8;
    }, null, { timeout: 4000 });
    const basecampDock = await page.evaluate(() => {
      const alt = document.getElementById('altimeter');
      const ar = alt.getBoundingClientRect();
      return {
        atBasecamp: document.body.classList.contains('is-at-basecamp'),
        top: ar.top, opacity: Number(getComputedStyle(alt).opacity), vh: innerHeight
      };
    });
    check(basecampDock.atBasecamp && basecampDock.opacity === 0 && basecampDock.top >= basecampDock.vh - 1,
      `${width}px: altimeter tucks away at Basecamp so it never covers 2.023 MDPL summit card`);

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
  const demoMp3 = readFileSync(resolve(root, 'assets/audio/musicfyrik-demo.mp3'));
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const livingContext = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion });
    const streamRequests = [];
    livingContext.on('request', req => { if (req.url().includes('/api/demo')) streamRequests.push(req.url()); });
    // Simulasikan /api/demo produksi (v3.15.34 bundel, Range + CORS CORS-clean
    // sehingga createMediaElementSource benar-benar membaca sampel frekuensi).
    await livingContext.route('https://rikimusicfy.vercel.app/api/demo*', route => {
      const range = route.request().headers()['range'];
      const m = range && /^bytes=(\d+)-(\d*)$/.exec(range);
      const start = m ? Number(m[1]) : 0;
      const end = m && m[2] ? Math.min(Number(m[2]), demoMp3.length - 1) : demoMp3.length - 1;
      const headers = {
        'content-type': 'audio/mpeg',
        'access-control-allow-origin': '*',
        'accept-ranges': 'bytes',
        'x-demo-source': 'bundled'
      };
      if (m) {
        return route.fulfill({
          status: 206,
          headers: { ...headers, 'content-range': `bytes ${start}-${end}/${demoMp3.length}` },
          body: demoMp3.subarray(start, end + 1)
        });
      }
      return route.fulfill({ status: 200, headers, body: demoMp3 });
    });
    const living = await open(livingContext);
    const label = reducedMotion === 'reduce' ? 'reduced-motion living' : 'living';
    const livingErrors = [];
    living.on('pageerror', error => livingErrors.push(error.message));
    const realHeights = await living.evaluate(() => TEKS.hiking.peaks.map(peak => parseInt(String(peak.height).replace(/\D/g, ''), 10)).join());
    const top = await living.evaluate(() => PortfolioLiving.getState());
    check(top.grounds === 8, `${label}: eight section grounds registered`);
    const tlHeading = await living.evaluate(async () => {
      const sec = document.querySelector('#timeline');
      window.scrollTo({ top: sec.getBoundingClientRect().top + scrollY - innerHeight * 0.62, behavior: 'instant' });
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      await new Promise(r => setTimeout(r, 120));
      const el = document.querySelector('#timeline-heading');
      return {
        kinetic: el.getAttribute('data-sc-kinetic'),
        reveal: el.getAttribute('data-sc-reveal'),
        clip: getComputedStyle(el).clipPath,
        masks: Array.from(el.querySelectorAll('.sc-split')).map(w => getComputedStyle(w).overflow),
        text: el.textContent.replace(/\s+/g, ' ').trim()
      };
    });
    check(tlHeading.kinetic === 'words' && !tlHeading.reveal && tlHeading.text === 'PERJALANAN BELAJAR' && tlHeading.clip === 'none' &&
      (reducedMotion === 'reduce' || (tlHeading.masks.length === 2 && tlHeading.masks.every(o => o === 'hidden'))),
      `${label}: wrapped #timeline heading reveals per word mask, never cross-line clip slices`);
    if (reducedMotion !== 'reduce') {
      const tlLate = await living.evaluate(async () => {
        const sec = document.querySelector('#timeline');
        window.scrollTo({ top: sec.getBoundingClientRect().top + scrollY - innerHeight * 0.15, behavior: 'instant' });
        await new Promise(r => setTimeout(r, 260));
        return {
          p: Number(sec.style.getPropertyValue('--sc-p') || 0),
          words: Array.from(document.querySelectorAll('#timeline-heading .sc-split__i')).map(w => ({
            op: Number(getComputedStyle(w).opacity),
            ty: new DOMMatrixReadOnly(getComputedStyle(w).transform === 'none' ? 'matrix(1,0,0,1,0,0)' : getComputedStyle(w).transform).m42
          }))
        };
      });
      check(tlLate.p > 0.35 && tlLate.words.length === 2 && tlLate.words.every(w => w.op === 1 && Math.abs(w.ty) < 0.05),
        `${label}: #timeline heading holds fully visible late in the chapter (enter+hold cue)`);
    }
    await living.evaluate(() => window.scrollTo({ top: document.querySelector('#projects').getBoundingClientRect().top + scrollY - 40, behavior: 'instant' }));
    await living.waitForTimeout(700);
    const middle = await living.evaluate(() => PortfolioLiving.getState());
    check(middle.ground && middle.ground !== top.ground, `${label}: page ground follows the section being read`);
    check(await living.evaluate(() => getComputedStyle(document.body).backgroundColor === PortfolioLiving.getState().ground), `${label}: body paints the live ground`);

    // Mini-player: stream /api/demo MusicfyRik produksi dicoba lebih dulu tanpa
    // autoplay; durasi nyata, label host sumber jujur, tautan app aktif.
    await living.waitForFunction(() => {
      const m = PortfolioLiving.getState().musicDemo;
      return m.source === 'stream' && m.duration > 0;
    }, null, { timeout: 8000 });
    check(streamRequests.length > 0 && streamRequests.every(u => u.startsWith('https://rikimusicfy.vercel.app/api/demo')),
      `${label}: demo player requests live MusicfyRik /api/demo stream first`);
    const md = await living.evaluate(() => ({
      ...PortfolioLiving.getState().musicDemo,
      time: document.querySelector('.music-demo .md-time').textContent,
      paused: document.querySelector('.music-demo audio').paused,
      playing: document.querySelector('.music-demo').getAttribute('data-playing')
    }));
    check(md.duration > 1 && !md.time.startsWith('0:00 / 0:00'), `${label}: demo player resolves real duration from stream`);
    check(md.paused && md.playing === 'false' && /Streaming dari rikimusicfy\.vercel\.app/.test(md.label), `${label}: demo player labels live stream honestly without autoplay`);
    check(middle.livePills === 5, `${label}: all five verified-live project cards show the Live badge`);
    check(md.appHref === 'https://rikimusicfy.vercel.app' && md.musicCardHref === 'https://rikimusicfy.vercel.app',
      `${label}: MusicfyRik card and app link point to the live rikimusicfy.vercel.app host`);
    check(!(await living.evaluate(() => PortfolioLiving.getState().visitorTrace.visible)),
      `${label}: visitor trace stays hidden before any deliberate interaction`);
    check(md.roomHref === 'experience', `${label}: music demo links to the portfolio experience`);

    // Putar stream contoh setelah interaksi nyata: Web Audio menggerakkan
    // equalizer hanya saat dimainkan, lalu melepas loop saat pause. Pada mode
    // reduced-motion, audio tetap bisa dipakai tanpa animasi spektrum.
    await living.locator('.music-demo .md-btn').click();
    await living.waitForFunction(() => PortfolioLiving.getState().musicDemo.playing === 'true', null, { timeout: 10000 });
    await living.waitForTimeout(350);
    const spectrum = await living.evaluate(() => ({
      state: PortfolioLiving.getState().musicDemo,
      cardSounding: PortfolioLiving.getState().soundingProject,
      projectEnergy: Number(document.querySelector('.project-card.is-sounding')?.style.getPropertyValue('--ra-md-level') || 0),
      projectBass: Number(document.querySelector('.project-card.is-sounding')?.style.getPropertyValue('--ra-bass-level') || 0),
      projectTreble: Number(document.querySelector('.project-card.is-sounding')?.style.getPropertyValue('--ra-treble-level') || 0),
      projectThumbShadow: document.querySelector('.project-card.is-sounding .project-thumb') ? getComputedStyle(document.querySelector('.project-card.is-sounding .project-thumb')).boxShadow : '',
      cardEqShadow: document.querySelector('.project-card.is-sounding .ra-card-eq') ? getComputedStyle(document.querySelector('.project-card.is-sounding .ra-card-eq')).boxShadow : '',
      cardBars: Array.from(document.querySelectorAll('.project-card.is-sounding .ra-card-eq i')).map(bar => bar.style.transform),
      bars: Array.from(document.querySelectorAll('.music-demo .md-eq i')).map(bar => ({
        transform: bar.style.transform,
        animation: getComputedStyle(bar).animationName
      }))
    }));
    if (reducedMotion === 'reduce') {
      check(!spectrum.state.spectrumActive && spectrum.bars.every(bar => bar.animation === 'none'), `${label}: demo player stays visually still`);
      check(!spectrum.cardSounding && spectrum.cardBars.length === 0, `${label}: MusicfyRik project card stays still in reduced motion`);
    } else {
      check(spectrum.state.spectrumActive && spectrum.bars.every(bar => bar.transform.startsWith('scaleY(')), `${label}: demo player spectrum follows real audio`);
      check(new Set(spectrum.bars.map(bar => bar.transform)).size > 1, `${label}: demo spectrum has varied frequency heights`);
      check(spectrum.cardSounding && spectrum.cardBars.length === 6 && new Set(spectrum.cardBars).size > 1,
        `${label}: MusicfyRik project card echoes real audio spectrum while playing`);
      check(spectrum.projectEnergy > 0 && spectrum.projectThumbShadow !== 'none' && spectrum.cardEqShadow !== 'none',
        `${label}: --ra-md-level visibly drives inherited thumbnail and equalizer glow`);
      check(spectrum.projectBass > 0 && Number.isFinite(spectrum.projectTreble),
        `${label}: split bass and treble channels drive thumbnail halo and EQ rim`);
      await living.screenshot({ path: resolve(output, 'portfolio-music-demo.png') });
    }
    await living.locator('.music-demo .md-btn').click();
    await living.waitForFunction(() => PortfolioLiving.getState().musicDemo.playing === 'false');
    check(!(await living.evaluate(() => PortfolioLiving.getState().musicDemo.spectrumActive)), `${label}: demo spectrum stops when paused`);
    check(!(await living.evaluate(() => PortfolioLiving.getState().soundingProject)), `${label}: MusicfyRik project card echo stops when paused`);
    check(await living.evaluate(() => {
      const card = document.querySelector('a.project-card[href*="rikimusicfy.vercel.app"]');
      return ['--ra-md-level', '--ra-bass-level', '--ra-treble-level'].every(name => card?.style.getPropertyValue(name) === '0');
    }), `${label}: inherited mid, bass, and treble energy reset to zero when paused`);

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

    // Regresi #hiking: angka mdpl & bar elevasi harus sudah mencapai nilai asli
    // saat kartu berada di zona baca (bukan baru penuh setelah keluar layar).
    await living.evaluate(() => {
      const el = document.querySelector('#hiking');
      // Top kartu di 40% layar: baris Pokura sudah melewati garis baca 62%
      // dan seluruh daftar puncak terbaca di dalam viewport.
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.4, behavior: 'instant' });
    });
    await living.waitForTimeout(220);
    const hikingRead = await living.evaluate(() => ({
      peaks: PortfolioLiving.getState().peaks,
      widths: Array.from(document.querySelectorAll('.peak-bar span')).map((bar, i) => {
        const m = new DOMMatrixReadOnly(getComputedStyle(bar).transform);
        const ratio = bar.getBoundingClientRect().width / Math.max(bar.parentElement.getBoundingClientRect().width, 1);
        return {
          scaleX: m.a,
          ratio,
          expected: parseFloat(TEKS.hiking.peaks[i].width) / 100
        };
      })
    }));
    check(hikingRead.peaks.join() === realHeights, `${label}: centered #hiking reads exact real mdpl values while visible`);
    check(hikingRead.widths.every(w => Math.abs(w.scaleX - 1) < 0.015 && Math.abs(w.ratio - w.expected) < 0.015),
      `${label}: centered #hiking bars are fully drawn at their true proportional widths while visible`);

    // Regresi jendela proyek: tiap kartu punya paralaks sendiri berdasarkan
    // posisi kartu di viewport (bukan satu --ra-proj-p serentak), bergerak saat
    // digulir, dan kembali netral pada reduced-motion.
    const thumbSample = () => living.evaluate(() => Array.from(document.querySelectorAll('#projects .project-card:not([hidden])'))
      .map((card, idx) => ({ card, idx, r: card.getBoundingClientRect() }))
      .filter(({ r }) => r.height > 0 && r.bottom > innerHeight * 0.18 && r.top < innerHeight * 0.85)
      .map(({ card, idx, r }) => {
        const img = card.querySelector('.project-thumb img');
        const tr = card.querySelector('.project-thumb').getBoundingClientRect();
        const ir = img.getBoundingClientRect();
        const center = (r.top + r.height * 0.5) / innerHeight;
        const rawExpected = Math.max(-1, Math.min(1, (0.5 - center) * 2));
        return {
          idx,
          center,
          expected: rawExpected,
          p: Number(card.style.getPropertyValue('--ra-thumb-p') || 0),
          // Offset pusat gambar di dalam bingkainya (piksel nyata hasil gabungan
          // scale + translate individual, bukan hanya properti `transform`).
          offsetY: (ir.top + ir.height / 2) - (tr.top + tr.height / 2),
          overscan: Math.max(0, (ir.height - tr.height) / 2),
          scaleY: ir.height / Math.max(tr.height, 1)
        };
      }));
    await living.evaluate(() => {
      const el = document.querySelector('#projects');
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.05, behavior: 'instant' });
    });
    await living.waitForTimeout(220);
    if (reducedMotion === 'reduce') {
      const stillThumbs = await thumbSample();
      check(stillThumbs.every(t => t.p === 0 && Math.abs(t.scaleY - 1) < 0.01 && Math.abs(t.offsetY) < 0.75),
        `${label}: reduced-motion keeps per-card thumbnail parallax neutral`);
    } else {
      // Cari posisi gulir di mana minimal dua baris kartu terlihat bersamaan
      // dengan pusat vertikal yang berbeda (agar keterpisahan kedalaman terbukti).
      let beforeThumbs = await thumbSample();
      for (let step = 0; step < 5; step++) {
        const cs = beforeThumbs.map(t => t.center);
        if (cs.length >= 2 && Math.max(...cs) - Math.min(...cs) > 0.18) break;
        await living.evaluate(() => window.scrollBy({ top: 140, behavior: 'instant' }));
        await living.waitForTimeout(180);
        beforeThumbs = await thumbSample();
      }
      const ps = beforeThumbs.map(t => t.p);
      check(beforeThumbs.length >= 2 && Math.abs(Math.max(...ps) - Math.min(...ps)) > 0.15,
        `${label}: visible project thumbnails have independent per-card parallax`);
      check(beforeThumbs.every(t => Math.abs(t.p - t.expected) < 0.03),
        `${label}: each thumbnail parallax follows its own viewport center, not one lockstep act progress`);
      check(beforeThumbs.every(t => t.scaleY >= 1.10 && Math.abs(t.offsetY) <= t.overscan + 0.5),
        `${label}: project thumbnails keep overscan so frame edges never show`);
      await living.evaluate(() => window.scrollBy({ top: 160, behavior: 'instant' }));
      await living.waitForTimeout(200);
      const afterThumbs = await thumbSample();
      check(afterThumbs.some(t => {
        const prev = beforeThumbs.find(b => b.idx === t.idx);
        return prev && Math.abs(t.offsetY - prev.offsetY) > 1;
      }), `${label}: project thumbnail parallax shifts rendered pixels inside the frame on scroll`);

      // Regresi umpan balik transform: saat kartu masih setengah masuk
      // (0 < --ra-card-in < 1), --ra-thumb-p harus monoton naik dan persis
      // mengikuti pusat slot layout, bukan rect yang bergeser oleh translate/rotate.
      let prevP = -Infinity;
      let sawMidEntrance = false;
      let entranceExact = true;
      let entranceMonotonic = true;
      const projTop = await living.evaluate(() => {
        let y = 0, n = document.querySelector('#projects');
        while (n) { y += n.offsetTop || 0; n = n.offsetParent; }
        return y;
      });
      for (let y = projTop - 780; y <= projTop + 120; y += 40) {
        const sample = await living.evaluate(async (top) => {
          window.scrollTo({ top, behavior: 'instant' });
          await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          const card = document.querySelector('#projects .project-card:not([hidden])');
          let ly = 0, n = card;
          while (n) { ly += n.offsetTop || 0; n = n.offsetParent; }
          const lh = card.offsetHeight;
          const rTop = ly - scrollY;
          const center = (rTop + lh * 0.5) / innerHeight;
          const expected = Math.max(-1, Math.min(1, (0.5 - center) * 2));
          const p = Number(card.style.getPropertyValue('--ra-thumb-p') || 0);
          const tin = Number(card.style.getPropertyValue('--ra-card-in') || 1);
          return { p, expected, tin, rTop, vh: innerHeight };
        }, y);
        if (sample.rTop > sample.vh + 140) continue;
        if (Math.abs(sample.p - sample.expected) > 0.005) entranceExact = false;
        if (sample.p + 0.002 < prevP) entranceMonotonic = false;
        prevP = sample.p;
        if (sample.tin > 0.02 && sample.tin < 0.98) sawMidEntrance = true;
      }
      check(sawMidEntrance, `${label}: entrance regression samples mid-flight card (0 < --ra-card-in < 1)`);
      check(entranceExact, `${label}: mid-entrance thumbnail parallax matches untransformed layout center without feedback`);
      check(entranceMonotonic, `${label}: mid-entrance thumbnail parallax advances monotonically without oscillation`);
    }

    // Regresi overscan foto About: di seluruh perjalanan gulir #about, foto
    // tidak pernah meninggalkan celah warna latar di tepi bingkai .profile-frame.
    let aboutCovers = true;
    for (const ratio of [0.82, 0.5, 0.22]) {
      await living.evaluate(r => {
        const el = document.querySelector('#about');
        window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * r, behavior: 'instant' });
      }, ratio);
      await living.waitForTimeout(180);
      const covers = await living.evaluate(() => {
        const frame = document.querySelector('.profile-frame');
        const f = frame.getBoundingClientRect();
        const cs = getComputedStyle(frame);
        const bw = parseFloat(cs.borderLeftWidth) || 0;
        const bh = parseFloat(cs.borderTopWidth) || 0;
        const p = document.querySelector('.profile-photo').getBoundingClientRect();
        return p.top <= f.top + bh + 0.6 && p.bottom >= f.bottom - bh - 0.6 &&
          p.left <= f.left + bw + 0.6 && p.right >= f.right - bw - 0.6;
      });
      if (!covers) aboutCovers = false;
    }
    check(aboutCovers, `${label}: about photo overscan covers its frame across the whole scroll range`);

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


    // Jejak kunjungan dibawa ke Basecamp & CTA WhatsApp (approved-collection §5).
    const traceDemo = await living.evaluate(() => PortfolioLiving.getState().visitorTrace);
    check(traceDemo.visible && traceDemo.userPlayedDemo && traceDemo.items.some(t => /Bulu Lolo · 720 mdpl/.test(t)) && traceDemo.items.some(t => /MusicfyRik/.test(t)),
      `${label}: visitor trace records the selected peak and real demo play`);
    check(/MusicfyRik/.test(new URL(traceDemo.ctaHref).searchParams.get('text') || ''),
      `${label}: WhatsApp CTA carries the played MusicfyRik context instead of resetting`);

    await living.locator('.filter-btn[data-filter="bot"]').click();
    await living.waitForFunction(() => PortfolioLiving.getState().visitorTrace.activeFilter === 'bot');
    const traceBot = await living.evaluate(() => PortfolioLiving.getState().visitorTrace);
    check(traceBot.items.some(t => /Filter karya: Bot WhatsApp/.test(t)) &&
      /bot WhatsApp \(Christy MD\)/.test(new URL(traceBot.ctaHref).searchParams.get('text') || '') &&
      /Diskusi bot WhatsApp/.test(traceBot.ctaNote),
      `${label}: choosing the Bot WhatsApp filter updates trace, CTA sublabel, and prefilled inquiry`);

    await living.locator('#christy .cmd-row').filter({ hasText: '.ai <prompt>' }).click();
    await living.waitForFunction(() => PortfolioLiving.getState().visitorTrace.userSelectedCommand === '.ai <prompt>');
    check((await living.evaluate(() => PortfolioLiving.getState().visitorTrace.items)).some(t => t.includes('.ai <prompt>')),
      `${label}: deliberate command click is recorded in the visitor trace`);

    if (reducedMotion !== 'reduce') {
      // Dwell field note di #ascent: berhenti di Toro Ngkilo Koloi (1.390 mdpl)
      // memunculkan catatan selisih ketinggian; menggulir lagi langsung menutupnya;
      // mencapai 2.023 mdpl membawa konteks puncak ke Basecamp.
      await living.locator('#ascent-rail').focus();
      await living.keyboard.press('4');
      await living.waitForFunction(() => {
        const s = PortfolioLiving.getState();
        return s.ascentAlt >= 1385 && s.ascentAlt <= 1395 && s.ascentDwell.on === true;
      }, null, { timeout: 5000 });
      await living.waitForFunction(() => PortfolioLiving.getState().ascentDwell.opacity > 0.95, null, { timeout: 3000 });
      const dwellMid = await living.evaluate(() => PortfolioLiving.getState());
      check(/Bulu Lolo/.test(dwellMid.ascentDwell.text) && /1\.390 mdpl/.test(dwellMid.ascentDwell.text) && dwellMid.visitorTrace.maxClimbedAlt >= 1385,
        `${label}: dwelling on #ascent reveals the real elevation-gain field note (+670 mdpl dari Bulu Lolo)`);

      await living.locator('#ascent-rail').focus();
      await living.keyboard.press('End');
      await living.waitForFunction(() => {
        const s = PortfolioLiving.getState();
        return s.ascentAlt >= 2022 && s.ascentDwell.on === true && /2\.023 mdpl/.test(s.ascentDwell.text);
      }, null, { timeout: 5000 });
      check((await living.evaluate(() => PortfolioLiving.getState().visitorTrace.maxClimbedAlt)) >= 2022,
        `${label}: climbing to Telaga Angin records the 2.023 mdpl summit in the visitor trace`);

      await living.evaluate(() => window.scrollTo({ top: document.querySelector('#contact').getBoundingClientRect().top + scrollY - 80, behavior: 'instant' }));
      await living.waitForFunction(() => PortfolioLiving.getState().ascentDwell.on === false);
      const traceSummit = await living.evaluate(() => PortfolioLiving.getState().visitorTrace);
      check(/2\.023 mdpl/.test(new URL(traceSummit.ctaHref).searchParams.get('text') || ''),
        `${label}: reaching 2.023 mdpl carries the summit achievement into the Basecamp WhatsApp CTA`);
      check(await living.evaluate(() => {
        const card = document.querySelector('#contact .contact-summit').getBoundingClientRect();
        const trace = document.querySelector('.cs-trace').getBoundingClientRect();
        return trace.bottom <= card.bottom + 1 && trace.right <= card.right + 1;
      }), `${label}: visitor trace chips stay inside the Basecamp card`);
    } else {
      await living.evaluate(() => window.scrollTo({ top: document.querySelector('#ascent').getBoundingClientRect().top + scrollY + 80, behavior: 'instant' }));
      await living.waitForTimeout(1000);
      const reducedAscent = await living.evaluate(() => PortfolioLiving.getState());
      check(!reducedAscent.ascentDwell.on && reducedAscent.ascentDwell.opacity === 0 && reducedAscent.ascentAlt === 2023,
        `${label}: reduced-motion #ascent stays static without dwell animation`);
      await living.evaluate(() => window.scrollTo({ top: document.querySelector('#contact').getBoundingClientRect().top + scrollY - 80, behavior: 'instant' }));
      const reducedTrace = await living.evaluate(() => PortfolioLiving.getState().visitorTrace);
      check(reducedTrace.visible && reducedTrace.items.some(t => /Bulu Lolo · 720 mdpl/.test(t)) &&
        reducedTrace.items.some(t => /Bot WhatsApp/.test(t)) && reducedTrace.items.some(t => /\.ai <prompt>/.test(t)),
        `${label}: reduced-motion visitor trace still carries real peak, filter, and command selections`);
    }

    check(livingErrors.length === 0, `${label}: no browser runtime errors`);
    await livingContext.close();
  }

  // Bila endpoint /api/demo produksi menolak (403), kode asli (tanpa patch
  // berkas) otomatis jatuh ke cuplikan lokal, memperbarui label jujur, dan tetap
  // bisa diputar normal setelah klik.
  const streamCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await streamCtx.route('https://rikimusicfy.vercel.app/api/demo*', route => route.fulfill({
    status: 403, contentType: 'application/json', body: '{"status":false}'
  }));
  const streamPage = await open(streamCtx);
  await streamPage.evaluate(() => window.scrollTo({ top: document.querySelector('#projects').getBoundingClientRect().top + scrollY - 40, behavior: 'instant' }));
  await streamPage.waitForFunction(() => {
    const m = PortfolioLiving.getState().musicDemo;
    return m.source === 'fallback' && m.duration > 1;
  }, null, { timeout: 8000 });
  check(/Cuplikan lokal/.test(await streamPage.locator('.music-demo .md-sub').textContent()),
    'demo player: 403 stream updates label to local fallback honestly');
  await streamPage.locator('.music-demo .md-btn').click();
  await streamPage.waitForFunction(() => PortfolioLiving.getState().musicDemo.playing === 'true', null, { timeout: 8000 });
  check(true, 'demo player: rejected remote stream (403) falls back to local audio and plays on click');
  await streamCtx.close();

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
