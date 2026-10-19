import React from 'react';
import { pageInfo, route, strategies, researchPortfolio, researchEmail } from './content';

const copy = locale => (zh, en) => locale === 'zh' ? zh : en;
function Arrow() { return <svg className="arrow" viewBox="0 0 32 16" aria-hidden="true"><path d="M0 8h29M23 2l6 6-6 6"/></svg>; }
function Link({ href, children, external = false }) { return <a className="text-link" href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>{children}<Arrow/></a>; }
function PageTitle({ locale, page, subtitle, description }) {
  const t = copy(locale);
  return <section className="inner-hero institutional-title"><div className="wrap"><nav className="breadcrumbs" aria-label={t('面包屑导航', 'Breadcrumb')}><a href={route(locale)}>{t('首页', 'Home')}</a><span aria-hidden="true">/</span><span aria-current="page">{pageInfo[page][locale]}</span></nav><h1>{pageInfo[page][locale]}</h1><p className="english">{subtitle}</p><p className="inner-deck">{description}</p></div></section>;
}
function Next({ locale, page, title }) { const t = copy(locale); return <section className="inner-next"><div className="wrap"><p>{title}</p><Link href={route(locale, page)}>{t('了解', 'Explore ')}{pageInfo[page][locale]}</Link></div></section>; }

export function InstitutionalAbout({ locale }) {
  const t = copy(locale);
  const focus = [
    [t('宏观与汇率', 'Macro & FX'), t('政策周期、利率结构与跨市场定价。', 'Policy cycles, rate structures and cross-market pricing.')],
    [t('量化权益', 'Quantitative Equity'), t('系统化研究、市场状态与信号验证。', 'Systematic research, market regimes and signal validation.')],
    [t('风险与执行', 'Risk & Implementation'), t('风险暴露、流动性与执行纪律。', 'Risk exposure, liquidity and execution discipline.')],
  ];
  return <><PageTitle locale={locale} page="about" subtitle={t('About Hengfeng Capital', 'An independent perspective')} description={t('全球视野，研究驱动，长期纪律。', 'A global perspective. A research foundation. Enduring discipline.')}/><section className="section"><div className="wrap editorial-grid institutional-intro"><div><p className="section-kicker eyebrow gold">HENGFENG CAPITAL</p><h2 className="section-title">{t('在全球市场中，', 'A global context.')}<br/>{t('建立独立判断。', 'An independent view.')}</h2><p className="section-subtitle">Independent thought.<br/>A long-term perspective.</p></div><div className="editorial-body"><p>{t('恒峰资本关注全球宏观与量化投资，重视政策周期、资本流动与市场定价之间的联系。', 'Hengfeng Capital focuses on global macro and quantitative investment, with an emphasis on the relationship between policy cycles, capital flows and market pricing.')}</p><p>{t('我们以独立研究形成判断，将数据验证、风险约束与投资纪律贯穿于决策之中。', 'Independent research informs our judgment. Data validation, risk constraints and investment discipline underpin our approach.')}</p><img className="editorial-image" src="/assets/city-dusk.webp" alt={t('暮色中的全球城市天际线，品牌意象摄影', 'A city skyline at dusk, an illustrative brand photograph')} width="2560" height="1439" loading="lazy"/></div></div></section><section className="section philosophy-band"><div className="wrap editorial-grid"><div><p className="section-kicker eyebrow gold">OUR FOCUS</p><h2 className="section-title">{t('研究的深度，', 'Depth of research.')}<br/>{t('判断的尺度。', 'Clarity of judgment.')}</h2></div><div className="institutional-focus">{focus.map(([title, description], i) => <article key={title}><span className="number">0{i + 1}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></div></section><Next locale={locale} page="strategies" title={t('从全球视野，到独立判断。', 'From global perspective to independent judgment.')}/></>;
}

export function InstitutionalStrategies({ locale }) {
  const t = copy(locale);
  return <><PageTitle locale={locale} page="strategies" subtitle={t('Investment Strategies', 'Research & investment focus')} description={t('全球宏观 · 量化权益 · 风险管理', 'Global macro · Quantitative equity · Risk management')}/><section className="section"><div className="wrap"><p className="section-kicker eyebrow gold">INVESTMENT FOCUS</p><nav className="strategy-jump" aria-label={t('策略方向', 'Strategy focus')}>{strategies.map(s => <a href={`#${s.id}`} key={s.id}>{s.en}<span aria-hidden="true">↓</span></a>)}</nav>{strategies.map((s, i) => <article className="strategy-detail institutional-strategy" id={s.id} key={s.id}><span className="number">0{i + 1}</span><div><h2>{s.en}</h2><h3>{t(s.zh, ['Rates, currencies & relative value', 'Systematic equity research', 'Risk & implementation'][i])}</h3></div><div><p>{s.description[locale]}</p><div className="tags">{s.tags[locale].map(tag => <span key={tag}>{tag}</span>)}</div>{s.researchUrl && <Link href={s.researchUrl} external>{t('相关独立研究', 'Related independent research')}</Link>}</div></article>)}</div></section><Next locale={locale} page="philosophy" title={t('研究为基础，纪律为准则。', 'Research as a foundation. Discipline as a constant.')}/></>;
}

function ResearchSelection({ locale }) {
  const t = copy(locale);
  return <section className="section research-selection" id="selected-research"><div className="wrap"><div className="research-section-head"><div><p className="section-kicker eyebrow gold">SELECTED INDEPENDENT RESEARCH</p><h2 className="section-title">{t('研究视角', 'Research Perspectives')}</h2></div><span className="research-attribution">ERICK WEI / SELECTED WORK</span></div><div className="research-ledger">{researchPortfolio.map((item, i) => <a className="research-entry" href={item.url} target="_blank" rel="noopener noreferrer" key={item.id}><span className="research-number">0{i + 1}</span><div className="research-entry-main"><p className="eyebrow">{item.category}</p><h3>{item[locale]}</h3><p className="research-entry-description">{item.description[locale]}</p><span className="research-author">{item.credit}</span></div><span className="research-entry-access">{t('查看研究', 'View research')}<Arrow/></span></a>)}</div></div></section>;
}

export function InstitutionalPhilosophy({ locale }) {
  const t = copy(locale);
  const convictions = [
    [t('独立研究', 'Independent Research'), t('从政策与市场的联系出发，以宏观逻辑和量化证据形成判断。', 'Connect policy and markets through macro reasoning and quantitative evidence.')],
    [t('审慎判断', 'Considered Judgment'), t('将融资、对冲与流动性约束纳入评估，关注判断落地的条件。', 'Account for funding, hedging and liquidity in assessing investment implementation.')],
    [t('长期纪律', 'Enduring Discipline'), t('重视风险边界，在持续复盘中保持一致的投资标准。', 'Respect risk limits and maintain consistent investment standards through ongoing review.')],
  ];
  return <><PageTitle locale={locale} page="philosophy" subtitle={t('Investment Philosophy', 'Conviction through cycles')} description={t('独立研究，审慎判断，长期纪律。', 'Independent research. Considered judgment. Enduring discipline.')}/><section className="section"><div className="wrap conviction-layout"><div><p className="section-kicker eyebrow gold">OUR CONVICTIONS</p><h2 className="principle-quote">{t('研究先于判断，', 'Research before judgment.')}<br/>{t('纪律贯穿周期。', 'Discipline through cycles.')}</h2></div><div className="conviction-list">{convictions.map(([title, description], i) => <article key={title}><span className="number">0{i + 1}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></div></section><ResearchSelection locale={locale}/><Next locale={locale} page="contact" title={t('建立长期的理解与联系。', 'A dialogue with a long-term perspective.')}/></>;
}

export function InstitutionalContact({ locale }) {
  const t = copy(locale);
  return <><PageTitle locale={locale} page="contact" subtitle={t('Contact Hengfeng Capital', 'Institutional dialogue')} description={t('机构合作与研究交流。', 'Institutional enquiries & research correspondence.')}/><section className="section"><div className="wrap contact-grid institutional-contact"><div><p className="section-kicker eyebrow gold">GET IN TOUCH</p><h2 className="section-title">{t('与恒峰资本联系', 'Connect with Hengfeng Capital')}</h2><p className="contact-description">{t('我们重视专业、审慎的交流。', 'We value professional, considered dialogue.')}</p></div><div className="contact-channel"><p className="eyebrow gold">{researchEmail ? t('研究交流', 'RESEARCH CORRESPONDENCE') : t('联系渠道', 'CONTACT CHANNELS')}</p>{researchEmail ? <a className="research-email" href={`mailto:${researchEmail}`}>{researchEmail}<Arrow/></a> : <p className="contact-pending">{t('正式联系信息即将公布。', 'Official contact details will be announced here.')}</p>}<span className="contact-channel-rule"/></div></div></section></>;
}
