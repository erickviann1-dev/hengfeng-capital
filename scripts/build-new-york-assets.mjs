import { createRequire } from 'node:module';
import { stat } from 'node:fs/promises';

const require = createRequire(import.meta.url);
const sharp = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const source = 'C:/Users/魏来/Desktop/衡峰资本/_cgi-bin_mmwebwx-bin_webwxgetmsgimg__&MsgID=8037172429273985285&skey=@crypt_1d97e32f_b35458b46465d087f8db680515b9125a&mmweb_appid=wx_webfilehelper.jpg';

async function create(width, destination, quality) {
  await sharp(source)
    .rotate()
    .resize({ width, withoutEnlargement: true, fit: 'inside' })
    .sharpen({ sigma: .55, m1: .4, m2: .15 })
    .webp({ quality, smartSubsample: true, effort: 6 })
    .toFile(destination);
  const metadata = await sharp(destination).metadata();
  const file = await stat(destination);
  console.log(`${destination}: ${metadata.width}x${metadata.height}, ${file.size} bytes`);
}

await create(3840, 'public/assets/city-new-york-v3.webp', 92);
await create(1920, 'public/assets/city-new-york-mobile-v3.webp', 91);
