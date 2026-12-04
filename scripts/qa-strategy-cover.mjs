import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });

async function inspect(viewport, label) {
  const page = await browser.newPage({ viewport });
  await page.goto('http://127.0.0.1:4175/zh/?v=strategy-cover', { waitUntil: 'networkidle' });
  await page.locator('.investment-directory-head').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `design/strategy-cover-${label}.png` });
  const cover = await page.evaluate(() => {
    const header = getComputedStyle(document.querySelector('.header'));
    const head = document.querySelector('.investment-directory-head').getBoundingClientRect();
    const stage = document.querySelector('.strategy-cover-stage').getBoundingClientRect();
    return {
      headerBackground: header.backgroundImage,
      headerBackdrop: header.backdropFilter,
      coverHeight: Math.round(head.height),
      stageHeight: Math.round(stage.height),
      viewportHeight: innerHeight,
      title: document.querySelector('.strategy-cover-content h2')?.textContent.trim(),
      imageCaptions: document.querySelectorAll('.strategy-showcase-visual figcaption').length,
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
    };
  });
  await page.locator('.strategy-showcase--macro').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.screenshot({ path: `design/strategy-macro-${label}.png` });
  await page.close();
  return cover;
}

const desktop = await inspect({ width: 1440, height: 900 }, 'desktop');
const mobile = await inspect({ width: 390, height: 844 }, 'mobile');
await browser.close();

const passed = desktop.title === '投资策略' && mobile.title === '投资策略'
  && desktop.imageCaptions === 0 && mobile.imageCaptions === 0
  && !desktop.overflow && !mobile.overflow
  && desktop.coverHeight > desktop.viewportHeight
  && mobile.coverHeight >= mobile.viewportHeight;
console.log(JSON.stringify({ passed, desktop, mobile }, null, 2));
if (!passed) process.exitCode = 1;
