import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
const failed = [];
page.on('response', response => { if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`); });
const target = process.argv[2] || 'http://127.0.0.1:4176/zh/';
await page.goto(target, { waitUntil: 'domcontentloaded' });
await page.locator('.hero-poster').waitFor({ state: 'visible', timeout: 3000 });
await page.locator('.hero-video.is-current.is-ready').waitFor({ state: 'visible', timeout: 30000 });
assert.deepEqual(await page.locator('.strategy-showcase-copy h3').allInnerTexts(), ['全球宏观策略', '量化权益策略']);
const sizes = await page.locator('.strategy-showcase-copy h3').evaluateAll(nodes => nodes.map(node => getComputedStyle(node).fontSize));
assert.equal(sizes[0], sizes[1]);
assert.ok(await page.locator('.strategy-showcase--quant .strategy-showcase-visual img').isVisible());
assert.equal(await page.locator('.hero-video.is-current').getAttribute('src'), '/assets/video/hengfeng-desktop-loop-v3.mp4');
assert.equal(await page.locator('.hero-video.is-current').getAttribute('preload'), 'auto');
assert.equal(await page.locator('.hero-video.is-current').getAttribute('poster'), '/assets/hero-poster-manhattan-v3.webp');
assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
await page.setViewportSize({ width: 390, height: 844 });
await page.reload({ waitUntil: 'domcontentloaded' });
assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
assert.deepEqual(failed, []);
await browser.close();
console.log(JSON.stringify({ passed: true, checks: ['equal strategy hierarchy', 'strategy media', 'instant hero fallback', 'desktop and mobile overflow', 'asset responses'] }));





