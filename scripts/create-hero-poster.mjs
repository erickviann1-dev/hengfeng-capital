import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const source = process.argv[2] || 'hengfeng-hero-hong-kong-central.mp4';
const output = process.argv[3] || 'public/assets/hero-poster-manhattan-v3.webp';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage();
await page.goto('http://127.0.0.1:4175/zh/', { waitUntil: 'domcontentloaded' });
await page.evaluate(file => {
  document.body.innerHTML = `<video muted playsinline src="/assets/${file}"></video>`;
}, source);
const video = page.locator('video');
await video.evaluate(node => new Promise((resolve, reject) => {
  node.addEventListener('loadedmetadata', resolve, { once: true });
  node.addEventListener('error', reject, { once: true });
  node.load();
}));
await video.evaluate(node => new Promise(resolve => {
  node.addEventListener('seeked', resolve, { once: true });
  node.currentTime = Math.min(1.25, Math.max(0, node.duration - .2));
}));
const poster = await video.evaluate(node => {
  const canvas = document.createElement('canvas');
  canvas.width = node.videoWidth;
  canvas.height = node.videoHeight;
  canvas.getContext('2d').drawImage(node, 0, 0);
  return canvas.toDataURL('image/webp', .82).split(',')[1];
});
await writeFile(output, Buffer.from(poster, 'base64'));
await browser.close();


