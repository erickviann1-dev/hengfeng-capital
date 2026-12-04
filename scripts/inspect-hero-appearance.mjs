import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const origin = process.argv[2] || 'http://127.0.0.1:4178';
const browser = await chromium.launch({ channel: 'msedge', headless: true });

for (const [label, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(`${origin}/zh/?v=appearance`, { waitUntil: 'domcontentloaded' });
  await page.locator('.hero-video.is-current.is-ready').waitFor({ state: 'visible', timeout: 15000 });
  await page.waitForTimeout(1200);
  const current = await page.locator('.hero-video.is-current').getAttribute('src');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  await page.screenshot({ path: `design/hero-${label}-lighter.png` });
  console.log(JSON.stringify({ label, current, overflow }));
  await page.close();
}

await browser.close();
