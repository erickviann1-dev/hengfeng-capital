import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const origin = process.argv[2] || 'http://127.0.0.1:4191';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const errors = [];

const inspect = async (page, mobile = false) => {
  page.on('pageerror', error => errors.push(String(error)));
  await page.goto(`${origin}/zh/`, { waitUntil: 'networkidle' });
  if (mobile) await page.getByRole('button', { name: '打开菜单' }).click();
  const topLabels = await page.locator('#main-navigation > .nav-link, #main-navigation > .nav-group > .nav-trigger').evaluateAll(elements => elements.map(element => element.querySelector('span')?.textContent.trim()));
  assert.deepEqual(topLabels, ['首页', '关于我们', '投资理念', '我们的观点', '使命与责任', '联系我们']);
  assert.equal(await page.locator('.strategy-cover-stage').count(), 0);
  await page.getByRole('button', { name: /关于我们/ }).click();
  assert.equal(await page.locator('#mega-menu-about .about-menu-feature img').count(), 1);
  assert.deepEqual(await page.locator('#mega-menu-about .mega-heading').allTextContents(), ['机构定位', '投资理念', '使命与责任']);
  assert.equal(await page.locator('#mega-menu-about .mega-description').count(), 0);
  await page.getByRole('button', { name: /关于我们/ }).click();
  await page.getByRole('button', { name: /投资理念/ }).click();
  assert.equal(await page.locator('#mega-menu-philosophy .mega-vertical-row').count(), 4);
  assert.equal(await page.locator('.nav-chevron').count(), 0);
  assert.equal(await page.locator('.home-about--panorama .about-city').evaluate(element => getComputedStyle(element, '::before').content), 'none');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
};

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await inspect(desktop);
assert.equal(await desktop.locator('.nav-link[aria-current="page"]').evaluate(element => getComputedStyle(element, '::after').width), '32px');
assert.equal(await desktop.locator('.nav-link[aria-current="page"]').evaluate(element => getComputedStyle(element, '::after').transform), 'matrix(0, 0, 0, 1, 0, 0)');
assert.equal(await desktop.locator('.nav-group.is-open .nav-trigger').evaluate(element => getComputedStyle(element, '::before').height), '7px');
await desktop.screenshot({ path: 'design/nav-about-revised-desktop.png', fullPage: false });

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await inspect(mobile, true);
await mobile.screenshot({ path: 'design/nav-about-revised-mobile.png', fullPage: false });

assert.deepEqual(errors, []);
await browser.close();
console.log(JSON.stringify({ passed: true, checks: ['strategy removed from primary navigation', 'homepage strategy cover removed', 'strategy image card with vertical about directory', 'short L-shaped active indicator', 'mobile navigation'] }));
