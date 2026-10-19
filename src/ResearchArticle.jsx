import React from 'react';
import { route, pageInfo } from './content';
import { researchArticles } from './researchContent';

function Arrow() { return <svg className="arrow" viewBox="0 0 32 16" aria-hidden="true"><path d="M0 8h29M23 2l6 6-6 6"/></svg>; }
export function ResearchArticle({ locale, page }) {
  const a = researchArticles[page];
  const t = (zh, en) => locale === 'zh' ? zh : en;
  const related = researchArticles[a.related];
  return <article className={`research-article research-article--${page}`}>
    <header className="research-hero">
      {a.image && <img className="research-hero-photo" src={`/assets/${a.image}`} alt="" width="2560" height="1439" fetchPriority="high"/>}
      <div className="research-hero-shade"/>
      <div className="wrap research-hero-content">
        <nav className="breadcrumbs" aria-label={t('面包屑导航', 'Breadcrumb')}><a href={route(locale)}>{t('首页', 'Home')}</a><span aria-hidden="true">/</span><a href={route(locale, a.parent)}>{pageInfo[a.parent][locale]}</a><span aria-hidden="true">/</span><span aria-current="page">{t('研究视角', 'Research')}</span></nav>
        <p className="eyebrow research-category">{a.category}</p>
        <h1>{a.title[locale]}</h1>
        <p className="research-hero-subtitle">{t(a.subtitle, 'HENGFENG CAPITAL / RESEARCH PERSPECTIVES')}</p>
        <span className="research-hero-rule"/>
        <p className="research-hero-caption">HENGFENG CAPITAL</p>
      </div>
    </header>
    <section className="research-opening"><div className="wrap research-two-column"><div><p className="eyebrow research-label">OUR PERSPECTIVE</p><h2>{a.thesis[locale].map(line => <span key={line}>{line}</span>)}</h2></div><p className="research-lead">{a.intro[locale]}</p></div></section>
    <section className="research-focus"><div className="wrap research-two-column"><div className="research-focus-heading"><p className="eyebrow research-label">RESEARCH FOCUS</p><h2>{t('研究着眼点', 'Areas of Focus')}</h2></div><div className="research-focus-list">{a.focus.map((f, i) => <section className="research-focus-row" key={f.en}><span className="research-focus-number">0{i + 1}</span><div><h3>{f[locale]}</h3>{locale === 'zh' && <p className="research-focus-en">{f.en}</p>}<p className="research-focus-copy">{f.text[locale]}</p></div></section>)}</div></div></section>
    <section className="research-judgment"><div className="wrap research-two-column"><div><p className="eyebrow research-label">INVESTMENT PERSPECTIVE</p><h2>{t('从研究，到判断', 'From Research to Judgment')}</h2></div><div><p>{a.perspective[locale]}</p>{a.citation && <aside className="research-citation"><p className="eyebrow">{t('研究来源 / 工作论文', 'SOURCE / WORKING PAPER')}</p><p>{a.citation.title}</p><span>{a.citation.author} · {a.citation.year} · SSRN</span><a href={a.citation.url} target="_blank" rel="noopener noreferrer">{t('原始论文', 'Original working paper')}<Arrow/></a></aside>}</div></div></section>
    <nav className="research-related wrap" aria-label={t('继续浏览', 'Continue exploring')}><a className="research-back" href={route(locale, a.parent)}><Arrow/>{t('返回', 'Back to ')}{pageInfo[a.parent][locale]}</a><a className="research-next" href={route(locale, a.related)}><span><small className="eyebrow">{t('继续探索', 'EXPLORE FURTHER')}</small><strong>{related.title[locale]}</strong></span><Arrow/></a></nav>
  </article>;
}
