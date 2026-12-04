import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const sharp=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const source='C:/Users/魏来/.codex/generated_images/01a1abdf-bf37-7360-a762-4c6126f9fe65/exec-7e4df2eb-7ddd-4b1b-a1ec-5c15bac3d85c.png';
fs.copyFileSync(source,'design/culture-workplace-v3.png');
await sharp(source).webp({quality:90}).toFile('public/assets/culture-workplace-v3.webp');
const p='src/ResponsibilityCulture.jsx';
fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace('/assets/institutional-purpose.webp','/assets/culture-workplace-v3.webp').replace('width="2000" height="1333"','width="1942" height="809"'));
