import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });

async function inspectHome(viewport, label) {
  const page = await browser.newPage({ viewport });
  await page.goto('http://127.0.0.1:4182/zh/', { waitUntil: 'networkidle' });
  const image = page.locator('.about-city img');
  await image.scrollIntoViewIfNeeded();
  await image.evaluate(node => node.decode());
  await page.locator('.home-about').screenshot({ path: `design/new-york-v3-${label}.png` });
  const state = await image.evaluate(node => {
    const frame = node.parentElement.getBoundingClientRect();
    const imageBox = node.getBoundingClientRect();
    const style = getComputedStyle(node);
    return {
      source: node.currentSrc,
      natural: [node.naturalWidth, node.naturalHeight],
      frame: [Math.round(frame.width), Math.round(frame.height)],
      rendered: [Math.round(imageBox.width), Math.round(imageBox.height)],
      fit: style.objectFit,
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
    };
  });
  await page.close();
  return state;
}

const navigation = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
for (const path of ['/zh/', '/zh/about/', '/zh/philosophy/', '/zh/research/dollar-liquidity/', '/zh/strategies/', '/zh/contact/', '/zh/']) {
  const cssFailures = [];
  page.removeAllListeners('response');
  page.on('response', response => {
    if (response.url().includes('.css') && response.status() >= 400) cssFailures.push([response.status(), response.url()]);
  });
  await page.goto(`http://127.0.0.1:4182${path}`, { waitUntil: 'networkidle' });
  navigation.push({
    path,
    styled: await page.locator('main h1, main h2').first().evaluate(node => Number.parseFloat(getComputedStyle(node).fontSize) >= 25),
    cssFailures,
    styleSheets: await page.evaluate(() => document.styleSheets.length),
  });
}
await page.close();

const desktop = await inspectHome({ width: 1440, height: 900 }, 'desktop');
const mobile = await inspectHome({ width: 390, height: 844 }, 'mobile');
await browser.close();

const passed = desktop.source.includes('city-new-york-v3.webp')
  && mobile.source.includes('city-new-york-mobile-v3.webp')
  && desktop.source.includes('city-new-york-v3.webp') && mobile.source.includes('city-new-york-mobile-v3.webp')
  && desktop.fit === 'contain' && mobile.fit === 'contain'
  && !desktop.overflow && !mobile.overflow
  && navigation.every(item => item.styled && item.cssFailures.length === 0 && item.styleSheets > 0);
console.log(JSON.stringify({ passed, desktop, mobile, navigation }, null, 2));
if (!passed) process.exitCode = 1;
