import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const url = process.argv[2] || 'http://127.0.0.1:4175/zh/';
const browser = await chromium.launch({ channel: 'msedge', headless: true });

async function verify(viewport, expectedSource, mode) {
  const page = await browser.newPage({ viewport });
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  const video = page.locator('.hero-video.is-current');
  await page.locator('.hero-video.is-current.is-ready').waitFor({ state: 'visible', timeout: 30000 });
  assert.equal(await page.locator('.hero-video').count(), 1, `${mode} uses one continuous video element`);
  assert.equal(await video.getAttribute('src'), expectedSource);
  assert.equal(await video.getAttribute('loop'), '');
  assert.equal(await page.locator('.hero-video.is-next').count(), 0);
  assert.ok(await video.evaluate(node => node.duration > 29));
  assert.equal(await video.evaluate(node => node.paused), false);
  await page.waitForTimeout(450);
  assert.equal(await video.evaluate(node => Number(getComputedStyle(node).opacity)), 1);
  await page.close();
}

await verify({ width: 1440, height: 900 }, '/assets/video/hengfeng-desktop-loop-v3.mp4', 'desktop');
await verify({ width: 390, height: 844 }, '/assets/video/hengfeng-mobile-loop-v3.mp4', 'mobile');
await browser.close();
console.log(JSON.stringify({ passed: true, playback: 'single continuous loop', desktop: '/assets/video/hengfeng-desktop-loop-v3.mp4', mobile: '/assets/video/hengfeng-mobile-loop-v3.mp4' }));



