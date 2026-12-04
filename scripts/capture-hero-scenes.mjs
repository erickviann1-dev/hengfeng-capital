import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });

try {
  await page.goto('http://127.0.0.1:4175/zh/', { waitUntil: 'domcontentloaded' });
  for (let index = 1; index <= 9; index += 1) {
    await page.locator('.hero-video.is-ready').waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1400);
    if (index === 9) {
      await page.locator('.hero-video').evaluate(video => {
        video.currentTime = Math.min(5, Math.max(0, video.duration - 0.5));
        video.pause();
      });
      await page.waitForTimeout(500);
    }
    await page.screenshot({ path: `design/hero-scene-${index}.png` });
    if (index < 9) {
      await page.locator('.hero-video').evaluate(video => video.dispatchEvent(new Event('ended')));
      await page.waitForTimeout(400);
    }
  }
} finally {
  await browser.close();
}
