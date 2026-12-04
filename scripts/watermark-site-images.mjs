import { createRequire } from 'node:module';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { basename, join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const files = [
  'public/assets/city-dusk.webp',
];
const sourceDirectory = 'design/source-assets/unwatermarked';
await mkdir(sourceDirectory, { recursive: true });

const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage();

for (const output of files) {
  const source = join(sourceDirectory, basename(output));
  if (!existsSync(source)) await copyFile(output, source);
  const input = await readFile(source);
  const encoded = await page.evaluate(async dataUrl => {
    const image = new Image();
    image.src = dataUrl;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext('2d', { alpha: false });
    context.drawImage(image, 0, 0);
    const fontSize = Math.max(14, Math.min(30, Math.round(canvas.width / 58)));
    const stepX = Math.max(310, Math.round(canvas.width * .3));
    const stepY = Math.max(150, Math.round(canvas.height * .23));
    context.save();
    context.translate(canvas.width / 2, canvas.height / 2);
    context.rotate(-18 * Math.PI / 180);
    context.font = `600 ${fontSize}px Arial, sans-serif`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    for (let y = -canvas.height * 1.25; y <= canvas.height * 1.25; y += stepY) {
      for (let x = -canvas.width * 1.25; x <= canvas.width * 1.25; x += stepX) {
        context.lineWidth = 1;
        context.strokeStyle = 'rgba(3,16,37,.026)';
        context.fillStyle = 'rgba(255,255,255,.038)';
        context.strokeText('capital.ewalpha.cn', x, y);
        context.fillText('capital.ewalpha.cn', x, y);
      }
    }
    context.restore();
    return canvas.toDataURL('image/webp', .82).split(',')[1];
  }, `data:image/webp;base64,${input.toString('base64')}`);
  await writeFile(output, Buffer.from(encoded, 'base64'));
}

await browser.close();
