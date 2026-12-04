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
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(`http://127.0.0.1:4198/${locale}/strategies/`, { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.strategy-platform-banner img').evaluate(img => img.decode());
    await page.locator('.strategy-platform').screenshot({ path: `design/strategy-platform-${locale}-${width}.png` });
    let accordionWorks = true;
    const buttons = page.locator('.investment-process-nav button');
    accordionWorks &&= await buttons.count() === 4;
    for (let index = 0; index < await buttons.count(); index++) {
      await buttons.nth(index).focus();
      await buttons.nth(index).press('Enter');
      const id = await buttons.nth(index).getAttribute('aria-controls');
      accordionWorks &&= await page.locator(`#${id}`).isVisible();
      accordionWorks &&= await page.locator('.investment-process-nav button[aria-expanded=true]').count() === 1;
      accordionWorks &&= await page.locator('.process-checks>div').count() === (index === 0 ? 4 : 3);
      accordionWorks &&= await page.locator('.process-panel-heading h3').textContent() === await buttons.nth(index).locator('strong').textContent();
      if (index === 0) await page.locator('.investment-process-layout').screenshot({ path: `design/strategy-process-${locale}-${width}.png` });
    }
    const fit = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    await page.evaluate(() => scrollTo(0, 0));
    if (width < 801) await page.locator('.menu-toggle').click();
    const trigger = page.locator('.nav-trigger[aria-controls="mega-menu-philosophy"]');
    await trigger.click();
    const menu = page.locator('#mega-menu-philosophy');
    await menu.screenshot({ path: `design/philosophy-menu-${locale}-${width}.png` });
    const links = await menu.locator('a').evaluateAll(items => items.map(item => item.getAttribute('href')));
    await page.keyboard.press('Escape');
    const closes = !(await menu.isVisible()) && await trigger.evaluate(e => document.activeElement === e);
    const captureType = element => {
      const sample = selector => { const node = element.querySelector(selector), style = getComputedStyle(node); return [style.fontFamily, style.fontSize, style.fontWeight, style.color, style.backgroundColor]; };
      return { feature: sample('.unified-menu-feature'), title: sample('.unified-menu-entry strong'), copy: sample('.unified-menu-description'), arrow: sample('.unified-menu-entry .arrow'), arrowPath: element.querySelector('.unified-menu-entry .arrow path').getAttribute('d'), background: getComputedStyle(element).backgroundColor };
    };
    const philosophyType = await menu.evaluate(captureType);
    await page.locator('.nav-trigger[aria-controls="mega-menu-about"]').click();
    await page.locator('#mega-menu-about').screenshot({ path: `design/about-menu-${locale}-${width}.png` });
    const aboutType = await page.locator('#mega-menu-about').evaluate(captureType);
    results.push({ locale, width, fit, accordionWorks, matchingMenuType: JSON.stringify(aboutType) === JSON.stringify(philosophyType), strategyCount: await page.locator('.strategy-comparison').count(), menuLinks: links, escapeClosesAndRestoresFocus: closes, errors });
    await page.close();
  }
} finally { await browser.close(); }
fs.writeFileSync('design/strategy-platform-checks.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
if (results.some(r => !r.fit || !r.accordionWorks || !r.matchingMenuType || !r.escapeClosesAndRestoresFocus || r.strategyCount !== 6 || r.errors.length)) process.exitCode = 1;
