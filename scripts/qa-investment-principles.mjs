import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const results = [];
try {
  for (const [locale, width] of [['zh', 1440], ['zh', 390], ['en', 1440], ['en', 390]]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`http://127.0.0.1:4198/${locale}/philosophy/`, { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
    await page.evaluate(() => document.fonts.ready);
    const section = page.locator('.investment-principles');
    await section.scrollIntoViewIfNeeded();
    const active = [];
    for (const index of [0, 2, 4]) {
      await page.locator('.investment-principles .conviction-list article').nth(index).evaluate(element => window.scrollTo({ top: scrollY + element.getBoundingClientRect().top - innerHeight * .4 + Math.min(element.offsetHeight / 2, 100), behavior: 'instant' }));
      await page.waitForTimeout(120);
      active.push(await page.locator('.principles-motion').getAttribute('data-active'));
    }
    await page.locator('.principles-visual-column').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    const line = page.locator('.principles-flow path').first();
    const offset = () => line.getAttribute('d');
    const before = await offset();
    await page.waitForTimeout(350);
    const animated = before !== await offset();
    await page.locator('.principles-visual-column').screenshot({ path: `design/principles-visual-${locale}-${width}.png` });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForTimeout(50);
    const reducedBefore = await offset();
    await page.waitForTimeout(100);
    const reducedStable = reducedBefore === await offset();
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    results.push({ locale, width, active, animated, reducedStable, fits, errors });
    await page.close();
  }
} finally { await browser.close(); }
fs.writeFileSync('design/investment-principles-checks.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
if (results.some(result => result.active.join(',') !== '0,2,4' || !result.animated || !result.reducedStable || !result.fits || result.errors.length)) process.exitCode = 1;
