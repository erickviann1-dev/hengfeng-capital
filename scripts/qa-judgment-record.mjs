import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });

async function inspect(viewport, label, locale = 'zh') {
  const page = await browser.newPage({ viewport });
  await page.goto(`http://127.0.0.1:4182/${locale}/research/dollar-liquidity/`, { waitUntil: 'networkidle' });
  await page.locator('.judgment-record').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.screenshot({ path: `design/judgment-record-${locale}-${label}.png`, fullPage: true });
  const result = await page.evaluate(() => ({
    heading: document.querySelector('.judgment-record h2')?.textContent.trim(),
    items: document.querySelectorAll('.judgment-record-item').length,
    dates: [...document.querySelectorAll('.judgment-record-date time')].map(node => node.textContent.trim()),
    links: document.querySelectorAll('.judgment-record a').length,
    oldCitation: document.body.textContent.includes('SSRN') || document.body.textContent.includes('原始论文'),
    overflow: document.documentElement.scrollWidth > innerWidth + 1,
  }));
  await page.close();
  return result;
}

const desktop = await inspect({ width: 1440, height: 900 }, 'desktop');
const mobile = await inspect({ width: 390, height: 844 }, 'mobile');
const english = await inspect({ width: 1440, height: 900 }, 'desktop', 'en');
await browser.close();

const passed = desktop.heading === '市场判断记录'
  && english.heading === 'A Record of Market Judgment'
  && [desktop, mobile, english].every(result => result.items === 4 && result.links === 0 && !result.oldCitation && !result.overflow)
  && desktop.dates.every(date => date === '2026年4月');
console.log(JSON.stringify({ passed, desktop, mobile, english }, null, 2));
if (!passed) process.exitCode = 1;
