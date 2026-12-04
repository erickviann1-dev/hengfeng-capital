import React, { useState } from 'react';
import { route } from './content';
import { viewArticles } from './viewsContent';
import { ViewsFilm } from './ViewsFilm';
import './views.css';

function renderParagraph(paragraph, className) {
  const parts = paragraph.split(/(\*\*[^*]+\*\*)/);
  return <p className={className} key={paragraph}>{parts.map((part, index) =>
    part.startsWith('**') ? <strong key={index}>{part.slice(2, -2)}</strong> : part
  )}</p>;
}

function cleanTakeaway(text) {
  return text.replace(/^当时判断：/, '').replace(/^View at the time: (.)/, (_, first) => first.toUpperCase());
}

export function ViewsPage({ locale, page }) {
  const t = (zh, en) => locale === 'zh' ? zh : en;
  const [filter, setFilter] = useState('all');
  const article = viewArticles.find(a => a.id === page);
  const topics = [...new Map(viewArticles.map(a => [a.topic.en, a.topic])).values()];
  const [lead, ...context] = article?.introduction?.[locale] ?? [];
  if (article) return <article className="views-detail">
    <header className="views-heading wrap"><nav className="breadcrumbs"><a href={route(locale)}>{t('首页','Home')}</a><span>/</span><a href={route(locale,'views')}>{t('我们的观点','Our Views')}</a></nav><p className="eyebrow">{article.topic[locale]}</p><h1>{article.title[locale]}</h1>{article.subtitle && <p className="views-article-subtitle">{article.subtitle[locale]}</p>}<p className="views-byline">{t('恒峰资本 · 研究观点','HENGFENG CAPITAL · RESEARCH PERSPECTIVE')}<span>—</span><time dateTime={article.dateISO || '2026-04'}>{article.detailDate?.[locale] || article.date[locale]}</time></p></header>
    {article.image && <figure className="views-hero wrap"><div className="views-hero-media"><img src={`/assets/${article.image}`} alt={article.imageAlt?.[locale] || ''} width="1536" height="1024"/><span>恒峰资本 HENGFENG CAPITAL</span></div></figure>}
    <div className="views-reading">
      <div className="views-opening">
        {lead && renderParagraph(lead, 'views-lead')}
        <aside className="views-thesis" aria-labelledby="views-thesis-title">
          <h2 id="views-thesis-title">{article.takeawayLabel?.[locale] ?? t('核心判断', 'Key Takeaway')}</h2>
          {renderParagraph(article.takeaway?.[locale] ?? cleanTakeaway(article.view[locale]))}
        </aside>
        {context.map(paragraph => renderParagraph(paragraph))}
      </div>
      {article.sections.map(section => (
        <section className="views-article-section" key={section.title.en}>
          <h2>{section.title[locale]}</h2>
          {section.paragraphs[locale].map(paragraph => renderParagraph(paragraph))}
        </section>
      ))}
      <p className="views-disclosure">{article.disclosure?.[locale] ?? t('本文仅供研究交流，不构成投资建议或收益承诺。', 'This material is for research discussion only and does not constitute investment advice or a promise of returns.')}</p>
      {!!article.sources?.length && <section className="views-sources" aria-labelledby="views-sources-title">
        <h2 id="views-sources-title">{t('主要数据来源', 'Data Sources')}</h2>
        <ol>{article.sources.map(({ title, href }) => <li key={href}><a href={href}>{title[locale]}</a></li>)}</ol>
        {article.relatedResearch && <p className="views-related"><a href={route(locale, article.relatedResearch)}>{t('阅读完整研究复盘', 'Read the full research review')}</a></p>}
      </section>}
      <a className="text-link" href={route(locale, 'views')}>{t('返回我们的观点', 'Back to Our Views')} <span aria-hidden="true">→</span></a>
    </div>
  </article>;
  return <section className="views-page">
    <header className="views-heading views-heading--film"><ViewsFilm/><div className="wrap views-heading-copy"><nav className="breadcrumbs"><a href={route(locale)}>{t('首页','Home')}</a><span>/</span><span>{t('我们的观点','Our Views')}</span></nav><p className="eyebrow">HENGFENG CAPITAL PERSPECTIVES</p><h1>{t('我们的观点','Our Views')}</h1><p className="views-intro">{t('在变化中辨识方向。','Perspective through change.')}</p><p className="views-description">{t('关于政策周期、全球资本与长期价值的独立观察。','Independent observations on policy cycles, global capital and long-term value.')}</p></div></header>
    <div className="wrap views-content"><div className="views-toolbar"><h2>{t('市场观点','Market Views')}</h2><div className="views-filters" aria-label={t('按主题筛选','Filter by topic')}><button type="button" aria-pressed={filter==='all'} onClick={()=>setFilter('all')}>{t('全部','All')}</button>{topics.map(topic=><button type="button" key={topic.en} aria-pressed={filter===topic.en} onClick={()=>setFilter(topic.en)}>{topic[locale]}</button>)}</div></div>
    <div className="views-grid">{viewArticles.filter(a=>filter==='all'||a.topic.en===filter).map(a=><article className="view-card" key={a.id}><a href={route(locale,a.id)}><div className="view-image"><img src={`/assets/${a.image}`} alt={a.imageAlt?.[locale] || ''} width="800" height="450" loading="lazy"/><span className="view-photo-mark">{t('恒峰资本','HENGFENG')}</span></div><p className="eyebrow">{a.topic[locale]}</p><h3>{a.title[locale]}</h3>{a.subtitle && <p className="view-card-subtitle">{a.subtitle[locale]}</p>}<p className="view-summary">{cleanTakeaway(a.view[locale])}</p><div className="view-card-bottom"><time dateTime={a.dateISO || '2026-04'}>{a.date[locale]}</time><svg className="view-card-arrow" viewBox="0 0 20 16" aria-hidden="true" focusable="false"><path d="M2 8h15m-5-5 5 5-5 5"/></svg></div></a></article>)}</div></div>
  </section>;
}
