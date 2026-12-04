import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
try {
  await page.goto('http://127.0.0.1:4175/zh/', { waitUntil: 'domcontentloaded' });
  await page.locator('.hero-poster').waitFor({ state: 'visible', timeout: 3000 });
  await page.locator('.hero-video.is-ready').waitFor({ state: 'visible', timeout: 15000 });
  assert.equal(await page.locator('.hero-video.is-current').getAttribute('src'), '/assets/video/hengfeng-desktop-loop-v3.mp4');
  assert.equal(await page.locator('.hero-video.is-current').getAttribute('preload'), 'auto');
  assert.equal(await page.locator('.hero-poster').count(), 1);
  assert.equal(await page.locator('.hero-video.is-current').getAttribute('poster'), '/assets/hero-poster-manhattan-v3.webp');
  const brandLeft = await page.locator('.header .brand').evaluate(el => el.getBoundingClientRect().left);
  const heroLeft = await page.locator('.hero-statement').evaluate(el => el.getBoundingClientRect().left);
  assert.ok(Math.abs(brandLeft - heroLeft) < 1);
  const strategyWidth = await page.locator('.strategy-showcase').first().evaluate(el => Math.round(el.getBoundingClientRect().width));
  assert.equal(strategyWidth, 1440);
  assert.equal(await page.locator('.research-selection--featured .research-entry').count(), 3);
  await page.locator('#selected-research').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'design/research-rail-desktop.png' });
  const rail = page.locator('.research-selection--featured .research-ledger');
  const before = await rail.evaluate(el => el.scrollLeft);
  await page.getByRole('button', { name: '下一篇研究' }).click();
  await page.waitForTimeout(700);
  assert.ok(await rail.evaluate(el => el.scrollLeft) > before);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:4175/zh/', { waitUntil: 'domcontentloaded' });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await page.locator('#selected-research').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'design/research-rail-mobile.png' });
  console.log(JSON.stringify({ passed: true, checks: ['instant poster and lightweight opening film', 'shared alignment axis', 'three-item research rail', 'desktop controls', 'no desktop or mobile overflow'] }));
} finally {
  await browser.close();
}





