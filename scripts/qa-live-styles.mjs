import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const failures = [];
page.on('response', response => {
  if (response.url().includes('.css') && response.status() >= 400) failures.push([response.status(), response.url()]);
});

const paths = ['/zh/', '/zh/about/', '/zh/philosophy/', '/zh/research/dollar-liquidity/', '/zh/strategies/', '/zh/contact/', '/zh/', '/zh/research/dollar-liquidity/'];
const checks = [];
for (const path of paths) {
  await page.goto(`https://hengfengcap.com${path}?qa=7edbad1`, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.locator('main h1, main h2').first().waitFor({ state: 'visible' });
  checks.push({ path, styled: await page.locator('main h1, main h2').first().evaluate(node => Number.parseFloat(getComputedStyle(node).fontSize) >= 25) });
}
await browser.close();
const passed = failures.length === 0 && checks.every(check => check.styled);
console.log(JSON.stringify({ passed, failures, checks }, null, 2));
if (!passed) process.exitCode = 1;
