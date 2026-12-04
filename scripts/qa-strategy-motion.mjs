import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const origin = process.argv[2] || 'http://127.0.0.1:4175';
const browser = await chromium.launch({ channel: 'msedge', headless: true });

for (const viewport of [{ width: 1440, height: 900, name: 'desktop' }, { width: 390, height: 844, name: 'mobile' }]) {
  const page = await browser.newPage({ viewport });
  await page.goto(`${origin}/zh/?qa=strategy-motion`, { waitUntil: 'domcontentloaded', timeout: 25000 });
  await page.waitForTimeout(1200);
  const cover = page.locator('.investment-directory-head');
  await cover.scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  await page.screenshot({ path: `design/strategy-motion-${viewport.name}-entry.png` });
  const metrics = await cover.evaluate(element => {
    const stage = element.querySelector('.strategy-cover-stage');
    const before = scrollY;
    scrollBy({ top: 220, behavior: 'instant' });
    return {
      before,
      coverPosition: getComputedStyle(element).position,
      stagePosition: getComputedStyle(stage).position,
      coverHeight: element.offsetHeight,
      visible: stage.classList.contains('is-visible'),
    };
  });
  await page.waitForTimeout(200);
  metrics.after = await page.evaluate(() => scrollY);
  assert.equal(metrics.coverPosition, 'relative');
  assert.equal(metrics.stagePosition, 'relative');
  assert.equal(metrics.visible, true);
  assert.ok(metrics.after - metrics.before > 180, 'cover permits uninterrupted native scrolling');
  await page.screenshot({ path: `design/strategy-motion-${viewport.name}-progress.png` });
  console.log(JSON.stringify({ viewport, ...metrics }));
  await page.close();
}

await browser.close();
