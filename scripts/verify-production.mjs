import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { allPages, route } from '../src/content.js';
import { handleContact } from '../server/contact-handler.js';

const distDir = path.resolve('dist');
const origin = (process.env.SITE_ORIGIN || 'https://hengfengcap.com').replace(/\/$/, '');

// 1. Domain, GitHub Pages & search verification files
const cname = fs.readFileSync(path.join(distDir, 'CNAME'), 'utf8').trim();
assert.equal(cname, 'hengfengcap.com', `Unexpected CNAME: ${cname}`);
assert(fs.existsSync(path.join(distDir, '.nojekyll')), 'Missing dist/.nojekyll');
assert(fs.existsSync(path.join(distDir, 'baidu_verify_codeva-mpVrmhlL8D.html')), 'Missing Baidu verification file');
assert(fs.existsSync(path.join(distDir, 'favicon.ico')), 'Missing dist/favicon.ico');
assert(fs.existsSync(path.join(distDir, '404.html')), 'Missing dist/404.html');
assert(fs.existsSync(path.join(distDir, 'robots.txt')), 'Missing dist/robots.txt');
assert(fs.existsSync(path.join(distDir, 'sitemap.xml')), 'Missing dist/sitemap.xml');

const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
assert(robots.includes('Allow: /') && robots.includes(`Sitemap: ${origin}/sitemap.xml`), 'Invalid robots.txt for public build');

// 2. Prerendered bilingual pages, metadata, and copy hygiene
const docs = new Map();
let links = 0;
let assets = 0;

for (const locale of ['zh', 'en']) {
  for (const page of allPages) {
    const url = route(locale, page);
    const file = path.join(distDir, url, 'index.html');
    assert(fs.existsSync(file), `Missing prerendered page: ${url}`);
    const html = fs.readFileSync(file, 'utf8');
    assert(html.length > 1500, `Prerendered page unexpectedly short: ${url}`);
    assert(!html.includes('noindex,nofollow'), `Indexing disabled on public page: ${url}`);
    assert(!html.includes('content="undefined"'), `Missing meta description on: ${url}`);
    assert(html.includes(`href="${origin}${url}"`), `Missing canonical link on: ${url}`);
    assert(!html.includes('本地预览：'), `Local preview copy leaked into: ${url}`);
    assert(!html.includes('Saved in this local preview'), `Local preview English copy leaked into: ${url}`);
    docs.set(url, html);
  }
}

// 3. Internal links, anchor IDs, and referenced image/media assets
for (const [url, html] of docs) {
  for (const m of html.matchAll(/href="(\/(?:zh|en)\/[^"?#]*)(?:\?[^"#]*)?(?:#([^" ]+))?"/g)) {
    const dest = docs.get(m[1]);
    assert(dest, `${url}: broken internal link ${m[1]}`);
    if (m[2]) assert(dest.includes(`id="${m[2]}"`), `${url}: missing anchor ${m[1]}#${m[2]}`);
    links++;
  }
  for (const m of html.matchAll(/(?:src|href)="(\/assets\/[^"\s]+)"/g)) {
    assert(fs.existsSync(path.join(distDir, m[1])), `${url}: missing asset ${m[1]}`);
    assets++;
  }
}

// 4. CSS assets & hero videos
const assetEntries = fs.readdirSync(path.join(distDir, 'assets'));
const cssName = assetEntries.find(x => /^index-.*\.css$/.test(x));
assert(cssName, 'Missing built CSS bundle in dist/assets');
const css = fs.readFileSync(path.join(distDir, 'assets', cssName), 'utf8');
for (const m of css.matchAll(/url\(['"]?(\/assets\/[^)'"\s]+)['"]?\)/g)) {
  assert(fs.existsSync(path.join(distDir, m[1])), `Missing CSS asset ${m[1]}`);
  assets++;
}

for (const video of ['hengfeng-desktop-loop-v4.mp4', 'hengfeng-mobile-loop-v4.mp4']) {
  const full = path.join(distDir, 'assets', 'video', video);
  assert(fs.existsSync(full), `Missing hero video ${video}`);
  assert(fs.statSync(full).size > 1_000_000, `Hero video unexpectedly small: ${video}`);
}

// 5. Sitemap coverage & key route markers
const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
for (const url of docs.keys()) {
  assert(sitemap.includes(`<loc>${origin}${url}</loc>`), `Sitemap missing URL: ${url}`);
}
for (const locale of ['zh', 'en']) {
  assert(docs.get(`/${locale}/culture/`).includes(`/${locale}/open-roles/`), `Missing open-roles CTA on /${locale}/culture/`);
  assert(docs.get(`/${locale}/open-roles/`).includes(`/${locale}/apply/`), `Missing apply CTA on /${locale}/open-roles/`);
  assert(docs.has(`/${locale}/apply/`), `Missing dedicated apply page /${locale}/apply/`);
}

// 6. Production contact API payload compatibility
let formCases = 0;
for (const locale of ['zh', 'en']) {
  for (const topic of ['institutional', 'careers', 'other']) {
    let stored;
    const prefix = `[Topic: ${topic}]\n`;
    const inquiry = prefix + 'x'.repeat(500 - prefix.length);
    const res = await handleContact(
      new Request('https://local.example/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: crypto.randomUUID(),
          name: 'Release QA',
          email: 'qa@example.com',
          inquiry,
          locale,
        }),
      }),
      async record => { stored = record; }
    );
    assert.equal(res.status, 201, `Contact handler rejected ${locale}/${topic}`);
    assert.equal(stored.inquiry.length, 500);
    formCases++;
  }
}

console.log(JSON.stringify({
  origin,
  cname,
  pages: docs.size,
  internalLinks: links,
  assetReferences: assets,
  formCompatibilityCases: formCases,
  result: 'passed',
}));
