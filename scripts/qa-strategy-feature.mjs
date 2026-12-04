import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });

try {
  await page.goto('http://127.0.0.1:4175/zh/', { waitUntil: 'networkidle' });
  await page.locator('.investment-directory').scrollIntoViewIfNeeded();
  const headings = page.locator('.strategy-showcase-copy h3');
  assert.equal(await headings.nth(0).innerText(), '全球宏观策略');
  assert.equal(await headings.nth(1).innerText(), '量化权益策略');
  assert.equal(await page.locator('.strategy-showcase-visual img').nth(0).getAttribute('src'), '/assets/global-macro-port.webp');
  assert.equal(await page.locator('.strategy-showcase-visual img').nth(1).getAttribute('src'), '/assets/quantitative-research.webp');
  assert.equal(await page.locator('.investment-directory-foot').count(), 0);
  assert.equal(await page.locator('.investment-directory-head').evaluate(element => getComputedStyle(element).textAlign), 'center');
  assert.equal(await page.locator('.institutional-values article').count(), 3);
  const headingSizes = await headings.evaluateAll(elements => elements.map(element => getComputedStyle(element).fontSize));
  assert.equal(headingSizes[0], headingSizes[1]);
  const rows = await page.locator('.strategy-showcase').evaluateAll(elements => elements.map(element => Math.round(element.getBoundingClientRect().height)));
  assert.ok(Math.abs(rows[0] - rows[1]) <= 1);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await page.screenshot({ path: 'design/investment-strategy-feature-desktop.png' });
  await page.locator('.investment-directory-head').evaluate(element => element.scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'design/investment-strategy-header-desktop.png' });
  await page.locator('.institutional-purpose').evaluate(element => element.scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'design/institutional-purpose-desktop.png' });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:4175/zh/', { waitUntil: 'networkidle' });
  await page.locator('.investment-directory').scrollIntoViewIfNeeded();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await page.screenshot({ path: 'design/investment-strategy-feature-mobile.png' });
  await page.locator('.institutional-purpose').evaluate(element => element.scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'design/institutional-purpose-mobile.png' });
  console.log(JSON.stringify({ passed: true, checks: ['centered section title', 'full-width equal strategy rows', 'risk-management footer removed', 'purpose and values panel', 'desktop and mobile overflow'] }));
} finally {
  await browser.close();
}
