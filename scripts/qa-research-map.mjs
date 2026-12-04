import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const results = [];
try {
  for (const [locale, width] of [['zh', 1920], ['zh', 1440], ['zh', 390], ['en', 390], ['en', 768]]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, deviceScaleFactor: 2 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`http://127.0.0.1:4198/${locale}/about/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const map = page.locator('.global-research-map');
    await map.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('.research-map-surface')?.dataset.ready === 'true');
    const pixels = () => page.locator('.research-map-surface canvas').evaluate(c => c.toDataURL());
    const before = await pixels();
    await page.waitForTimeout(1200);
    const after = await pixels();
    const rect = await map.boundingBox();
    await page.mouse.move(rect.x + rect.width * .6, rect.y + rect.height * .4);
    await page.waitForTimeout(450);
    const interactive = await pixels();
    await map.screenshot({ path: `design/research-map-${locale}-${width}.png` });
    const fit = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    const statFits = await page.locator('.research-map-stat').evaluateAll(items => items.every(item => {
      const boundary = item.getBoundingClientRect();
      return [...item.querySelectorAll('dd,dd span,dd sup')].every(element => element.getBoundingClientRect().right <= boundary.right + 1);
    }));
    let statsCycle = true;
    if (width === 1440) {
      const activeBefore = await page.locator('.research-map-stat.is-active dt').textContent();
      await page.waitForTimeout(2150);
      statsCycle = activeBefore !== await page.locator('.research-map-stat.is-active dt').textContent();
    }
    const fontLoaded = await page.evaluate(() => document.fonts.check('58px Prata'));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForTimeout(100);
    const reduced = await pixels();
    await page.waitForTimeout(300);
    const stable = reduced === await pixels();
    results.push({ locale, width, panelWidth: rect.width, autonomousAnimation: before !== after, mouseResponse: after !== interactive, reducedMotionStable: stable, fit, statFits, statsCycle, fontLoaded, errors });
    await page.close();
  }
} finally { await browser.close(); }
fs.writeFileSync('design/research-map-checks.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
if (results.some(r => !r.autonomousAnimation || !r.reducedMotionStable || !r.fit || !r.statFits || !r.statsCycle || !r.fontLoaded || r.errors.length)) process.exitCode = 1;
