import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const project = path.resolve(import.meta.dirname, '..');
const release = path.resolve(project, '../hengfeng-capital-release-seo-20261112');
const oldName = 'index-BrXdjh-y.js';
const original = fs.readFileSync(path.join(release, 'assets', oldName), 'utf8');
let updated = original;
for (const device of ['desktop', 'mobile']) {
  const oldVideo = `hengfeng-${device}-loop-v3.mp4`;
  const newVideo = `hengfeng-${device}-loop-v4.mp4`;
  assert.equal(updated.split(oldVideo).length - 1, 1, `Expected exactly one ${device} reference`);
  updated = updated.replace(oldVideo, newVideo);
  const source = path.join(project, 'public/assets/video', newVideo);
  const target = path.join(release, 'assets/video', newVideo);
  assert.ok(fs.statSync(source).size > 1000000);
  fs.copyFileSync(source, target);
  assert.equal(createHash('sha256').update(fs.readFileSync(source)).digest('hex'),
    createHash('sha256').update(fs.readFileSync(target)).digest('hex'));
}
const hash = createHash('sha256').update(updated).digest('hex').slice(0, 12);
const newName = `index-hero-v4-${hash}.js`;
fs.writeFileSync(path.join(release, 'assets', newName), updated);
let count = 0;
function visit(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === '.git') continue;
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) visit(filename);
    else if (entry.name.endsWith('.html')) {
      const html = fs.readFileSync(filename, 'utf8');
      if (html.includes(`/assets/${oldName}`)) {
        fs.writeFileSync(filename, html.replaceAll(`/assets/${oldName}`, `/assets/${newName}`));
        count++;
      }
    }
  }
}
visit(release);
assert.ok(count >= 34, 'Expected bilingual prerendered pages');
assert.ok(fs.readFileSync(path.join(release, 'index.html'), 'utf8').includes(newName));
console.log(JSON.stringify({ release, newName, htmlPagesUpdated: count, preservedOriginalVideos: true }));
