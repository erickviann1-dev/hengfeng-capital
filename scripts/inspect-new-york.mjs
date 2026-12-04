import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const sharp = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const files = [
  'C:/Users/魏来/Desktop/衡峰资本/_cgi-bin_mmwebwx-bin_webwxgetmsgimg__&MsgID=8037172429273985285&skey=@crypt_1d97e32f_b35458b46465d087f8db680515b9125a&mmweb_appid=wx_webfilehelper.jpg',
  'public/assets/city-new-york-v2.webp',
  'public/assets/city-new-york-mobile-v2.webp',
  'public/assets/city-dusk.webp',
];
console.log(JSON.stringify(await Promise.all(files.map(async file => ({ file, ...await sharp(file).metadata() }))), null, 2));
