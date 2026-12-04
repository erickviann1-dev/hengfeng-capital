import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const base = process.env.QA_BASE_URL || 'http://127.0.0.1:4182';

async function inspect(viewport, label) {
  const page = await browser.newPage({ viewport });
  const cssFailures = [];
  page.on('response', response => {
    if ((response.url().includes('.css') || response.url().includes('.js')) && response.status() >= 400) cssFailures.push(response.url());
  });
  await page.goto(`${base}/zh/views/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `design/views-${label}.png`, fullPage: true });
  const state = await page.evaluate(() => ({
    heading: document.querySelector('h1')?.textContent,
    cards: document.querySelectorAll('.view-card').length,
    cardWatermarks: [...document.querySelectorAll('.view-photo-mark')].map(element => element.textContent.trim()),
    activeNav: document.querySelector('.nav-link[aria-current="page"]')?.textContent,
    overflow: document.documentElement.scrollWidth > innerWidth + 1,
    cssSheets: document.styleSheets.length,
  }));
  state.narrowWatermarkContained = await page.locator('.view-image').first().evaluate(box => {
    box.style.width = '135px';
    const mark = box.querySelector('.view-photo-mark');
    const bounds = box.getBoundingClientRect();
    const markBounds = mark.getBoundingClientRect();
    return markBounds.left >= bounds.left && markBounds.right <= bounds.right && getComputedStyle(mark).overflow === 'hidden';
  });
  await page.goto(`${base}/zh/views/a-share-dawn/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `design/views-detail-${label}.png`, fullPage: true });
  state.detailTitle = await page.locator('h1').textContent();
  state.detailHasDisclosure = await page.locator('.views-disclosure').count() === 1;
  state.detailSections = await page.locator('.views-article-section').count();
  state.detailHasImage = await page.locator('.views-hero img').count() === 1;
  state.detailWatermarkContained = await page.locator('.views-hero-media').evaluate(media => {
    const mark = media.querySelector('span');
    const bounds = media.getBoundingClientRect();
    const markBounds = mark.getBoundingClientRect();
    return markBounds.left >= bounds.left && markBounds.right <= bounds.right && markBounds.top >= bounds.top && markBounds.bottom <= bounds.bottom;
  });
  await page.goto(`${base}/zh/`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  state.watermark = await page.locator('.about-city').evaluate(node => getComputedStyle(node, '::before').content);
  state.cssFailures = cssFailures;
  await page.close();
  return state;
}

const desktop = await inspect({ width: 1440, height: 900 }, 'desktop');
const mobile = await inspect({ width: 390, height: 844 }, 'mobile');
await browser.close();
const passed = [desktop, mobile].every(item => item.heading === '我们的观点' && item.cards === 5 && item.cardWatermarks.every(mark => mark === '恒峰资本') && item.narrowWatermarkContained && item.activeNav?.includes('我们的观点') && !item.overflow && item.cssSheets > 0 && item.detailTitle === '黎明前的黑暗' && item.detailHasDisclosure && item.detailSections === 4 && item.detailHasImage && item.detailWatermarkContained && item.watermark === 'none' && item.cssFailures.length === 0);
console.log(JSON.stringify({ passed, desktop, mobile }, null, 2));
if (!passed) process.exitCode = 1;
