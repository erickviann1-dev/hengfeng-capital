import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const images = [
  ['design/source-assets/raw/global-macro-port.jpg', 'image/jpeg', 'public/assets/global-macro-port.webp', .76, false],
  ['design/source-assets/raw/quantitative-research.jpg', 'image/jpeg', 'public/assets/quantitative-research.webp', .78, false],
  ['design/source-assets/raw/institutional-purpose.jpg', 'image/jpeg', 'public/assets/institutional-purpose.webp', .78, false],
  ['design/source-assets/raw/logo-mark.png', 'image/png', 'public/assets/logo-mark.webp', .88, true],
];

const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage();

for (const [source, mime, output, quality, alpha] of images) {
  const input = await readFile(source);
  const encoded = await page.evaluate(async ({ dataUrl, quality, alpha }) => {
    const image = new Image();
    image.src = dataUrl;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    canvas.getContext('2d', { alpha }).drawImage(image, 0, 0);
    return canvas.toDataURL('image/webp', quality).split(',')[1];
  }, { dataUrl: `data:${mime};base64,${input.toString('base64')}`, quality, alpha });
  await writeFile(output, Buffer.from(encoded, 'base64'));
}

await browser.close();
