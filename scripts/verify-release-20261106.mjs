import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const base = path.resolve('../hengfeng-capital-pages-20261019');
const files = JSON.parse(fs.readFileSync('design/release-manifest-20261106.json'));
for (const { file } of files) {
  if (!fs.readFileSync(path.join('dist', file)).equals(fs.readFileSync(path.join(base, file)))) throw new Error(`Release copy mismatch: ${file}`);
}
const previous = execFileSync('git', ['-c', `safe.directory=${base.replaceAll('\\', '/')}`, 'show', 'HEAD:zh/index.html'], { cwd: base, encoding: 'utf8', maxBuffer: 4e6 });
const next = fs.readFileSync(path.join(base, 'zh/index.html'), 'utf8');
const hero = html => html.match(/<section class="hero"[\s\S]*?<\/section>/)?.[0];
if (!hero(next) || hero(previous) !== hero(next)) throw new Error('Homepage hero changed');
for (const { file } of files.filter(entry => entry.file.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(base, file), 'utf8');
  for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"?#]+)(?:[?#][^"]*)?"/g)) {
    if (!fs.existsSync(path.join(base, match[1]))) throw new Error(`Missing asset ${match[1]} in ${file}`);
  }
  if (html.includes('noindex,nofollow')) throw new Error(`Preview robots in ${file}`);
}
console.log(JSON.stringify({ matchingReleaseFiles: files.length, homepageHeroUnchanged: true, referencedAssetsPresent: true, publicIndexingEnabled: true }));
