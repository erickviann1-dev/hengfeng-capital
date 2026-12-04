import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const file = process.argv[2] || 'hengfeng-hero-quant-candidate.mp4';
const label = process.argv[3] || 'quant-candidate';
await page.setContent(`<style>*{box-sizing:border-box}html,body{margin:0;background:#07162e}video{width:1280px;height:720px;object-fit:cover}</style><video muted playsinline src="http://127.0.0.1:4175/assets/${file}"></video>`);
const video = page.locator('video');
await video.evaluate(node => new Promise((resolve, reject) => { node.addEventListener('loadedmetadata', resolve, { once:true }); node.addEventListener('error', reject, { once:true }); node.load(); }));
for (const second of [2, 7, 14]) {
  await video.evaluate((node, time) => new Promise(resolve => { node.addEventListener('seeked', resolve, { once:true }); node.currentTime = time; }), second);
  await page.screenshot({ path: `design/${label}-${second}.png` });
}
await browser.close();
