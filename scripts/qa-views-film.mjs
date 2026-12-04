import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const results = [];
try {
  for (const [locale, width] of [['zh', 1440], ['zh', 390], ['en', 1440], ['en', 390], ['zh', 768], ['en', 320]]) {
    const page = await browser.newPage({ viewport: { width, height: width <= 700 ? 844 : 1000 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(`http://127.0.0.1:4198/${locale}/views/`, { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
    await page.locator('.views-film').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('.views-film video')?.currentTime > .5);
    const attributes = await page.locator('.views-film video').evaluate(v => ({ duration: v.duration, playbackRate: v.playbackRate, muted: v.muted, controls: v.controls, inline: v.playsInline, loop: v.loop, source: v.currentSrc, videoWidth: v.videoWidth, videoHeight: v.videoHeight }));
    const start = await page.locator('.views-film video').evaluate(v => v.currentTime);
    await page.waitForFunction(t => { const v = document.querySelector('.views-film video'); return (v.currentTime - t + v.duration) % v.duration > .5; }, start);
    await page.locator('.views-film video').evaluate(v => v.pause());
    for (const [index, time] of [.3, 1.8, 3.5].entries()) {
      await page.locator('.views-film video').evaluate((v, t) => { v.currentTime = t; }, time);
      await page.waitForFunction(() => { const v = document.querySelector('.views-film video'); return !v.seeking && v.readyState >= 2; });
      await page.locator('.views-heading--film').screenshot({ path: `design/views-film-${locale}-${width}-scene-${index + 1}.png` });
    }
    const layout = await page.locator('.views-heading--film').evaluate(hero => {
      const film = hero.querySelector('.views-film').getBoundingClientRect(), frame = hero.getBoundingClientRect(), header = document.querySelector('.header').getBoundingClientRect();
      const text = [...hero.querySelectorAll('h1,.views-intro,.views-description,.breadcrumbs,.eyebrow')].map(node => { const box = node.getBoundingClientRect(); return box.left >= 0 && box.right <= innerWidth && box.top >= header.bottom && box.bottom <= frame.bottom; });
      return { fullWidth: Math.abs(film.width - innerWidth) < 1 && Math.abs(film.height - frame.height) < 1, textFits: text.every(Boolean) };
    });
    await page.locator('.views-film video').evaluate(async v => { v.currentTime = v.duration - .2; await v.play(); });
    await page.waitForFunction(() => document.querySelector('.views-film video').currentTime < 2);
    const total = await page.locator('.view-card').count();
    await page.locator('.views-filters button').nth(1).click();
    const filtered = await page.locator('.view-card').count();
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    results.push({ locale, width, ...attributes, ...layout, playbackProgresses: true, loopWraps: true, fits, filteringWorks: filtered > 0 && filtered < total, errors });
    await page.close();
  }
  for (const mode of ['reduced-motion', 'autoplay-denied']) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: mode === 'reduced-motion' ? 'reduce' : 'no-preference' });
    if (mode === 'autoplay-denied') await page.addInitScript(() => { HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('Test autoplay restriction', 'NotAllowedError')); });
    await page.goto('http://127.0.0.1:4198/zh/views/', { waitUntil: 'networkidle' });
    await page.locator('.views-film').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => !document.querySelector('.views-film video'));
    const poster = await page.locator('.views-film-poster').evaluate(img => img.complete && img.naturalWidth > 0);
    results.push({ mode, posterVisible: poster, noVideoOrPlayButton: await page.locator('.views-film video,.views-film button').count() === 0 });
    await page.close();
  }
} finally { await browser.close(); }
fs.writeFileSync('design/views-film-checks.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
if (results.some(r => r.mode ? !r.posterVisible || !r.noVideoOrPlayButton : r.duration < 4.9 || r.duration > 5.1 || r.playbackRate !== .5 || !r.muted || r.controls || !r.inline || !r.loop || !r.fits || !r.fullWidth || !r.textFits || !r.filteringWorks || r.errors.length)) process.exitCode = 1;
