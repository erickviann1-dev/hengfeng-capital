import React from 'react';
import { route, pageInfo } from './content';
import { researchArticles } from './researchContent';
import { QuantResearchShowcase } from './QuantResearchShowcase';
import { MacroResearchShowcase } from './MacroResearchShowcase';

function Arrow() { return <svg className="arrow" viewBox="0 0 32 16" aria-hidden="true"><path d="M0 8h29M23 2l6 6-6 6"/></svg>; }
export function ResearchArticle({ locale, page }) {
  const a = researchArticles[page];
  const t = (zh, en) => locale === 'zh' ? zh : en;
  const related = researchArticles[a.related];
  return <article className={`research-article research-article--${page} editorial-article`}>
    <header className="article-heading article-container">
      <nav className="breadcrumbs" aria-label={t('面包屑导航', 'Breadcrumb')}><a href={route(locale)}>{t('首页', 'Home')}</a><span aria-hidden="true">/</span><a href={route(locale, a.parent)}>{pageInfo[a.parent][locale]}</a><span aria-hidden="true">/</span><span aria-current="page">{t('研究视角', 'Research')}</span></nav>
      <p className="article-category"><span>{a.topic[locale]}</span><span aria-hidden="true">/</span><span>{a.type[locale]}</span></p>
      <h1>{a.title[locale]}</h1>
      {locale === 'zh' && <p className="article-subtitle" lang="en">{a.subtitle}</p>}
      <p className="article-deck">{a.intro[locale]}</p>
    </header>
    <div className="article-container article-body">
      {a.thesis && <section className="article-thesis"><p className="eyebrow">OUR PERSPECTIVE</p><h2>{a.thesis[locale]}</h2><p>{a.thesisBody[locale]}</p></section>}
    </div>
    {page === 'quant' && <div className="qrs-band"><QuantResearchShowcase locale={locale} /></div>}
    {page === 'macro' && <div className="mrs-band"><MacroResearchShowcase locale={locale} /></div>}
    <div className="article-container article-body">
      <section className="article-focus" aria-labelledby="article-focus-title"><h2 id="article-focus-title">{t(a.judgmentRecord ? '数据与研究复盘' : '研究重点', a.judgmentRecord ? 'Evidence and Review' : 'Research Focus')}</h2><div>{a.focus.map(f => <section className="article-focus-item" key={f.en}>
        <h3>{f[locale]}</h3>
        <p>{f.text[locale]}</p>
        {f.sources && <ul className="article-evidence" aria-label={t('数据来源', 'Sources')}>
          {f.sources.map(source => <li key={source.href}><a href={source.href}>{source[locale]}</a></li>)}
        </ul>}
      </section>)}</div></section>
      <section className="article-perspective"><h2>{a.perspectiveTitle?.[locale] || t('评估边界', 'Assessment & Limitations')}</h2><p>{a.perspective[locale]}</p></section>
      {a.judgmentRecord && <section className="article-perspective"><h2>{t('我们的观点', 'Our Views')}</h2><p>{t('阅读政策周期、人民币与跨市场定价的专题观察。', 'Explore our perspectives on policy cycles, the RMB and cross-market pricing.')}</p><a className="text-link" href={route(locale, 'views')}>{t('浏览市场观点', 'Explore market views')}<Arrow/></a></section>}
    </div>
    <nav className="research-related article-container" aria-label={t('继续浏览', 'Continue exploring')}><a className="research-back" href={route(locale, a.parent)}><Arrow/>{t('返回', 'Back to ')}{pageInfo[a.parent][locale]}</a><a className="research-next" href={route(locale, a.related)}><span><small className="eyebrow">{t('继续探索', 'EXPLORE FURTHER')}</small><strong>{related.title[locale]}</strong></span><Arrow/></a></nav>
  </article>;
}
