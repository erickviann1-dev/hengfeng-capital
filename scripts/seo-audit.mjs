import fs from 'node:fs/promises';

const origin = new URL(process.argv[2] || 'https://hengfengcap.com').origin;
const seeds = [`${origin}/`, `${origin}/robots.txt`, `${origin}/sitemap.xml`];
const queue = [...seeds];
const queued = new Set(queue);
const results = [];
const brokenReferences = [];

const add = (value, source) => {
  try {
    const url = new URL(value, source);
    if (url.origin !== origin || !['http:', 'https:'].includes(url.protocol)) return;
    url.hash = '';
    if (!queued.has(url.href)) {
      queued.add(url.href);
      queue.push(url.href);
    }
  } catch {}
};

while (queue.length) {
  const url = queue.shift();
  let response;
  let body = '';
  try {
    response = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'Hengfeng-SEO-Audit/1.0' } });
    const type = response.headers.get('content-type') || '';
    if (type.includes('text/') || type.includes('xml') || type.includes('javascript')) body = await response.text();
    results.push({ url, status: response.status, finalUrl: response.url, type });
    if (response.status >= 400) continue;
    if (type.includes('html')) {
      for (const match of body.matchAll(/(?:href|src)=["']([^"'#]+)(?:#[^"']*)?["']/gi)) add(match[1], response.url);
      const canonical = body.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i)?.[1];
      if (canonical) add(canonical, response.url);
    } else if (type.includes('xml')) {
      for (const match of body.matchAll(/<loc>([^<]+)<\/loc>/gi)) add(match[1], response.url);
    }
  } catch (error) {
    results.push({ url, status: 0, error: String(error) });
  }
}

for (const item of results.filter(item => item.status >= 400 || item.status === 0)) brokenReferences.push(item);
const report = {
  origin,
  checkedAt: new Date().toISOString(),
  checked: results.length,
  statusCounts: Object.fromEntries([...new Set(results.map(item => item.status))].sort().map(status => [status, results.filter(item => item.status === status).length])),
  broken: brokenReferences,
  redirects: results.filter(item => item.finalUrl && item.finalUrl !== item.url),
  pages: results,
};
await fs.writeFile('design/seo-live-audit.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify({ checked: report.checked, statusCounts: report.statusCounts, broken: report.broken, redirects: report.redirects }, null, 2));
if (brokenReferences.length) process.exitCode = 2;
