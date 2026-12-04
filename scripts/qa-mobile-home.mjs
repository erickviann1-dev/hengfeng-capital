import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
await page.goto(process.argv[2] || 'http://127.0.0.1:4175/zh/?v=mobile-performance', { waitUntil: 'domcontentloaded' });
await page.locator('.hero-video.is-ready').waitFor({ state: 'visible', timeout: 15000 });
assert.equal(await page.locator('.hero-video').count(), 1);
assert.equal(await page.locator('.hero-video.is-current').getAttribute('src'), '/assets/video/hengfeng-mobile-loop-v3.mp4');
assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);

await mkdir('design', { recursive: true });
await page.screenshot({ path: 'design/mobile-home-hero.png' });
const aboutImage = page.locator('.about-city img');
await page.locator('.about-city').scrollIntoViewIfNeeded();
await aboutImage.evaluate(image => image.decode());
const aboutState = await aboutImage.evaluate(image => ({ complete: image.complete, width: image.naturalWidth, currentSrc: image.currentSrc }));
assert.equal(aboutState.complete && aboutState.width > 0, true);
assert.ok(aboutState.currentSrc.includes('city-new-york-mobile-v2.webp'));
await page.screenshot({ path: 'design/mobile-home-about.png' });
await page.locator('.strategy-showcase--macro').scrollIntoViewIfNeeded();
await page.locator('.strategy-showcase--macro img').evaluate(image => image.decode());
assert.equal(await page.locator('.strategy-showcase--macro img').evaluate(image => image.complete && image.naturalWidth > 0), true);
await page.screenshot({ path: 'design/mobile-home-macro.png' });
await page.locator('.institutional-purpose').scrollIntoViewIfNeeded();
await page.screenshot({ path: 'design/mobile-home-responsibility.png' });

await browser.close();
console.log(JSON.stringify({ passed: true, aboutState, checks: ['curated mobile film sequence', 'New York mobile image decoded', 'no horizontal overflow', 'strategy image decoded', 'responsibility section'] }));




