import { build, createServer } from 'vite';
import fs from 'node:fs/promises';
import path from 'node:path';
import { allPages, pageInfo, descriptions, route } from '../src/content.js';
const isPublic = process.argv.includes('--public');
const origin = new URL(process.env.SITE_ORIGIN || (isPublic ? 'https://hengfengcap.com' : 'https://hengfeng-capital.golden-hare-4307.chatgpt.site')).origin;
await build({ configLoader: 'native' });
const publicRobots = 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
const siteName = '恒峰资本';
const englishSiteName = 'Hengfeng Capital';
const chineseHomeTitle = `${siteName}｜全球宏观与量化权益研究`;
const template = (await fs.readFile('dist/index.html', 'utf8')).replace('content="noindex,nofollow"', `content="${isPublic ? publicRobots : 'noindex,nofollow'}"`);
const server = await createServer({ configLoader: 'native', server: { middlewareMode: true }, appType: 'custom' });
const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const sitelinkPillars = {
  zh: [
    { name: '关于恒峰', description: '机构定位、全球研究视野、致长期同行者与投研团队。', url: `${origin}/zh/about/` },
    { name: '投资策略', description: '全球宏观与量化权益核心研究能力、多策略覆盖与风险管理。', url: `${origin}/zh/strategies/` },
    { name: '研究观点', description: '对财政主导、美元流动性、汇率机制与产业周期的深度研究。', url: `${origin}/zh/views/` },
    { name: '加入我们', description: '北京、香港与纽约开放岗位及独立保密在线申请通道。', url: `${origin}/zh/open-roles/` },
  ],
  en: [
    { name: 'About Hengfeng', description: 'Firm positioning, global research footprint and leadership.', url: `${origin}/en/about/` },
    { name: 'Investment Strategies', description: 'Global macro, quantitative equity and portfolio risk architecture.', url: `${origin}/en/strategies/` },
    { name: 'Insights', description: 'Independent perspectives on fiscal regimes, dollar liquidity and cycles.', url: `${origin}/en/views/` },
    { name: 'Open Roles', description: 'Careers across Beijing, Hong Kong and New York.', url: `${origin}/en/open-roles/` },
  ],
};

function buildBreadcrumbs(locale, page, canonical) {
  if (page === 'home') return null;
  const items = [
    { '@type': 'ListItem', position: 1, name: locale === 'zh' ? siteName : englishSiteName, item: `${origin}/${locale}/` },
  ];
  if (page === 'open-roles' || page === 'apply') {
    items.push({ '@type': 'ListItem', position: 2, name: pageInfo.culture[locale], item: `${origin}/${locale}/culture/` });
    if (page === 'apply') {
      items.push({ '@type': 'ListItem', position: 3, name: pageInfo['open-roles'][locale], item: `${origin}/${locale}/open-roles/` });
      items.push({ '@type': 'ListItem', position: 4, name: pageInfo.apply[locale], item: canonical });
    } else {
      items.push({ '@type': 'ListItem', position: 3, name: pageInfo['open-roles'][locale], item: canonical });
    }
  } else if (['macro', 'quant', 'liquidity'].includes(page)) {
    items.push({ '@type': 'ListItem', position: 2, name: pageInfo.strategies[locale], item: `${origin}/${locale}/strategies/` });
    items.push({ '@type': 'ListItem', position: 3, name: pageInfo[page][locale], item: canonical });
  } else if (page.startsWith('view-')) {
    items.push({ '@type': 'ListItem', position: 2, name: pageInfo.views[locale], item: `${origin}/${locale}/views/` });
    items.push({ '@type': 'ListItem', position: 3, name: pageInfo[page][locale], item: canonical });
  } else {
    items.push({ '@type': 'ListItem', position: 2, name: pageInfo[page][locale], item: canonical });
  }
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonical}#breadcrumb`,
    itemListElement: items,
  };
}

try {
  const { render } = await server.ssrLoadModule('/src/render.jsx');
  for (const locale of ['zh', 'en']) for (const page of allPages) {
    const title = page === 'home'
      ? (locale === 'zh' ? chineseHomeTitle : `${englishSiteName} | Global Macro & Quantitative Research`)
      : `${pageInfo[page][locale]} | ${locale === 'zh' ? siteName : englishSiteName}`;
    const canonical = `${origin}${route(locale, page)}`;
    const graph = [
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: siteName,
        alternateName: [englishSiteName, '恒峰资本 HENGFENG CAPITAL'],
        url: `${origin}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${origin}/assets/logo-icon-512.png`,
          width: 512,
          height: 512,
        },
        image: `${origin}/assets/logo-icon-512.png`,
        description: descriptions.home[locale],
        email: 'contact@hengfengcap.com',
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'institutional enquiries',
            email: 'contact@hengfengcap.com',
            availableLanguage: ['zh-CN', 'en'],
          },
          {
            '@type': 'ContactPoint',
            contactType: 'investor relations',
            email: 'ir@hengfengcap.com',
            availableLanguage: ['zh-CN', 'en'],
          },
        ],
        knowsAbout: ['全球宏观研究', '量化权益研究', '政策周期', '资本流动', '资产定价', '风险管理'],
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: `${origin}/`,
        name: siteName,
        alternateName: [englishSiteName, 'hengfengcap.com'],
        inLanguage: ['zh-CN', 'en'],
        publisher: { '@id': `${origin}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: title,
        description: descriptions[page][locale],
        inLanguage: locale === 'zh' ? 'zh-CN' : 'en',
        isPartOf: { '@id': `${origin}/#website` },
        about: { '@id': `${origin}/#organization` },
      },
    ];

    if (page === 'home') {
      graph.push({
        '@type': 'ItemList',
        '@id': `${origin}/#primary-navigation`,
        name: locale === 'zh' ? '恒峰资本核心栏目' : 'Hengfeng Capital Primary Sections',
        itemListElement: sitelinkPillars[locale].map((item, idx) => ({
          '@type': 'SiteNavigationElement',
          position: idx + 1,
          name: item.name,
          description: item.description,
          url: item.url,
        })),
      });
    } else {
      const breadcrumb = buildBreadcrumbs(locale, page, canonical);
      if (breadcrumb) graph.push(breadcrumb);
    }

    const structuredData = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
    const metadata = `<link rel="canonical" href="${canonical}"/><link rel="alternate" hreflang="zh-CN" href="${origin}${route('zh', page)}"/><link rel="alternate" hreflang="en" href="${origin}${route('en', page)}"/><link rel="alternate" hreflang="x-default" href="${origin}${route('zh', page)}"/><meta name="googlebot" content="${isPublic ? publicRobots : 'noindex,nofollow'}"/><meta property="og:type" content="website"/><meta property="og:site_name" content="${locale === 'zh' ? siteName : englishSiteName}"/><meta property="og:locale" content="${locale === 'zh' ? 'zh_CN' : 'en_US'}"/><meta property="og:title" content="${escape(title)}"/><meta property="og:description" content="${escape(descriptions[page][locale])}"/><meta property="og:url" content="${canonical}"/><meta property="og:image" content="${origin}/assets/logo-icon-512.png"/><meta name="twitter:card" content="summary"/><meta name="twitter:title" content="${escape(title)}"/><meta name="twitter:description" content="${escape(descriptions[page][locale])}"/><meta name="twitter:image" content="${origin}/assets/logo-icon-512.png"/><script type="application/ld+json">${structuredData}</script>`;
    const html = template.replace('<html lang="zh-CN">', `<html lang="${locale === 'zh' ? 'zh-CN' : 'en'}">`).replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`).replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escape(descriptions[page][locale])}"/>`).replace('</head>', `${metadata}</head>`).replace('<div id="root"></div>', `<div id="root">${render({ locale, page })}</div>`);
    const directory = path.join('dist', route(locale, page));
    await fs.mkdir(directory, { recursive: true });
    await fs.writeFile(path.join(directory, 'index.html'), html);
    if (locale === 'zh' && page === 'home') await fs.writeFile('dist/index.html', html);
  }
  await fs.writeFile('dist/robots.txt', isPublic ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
  if (isPublic) {
    const lastModified = new Date().toISOString().slice(0, 10);
    const rootEntry = `  <url>\n    <loc>${origin}/</loc>\n    <lastmod>${lastModified}</lastmod>\n    <priority>1.0</priority>\n    <xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}/zh/"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${origin}/en/"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/zh/"/>\n  </url>`;
    const priorityOf = page => (page === 'home' ? '1.0' : ['about', 'strategies', 'views', 'open-roles', 'culture'].includes(page) ? '0.9' : '0.7');
    const urls = [rootEntry, ...['zh', 'en'].flatMap(locale => allPages.map(page => `  <url>\n    <loc>${origin}${route(locale, page)}</loc>\n    <lastmod>${lastModified}</lastmod>\n    <priority>${priorityOf(page)}</priority>\n    <xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}${route('zh', page)}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${origin}${route('en', page)}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${route('zh', page)}"/>\n  </url>`))];
    await fs.writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
  }
  for (const [legacyPath, page] of Object.entries({ 'usdcny-tracker': 'macro', 'bean-model': 'quant', 'research-desk': 'philosophy' })) {
    const destination = route('zh', page);
    const directory = path.join('dist', legacyPath);
    await fs.mkdir(directory, { recursive: true });
    await fs.writeFile(path.join(directory, 'index.html'), `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url=${destination}"><link rel="canonical" href="${origin}${destination}"><title>${pageInfo[page].zh} | 恒峰资本</title></head><body><a href="${destination}">继续浏览恒峰资本 · Continue to Hengfeng Capital</a><script>window.location.replace(${JSON.stringify(destination)} + window.location.hash);</script></body></html>`);
  }
  // Preserve language-less URLs that may have been shared or indexed before the
  // bilingual URL structure was introduced. These pages point crawlers and users
  // to the Chinese canonical route instead of becoming soft or hard 404s.
  for (const page of allPages.filter(page => page !== 'home')) {
    const destination = route('zh', page);
    const legacyPath = destination.replace(/^\/zh\//, '');
    const directory = path.join('dist', legacyPath);
    await fs.mkdir(directory, { recursive: true });
    await fs.writeFile(path.join(directory, 'index.html'), `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url=${destination}"><link rel="canonical" href="${origin}${destination}"><title>${pageInfo[page].zh} | 恒峰资本</title></head><body><a href="${destination}">继续浏览恒峰资本 · Continue to Hengfeng Capital</a><script>window.location.replace(${JSON.stringify(destination)} + window.location.search + window.location.hash);</script></body></html>`);
  }
  await fs.writeFile('dist/404.html', `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex,follow"><meta name="googlebot" content="noindex,follow"><link rel="canonical" href="${origin}/zh/"><title>页面未找到 | 恒峰资本</title></head><body style="margin:0;display:grid;place-content:center;min-height:100vh;background:#0B1B35;color:#F6F4EF;font-family:serif;text-align:center"><p style="color:#D4A96C">HENGFENG CAPITAL</p><h1>页面未找到 · Page not found</h1><p>请通过网站导航继续浏览。</p><a href="/zh/" style="color:#D4A96C">返回首页 · Return home →</a></body></html>`);
  console.log(`Prerendered ${allPages.length * 2} bilingual pages, root homepage, legacy links and 404. ${isPublic ? `Public domain: ${origin}; sitemap enabled.` : 'Preview indexing disabled.'}`);
} finally { await server.close(); }
