import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(process.argv[2] || 'http://127.0.0.1:4175/zh/?v=media-protection', { waitUntil: 'domcontentloaded' });
await page.locator('img[data-media-protected]').first().waitFor();
assert.equal(await page.locator('img').first().getAttribute('draggable'), 'false');
const contextMenuAllowed = await page.locator('.strategy-showcase--macro img').evaluate(image => {
  return image.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true }));
});
const dragAllowed = await page.locator('.strategy-showcase--macro img').evaluate(image => {
  return image.dispatchEvent(new DragEvent('dragstart', { bubbles: true, cancelable: true }));
});
assert.equal(contextMenuAllowed, false);
assert.equal(dragAllowed, false);
await browser.close();
console.log(JSON.stringify({ passed: true, checks: ['media marked non-draggable', 'image context menu blocked', 'image drag blocked'] }));
