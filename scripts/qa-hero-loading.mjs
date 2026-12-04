import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const page = await context.newPage();
const session = await context.newCDPSession(page);
await session.send('Network.enable');
await session.send('Network.emulateNetworkConditions', {
  offline: false,
  latency: 120,
  downloadThroughput: 200 * 1024,
  uploadThroughput: 80 * 1024,
  connectionType: 'cellular3g',
});
const started = Date.now();
await page.goto(process.argv[2] || 'http://127.0.0.1:4177/zh/?v=slow-mobile', { waitUntil: 'domcontentloaded' });
await page.locator('.hero-poster').waitFor({ state: 'visible', timeout: 5000 });
const posterReadyMs = Date.now() - started;
await page.screenshot({ path: 'design/hero-mobile-loading-fallback.png' });
assert.ok(posterReadyMs < 5000);
assert.equal(await page.locator('.hero-poster').getAttribute('src'), '/assets/hero-poster-manhattan-v3.webp');
assert.equal(await page.locator('.hero-video.is-current').getAttribute('src'), '/assets/video/hengfeng-mobile-loop-v3.mp4');
assert.equal(await page.locator('.hero-video').count(), 1);
assert.ok(await page.locator('.hero-poster').isVisible());
await page.locator('.hero-video.is-ready').waitFor({ state: 'visible', timeout: 20000 });
const videoReadyMs = Date.now() - started;
assert.equal(await page.locator('.hero-video.is-current').evaluate(node => node.paused), false);
await browser.close();
console.log(JSON.stringify({ passed: true, posterReadyMs, videoReadyMs, simulated: '3G mobile' }));




