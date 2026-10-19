import { build, createServer } from 'vite';
import fs from 'node:fs/promises';
import path from 'node:path';
import { allPages, pageInfo, descriptions, route } from '../src/content.js';
const origin = process.env.SITE_ORIGIN || 'https://hengfeng-capital.golden-hare-4307.chatgpt.site';
await build();
const template = await fs.readFile('dist/index.html', 'utf8');
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
try {
  const { render } = await server.ssrLoadModule('/src/render.jsx');
  for (const locale of ['zh', 'en']) for (const page of allPages) {
    const title = page === 'home' ? (locale === 'zh' ? '恒峰资本 HENGFENG CAPITAL | 洞察周期，笃行致远' : 'Hengfeng Capital | Insight Through Cycles') : `${pageInfo[page][locale]} | ${locale === 'zh' ? '恒峰资本 HENGFENG CAPITAL' : 'Hengfeng Capital'}`;
    const canonical = `${origin}${route(locale, page)}`;
    const metadata = `<link rel="canonical" href="${canonical}"/><link rel="alternate" hreflang="zh-CN" href="${origin}${route('zh', page)}"/><link rel="alternate" hreflang="en" href="${origin}${route('en', page)}"/><link rel="alternate" hreflang="x-default" href="${origin}${route('zh', page)}"/><meta property="og:type" content="website"/><meta property="og:title" content="${escape(title)}"/><meta property="og:description" content="${escape(descriptions[page][locale])}"/><meta property="og:url" content="${canonical}"/><meta property="og:image" content="${origin}/assets/mountains.webp"/>`;
    const html = template.replace('<html lang="zh-CN">', `<html lang="${locale === 'zh' ? 'zh-CN' : 'en'}">`).replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`).replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escape(descriptions[page][locale])}"/>`).replace('</head>', `${metadata}</head>`).replace('<div id="root"></div>', `<div id="root">${render({ locale, page })}</div>`);
    const directory = path.join('dist', route(locale, page));
    await fs.mkdir(directory, { recursive: true });
    await fs.writeFile(path.join(directory, 'index.html'), html);
    if (locale === 'zh' && page === 'home') await fs.writeFile('dist/index.html', html);
  }
  await fs.writeFile('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
  await fs.writeFile('dist/404.html', '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>页面未找到 | 恒峰资本</title><body style="margin:0;display:grid;place-content:center;min-height:100vh;background:#0B1B35;color:#F6F4EF;font-family:serif;text-align:center"><p style="color:#D4A96C">HENGFENG CAPITAL</p><h1>页面未找到 · Page not found</h1><p>请通过网站导航继续浏览。</p><a href="/zh/" style="color:#D4A96C">返回首页 · Return home →</a></body></html>');
  console.log(`Prerendered ${allPages.length * 2} bilingual pages, root homepage and 404. Preview indexing disabled.`);
} finally { await server.close(); }
