import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const expected = 'index-FbEoSQW3.js';
const html = await (await fetch(`https://hengfengcap.com/zh/views/?release=1e6830a`, { cache: 'no-store' })).text();
if (!html.includes(expected)) throw new Error('The final release is not yet served by the website');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const results = [];
try {
  for (const [locale, width] of [['zh', 1440], ['zh', 390], ['en', 390]]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [], missing = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', response => { if (response.url().startsWith('https://hengfengcap.com/') && response.status() >= 400) missing.push([response.status(), response.url()]); });
    const response = await page.goto(`https://hengfengcap.com/${locale}/views/?release=1e6830a`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => { const v = document.querySelector('.views-film video'); return v && v.playbackRate === .7 && v.currentTime > .3 && !v.paused; }, null, { timeout: 45000 });
    const film = await page.locator('.views-film video').evaluate(v => ({ rate: v.playbackRate, duration: v.duration, loop: v.loop, muted: v.muted, controls: v.controls, source: v.currentSrc }));
    await page.locator('.views-film video').evaluate(v => { v.currentTime = v.duration - .3; });
    await page.waitForFunction(() => document.querySelector('.views-film video').currentTime < 2);
    await page.evaluate(() => document.fonts.ready);
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    await page.locator('.views-heading--film').screenshot({ path: `design/live-views-${locale}-${width}.png` });
    const value = { page: 'views', locale, width, http: response.status(), ...film, loopWraps: true, fits, errors, missing };
    results.push(value);
    console.log(JSON.stringify(value));
    await page.close();
  }
  for (const locale of ['zh', 'en']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    await page.goto(`https://hengfengcap.com/${locale}/strategies/?release=1e6830a`, { waitUntil: 'networkidle' });
    const process = await page.locator('.investment-process-panel').innerText();
    const onsite = process.includes(locale === 'zh' ? '走访芯片厂商及基础设施供应商' : 'Visit chip manufacturers and infrastructure suppliers');
    const fourResearchChecks = await page.locator('.process-checks>div').count() === 4;
    const sixStrategies = await page.locator('.strategy-comparison').count() === 6;
    await page.locator('.nav-trigger[aria-controls="mega-menu-about"]').click();
    const about = await page.locator('#mega-menu-about .unified-menu-feature').evaluate(e => getComputedStyle(e).backgroundColor);
    await page.locator('.nav-trigger[aria-controls="mega-menu-philosophy"]').click();
    const philosophy = await page.locator('#mega-menu-philosophy .unified-menu-feature').evaluate(e => getComputedStyle(e).backgroundColor);
    results.push({ page: 'strategies', locale, onsite, fourResearchChecks, sixStrategies, matchingMenus: about === philosophy });
    await page.goto(`https://hengfengcap.com/${locale}/philosophy/?release=1e6830a`, { waitUntil: 'networkidle' });
    results.push({ page: 'philosophy', locale, principleAnimation: await page.locator('svg.principles-flow').count() > 0 });
    await page.close();
  }
} finally { await browser.close(); }
fs.writeFileSync('design/live-release-20261106.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
if (results.some(r => r.page === 'views' ? r.http !== 200 || r.rate !== .7 || !r.loop || !r.muted || r.controls || !r.fits || r.errors.length || r.missing.length : r.page === 'strategies' ? !r.onsite || !r.fourResearchChecks || !r.sixStrategies || !r.matchingMenus : !r.principleAnimation)) process.exitCode = 1;
