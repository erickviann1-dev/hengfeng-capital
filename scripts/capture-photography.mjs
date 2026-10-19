import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  await page.goto('http://127.0.0.1:4175/zh/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('img').evaluateAll(images => Promise.all(images.map(async img => { img.loading = 'eager'; await img.decode(); })));
  for (const width of [1440,390]) {
    await page.setViewportSize({ width, height: 3500 });
    const about = await page.locator('.home-about').boundingBox();
    const principles = await page.locator('.home-principles').boundingBox();
    await page.screenshot({ path: `design/home-about-${width === 1440 ? 'desktop' : 'mobile'}.png`, clip: { x: 0, y: about.y, width, height: about.height } });
    await page.screenshot({ path: `design/home-principles-monochrome-${width === 1440 ? 'desktop' : 'mobile'}.png`, clip: { x: 0, y: principles.y, width, height: Math.floor(principles.height) } });
    await page.screenshot({ path: `design/home-photography-${width === 1440 ? 'desktop' : 'mobile'}.png`, clip: { x: 0, y: about.y, width, height: principles.y + principles.height - about.y } });
    console.log(JSON.stringify({ width, aboutHeight: about.height, principlesHeight: principles.height, overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth) }));
  }
} finally { await browser.close(); }
