import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const sharp = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
await sharp('public/assets/mountains.png').webp({ quality: 85, effort: 6 }).toFile('public/assets/mountains.webp');
await fs.mkdir('public/assets/fonts', { recursive: true });
await fs.mkdir('.tools/fonts', { recursive: true });
for (const [family, filename] of [['Noto Serif SC','noto-serif-sc'],['Cormorant Garamond','cormorant-garamond']]) {
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@400&display=swap`;
  const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`Font CSS: ${response.status}`);
  const css = await response.text();
  const fileUrl = css.match(/url\((https:[^)]+)\)/)?.[1];
  if (!fileUrl) throw new Error(`Font URL missing for ${family}`);
  const font = await fetch(fileUrl, { signal: AbortSignal.timeout(30000) });
  if (!font.ok) throw new Error(`Font download: ${font.status}`);
  const bytes = Buffer.from(await font.arrayBuffer());
  await fs.writeFile(`.tools/fonts/${filename}.font`, bytes);
  await fs.writeFile(`public/assets/fonts/${filename}.woff2`, bytes);
  console.log(`${family}: ${bytes.length} bytes, downloaded from Google Fonts`);
}
console.log('Landscape optimized; fonts self-hosted. Logo source pixels unchanged.');
