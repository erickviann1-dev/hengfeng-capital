import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const origin = process.argv[2] || 'http://127.0.0.1:4177';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
for (const width of [390, 320]) {
  const page = await browser.newPage({ viewport: { width, height: 844 }, deviceScaleFactor: 2 });
  await page.goto(`${origin}/zh/`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: '打开菜单' }).click();
  const details = await page.locator('.nav-trigger, .header .nav > .nav-link').evaluateAll(items => ({
    fontsReady: document.fonts.check('25px "Noto Serif SC"', '使命与责任'),
    rows: items.map(item => {
      const label = item.querySelector('span:first-child');
      const style = getComputedStyle(label);
      return { text: label?.textContent, fontFamily: style.fontFamily, fontStyle: style.fontStyle, fontSize: style.fontSize, lineHeight: style.lineHeight };
    })
  }));
  await page.screenshot({ path: `design/mobile-nav-font-${width}-before.png` });
  console.log(JSON.stringify({ width, ...details }));
  await page.close();
}
await browser.close();
