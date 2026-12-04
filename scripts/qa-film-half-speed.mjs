import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const origin = process.argv[2] || 'http://127.0.0.1:4198';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(`${origin}/zh/views/?release=half-speed`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => { const v = document.querySelector('.views-film video'); return v && v.playbackRate === 1 && !v.paused && v.currentTime > .2; }, null, { timeout: 45000 });
    const result = await page.locator('.views-film video').evaluate(v => ({ rate: v.playbackRate, muted: v.muted, loop: v.loop, controls: v.controls, source: v.currentSrc }));
    if (result.rate !== 1 || !result.muted || !result.loop || result.controls || !result.source.endsWith('-v5.mp4')) throw Error('Invalid film state');
    await page.locator('.views-heading--film').screenshot({path:`design/penguin-${origin.includes('127.0.0.1') ? 'local' : 'live'}-${width}.png`});
    console.log(JSON.stringify({ origin, width, ...result }));
    await page.close();
  }
} finally { await browser.close(); }
