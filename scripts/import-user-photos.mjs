import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const sharp = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const files = await fs.readdir('..');
for (const [id, filename, width] of [['8037172429273985285', 'city-dusk', 2560], ['4728574560373746233', 'deer-study', 2326]]) {
  const source = files.find(name => name.includes(id) && name.endsWith('.jpg'));
  if (!source) throw new Error(`Missing source photograph for ${filename}`);
  const destination = `public/assets/${filename}.webp`;
  await sharp(path.join('..', source)).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 88, effort: 6 }).toFile(destination);
  console.log(`${destination}: ${(await fs.stat(destination)).size} bytes`);
}
