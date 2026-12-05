'use client';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { pages, pageInfo, principles, route } from './content';
import { InstitutionalAbout, InstitutionalStrategies, InstitutionalPhilosophy, InstitutionalResponsibility, InstitutionalContact, CoreCapabilities } from './InstitutionalPages';
import { ResearchArticle } from './ResearchArticle';
import { LegalPage } from './LegalPage';
import { ViewsPage } from './ViewsPage';
import { Analytics } from './Analytics';
import { PhaseHome, CulturePage } from './PhaseOne';
import { OpenRolesPage, CareerApplyPage } from './CareersPages';
import { HomeCulture } from './HomeCulture';
import { viewArticles } from './viewsContent';
import { heroMedia, localHeroFallback } from './heroMedia';
import { HengfengWordmark } from './HengfengWordmark';

const SiteContext = createContext({ locale: 'zh', page: 'home' });
function useSite() {
  const site = useContext(SiteContext);
  return { ...site, t: (zh, en) => site.locale === 'zh' ? zh : en, text: value => value[site.locale] };
}
function MediaProtection() {
  useEffect(() => {
    const protect = event => {
      if (event.target instanceof Element && event.target.closest('img,video')) event.preventDefault();
    };
    const mark = () => document.querySelectorAll('img,video').forEach(media => {
      media.draggable = false;
      media.setAttribute('data-media-protected', '');
    });
    mark();
    const observer = new MutationObserver(mark);
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener('dragstart', protect);
    document.addEventListener('contextmenu', protect);
    return () => {
      observer.disconnect();
      document.removeEventListener('dragstart', protect);
      document.removeEventListener('contextmenu', protect);
    };
  }, []);
  return null;
}
export function Arrow({ diagonal = false }) { return <svg className="arrow" viewBox="0 0 32 16" aria-hidden="true">{diagonal ? <path d="M9 13 23 2M12 2h11v10"/> : <path d="M0 8h29M23 2l6 6-6 6"/>}</svg>; }
function Chevron() { return <svg className="nav-chevron" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg>; }
function Brand() { return <a className="brand" href={route(useSite().locale)} aria-label="恒峰资本 Hengfeng Capital — Home"><span className="logo-symbol"><img src="/assets/logo-mark-header.webp" width="1161" height="479" alt="" /></span><span className="wordmark"><span className="wordmark-en"><HengfengWordmark className="wordmark-hf-svg" /><span className="wordmark-cap">CAPITAL</span></span><span className="wordmark-zh" lang="zh-CN">恒峰资本</span></span></a>; }
function TextLink({ href, children }) { return <a className="text-link" href={href}>{children}<Arrow/></a>; }
function Icon({ type }) { return <svg className="line-icon" viewBox="0 0 48 48" aria-hidden="true">{type === 'exposure' ? <><path d="m24 4 16 7v13c0 10-16 20-16 20S8 34 8 24V11z"/><path d="M24 14v15m0 5v1"/></> : type === 'liquidity' ? <><path d="M7 12h34M7 24h34M7 36h34"/><circle cx="17" cy="12" r="4"/><circle cx="31" cy="24" r="4"/><circle cx="21" cy="36" r="4"/></> : <><path d="M39 17a17 17 0 1 0 1 12M39 7v11H28"/><path d="M24 13v12l8 5"/></>}</svg>; }

function Header() {
  const { locale, page, t, text } = useSite();
  const paperHeader = !['home', 'about', 'open-roles', 'apply'].includes(page);
  const activePage = ['macro', 'quant', 'liquidity'].includes(page) || page.startsWith('view-') ? 'views' : ['responsibility', 'open-roles', 'apply'].includes(page) ? 'culture' : page;
  const [open, setOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);
  const groupTriggers = useRef({});
  const closeTimer = useRef(null);
  const menuScrollY = useRef(0);
  const clearCloseTimer = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      if (expandedGroup && Math.abs(window.scrollY - menuScrollY.current) > 12) {
        clearCloseTimer();
        setExpandedGroup(null);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [expandedGroup]);
  useEffect(() => () => clearCloseTimer(), []);
  useEffect(() => {
    const onKey = event => {
      if (event.key === 'Escape' && (open || expandedGroup)) {
        event.preventDefault();
        clearCloseTimer();
        if (expandedGroup) {
          groupTriggers.current[expandedGroup]?.focus();
          setExpandedGroup(null);
        } else {
          setOpen(false);
          toggle.current?.focus();
        }
      }
    };
    const dismissOutside = event => {
      if (!header.current?.contains(event.target)) {
        clearCloseTimer();
        setOpen(false);
        setExpandedGroup(null);
      }
    };
    const onResize = () => {
      clearCloseTimer();
      if (window.innerWidth > 800) setOpen(false);
      setExpandedGroup(null);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('focusin', dismissOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('focusin', dismissOutside);
    };
  }, [open, expandedGroup]);
  const closeMenus = () => {
    clearCloseTimer();
    setOpen(false);
    setExpandedGroup(null);
  };
  const toggleGroup = group => {
    clearCloseTimer();
    setExpandedGroup(current => {
      const next = current === group ? null : group;
      if (next) menuScrollY.current = window.scrollY;
      return next;
    });
  };
  const scheduleMenuClose = () => {
    if (typeof window !== 'undefined' && window.innerWidth <= 800) return;
    if (!expandedGroup) return;
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setExpandedGroup(null), 220);
  };
  const navGroups = {
    about: [
      { heading: t('机构概览', 'The Firm'), description: t('恒峰资本的定位、研究团队分工与长期视角。', 'Our positioning, research team structure and long-term perspective.'), href: route(locale, 'about') },
      { heading: t('投资理念', 'Investment Philosophy'), description: t('以长期视野研究技术变革、价值创造与资本配置纪律。', 'A long-term view on technological change, value creation and disciplined allocation.'), href: route(locale, 'philosophy') },
    ],
    strategies: [
      { heading: t('多策略与决策流程', 'Strategies & Process'), description: t('覆盖基本面权益、股权套利、固定收益、量化策略与风险管理。', 'Fundamental equity, equity arbitrage, fixed income, quantitative strategies and risk management.'), href: route(locale, 'strategies') },
      { heading: t('全球宏观研究框架', 'Global Macro Framework'), description: t('围绕经济周期、政策路径、利率与汇率构建跨资产判断。', 'Cross-asset research across economic cycles, policy paths, rates and currencies.'), href: route(locale, 'macro') },
      { heading: t('量化权益研究框架', 'Quantitative Research Framework'), description: t('以经济逻辑提出假设，通过样本外验证与交易成本检验信号。', 'Testing economically grounded equity signals out of sample with real trading costs.'), href: route(locale, 'quant') },
    ],
  };
  const primaryPages = ['about', 'strategies', 'views', 'culture', 'contact'];
  const languageLink = <a href={route(locale === 'zh' ? 'en' : 'zh', page) + (typeof window !== 'undefined' ? window.location.search + window.location.hash : '')} hrefLang={locale === 'zh' ? 'en' : 'zh-CN'} lang={locale === 'zh' ? 'en' : 'zh-CN'} aria-label={t('Switch to English', '切换至中文')}>{t('EN', '中文')}</a>;
  return <header ref={header} onMouseEnter={clearCloseTimer} onMouseLeave={scheduleMenuClose} className={`header${paperHeader ? ' header--paper' : ''}${scrolled ? ' scrolled' : ''}${open || expandedGroup ? ' menu-is-open' : ''}`}><div className="wrap"><Brand/><nav id="main-navigation" className={`nav${open ? ' open' : ''}`} aria-label={t('主导航', 'Main navigation')}>{primaryPages.map(p => {
    const groups = navGroups[p];
    if (!groups) return <a className="nav-link" key={p} href={route(locale, p)} aria-current={p === activePage ? 'page' : undefined} onClick={closeMenus}><span>{text(pageInfo[p])}</span><span className="nav-secondary" aria-hidden="true">{locale === 'zh' ? pageInfo[p].en : pageInfo[p].zh}</span></a>;
    const isExpanded = expandedGroup === p;
    return <div className={`nav-group${isExpanded ? ' is-open' : ''}`} key={p}>
      <button ref={element => { groupTriggers.current[p] = element; }} type="button" className="nav-trigger" aria-expanded={isExpanded} aria-controls={`mega-menu-${p}`} aria-current={p === activePage ? 'page' : undefined} onClick={() => toggleGroup(p)}>
        <span>{text(pageInfo[p])}</span><Chevron/><span className="nav-secondary" aria-hidden="true">{locale === 'zh' ? pageInfo[p].en : pageInfo[p].zh}</span>
      </button>
      <div className={`mega-menu${isExpanded ? ' is-open' : ''}`} id={`mega-menu-${p}`} aria-hidden={!isExpanded}>
        <div className="wrap mega-menu-inner unified-menu">
          <a className="unified-menu-feature" href={route(locale, p === 'about' ? 'about' : 'strategies')} tabIndex={isExpanded ? 0 : -1} onClick={closeMenus}>
            <small>{p === 'about' ? 'THE FIRM' : 'INVESTMENT STRATEGIES'}</small>
            <strong>{p === 'about' ? t('关于恒峰', 'About Hengfeng') : t('投资策略', 'Investment Strategies')}</strong>
            <span className="unified-menu-feature-link">{p === 'about' ? t('了解恒峰资本', 'Explore the firm') : t('探索投资策略', 'Explore our strategies')}<Arrow/></span>
          </a>
          <div className="unified-menu-directory">{groups.map(group => <a className="unified-menu-entry" href={group.href || group.items[0].href} key={group.heading} tabIndex={isExpanded ? 0 : -1} onClick={closeMenus}>
            <span><strong>{group.heading}</strong><span className="unified-menu-description">{group.description || group.items?.[0]?.label || t('了解更多', 'Explore more')}</span></span><Arrow/>
          </a>)}</div>
        </div>
      </div>
    </div>;
  })}<span className="lang">{languageLink}</span></nav><div className="mobile-controls"><span className="mobile-lang">{languageLink}</span><button ref={toggle} type="button" className={`menu-toggle${open ? ' open' : ''}`} aria-expanded={open} aria-controls="main-navigation" aria-label={open ? t('关闭菜单', 'Close menu') : t('打开菜单', 'Open menu')} onClick={() => { setOpen(!open); setExpandedGroup(null); }}><span/><span/></button></div></div></header>;
}

function LegalDialog({ kind, onClose }) {
  const { t } = useSite(); const dialog = useRef(null);
  useEffect(() => { const d = dialog.current; d.showModal(); return () => { if (d.open) d.close(); }; }, []);
  return <dialog className="legal-native" ref={dialog} onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }} aria-labelledby="legal-title"><div className="dialog"><button autoFocus className="dialog-close" onClick={onClose} aria-label={t('关闭', 'Close')}>×</button><p className="eyebrow">HENGFENG CAPITAL</p><h2 id="legal-title">{kind === 'privacy' ? t('隐私说明', 'Privacy Notice') : t('法律声明与风险提示', 'Legal & Risk Notice')}</h2>{kind === 'privacy' ? <><p>{t('我们仅收集您通过联系表单主动提交的姓名、邮箱和联系事项，用于回应您的联系请求。本网站不设账户注册或线上认购功能。', 'We collect only the name, email address and enquiry you choose to submit through the contact form, to respond to your request. This website does not offer account registration or online subscriptions.')}</p><p>{t('为了解网站使用情况并维护安全与稳定运行，我们会记录访问时间、浏览页面、来源页面、停留时长、阅读深度、设备信息、IP 地址及由网络服务提供的概略地区。详细访问记录保存 90 天，仅用于网站分析、运行维护与安全防护，不用于出售或建立广告画像。', 'To understand website use and maintain security and reliable operation, we record visit time, pages viewed, referring page, time spent, reading depth, device information, IP address and approximate location supplied by the network service. Detailed visit records are retained for 90 days and used only for website analytics, operations and security, not for sale or advertising profiles.')}</p><p>{t('我们使用本地浏览器标识区分访问次数，不设置广告追踪用途的第三方 Cookie。请勿通过非正式渠道发送身份证明、账户资料或其他敏感信息。', 'We use a local browser identifier to distinguish visits and do not set third-party cookies for advertising tracking. Please do not send identification, account details or other sensitive information through unofficial channels.')}</p></> : <><p>{t('本网站内容仅供机构介绍及一般信息参考，不构成针对任何人士的投资建议、投资要约、产品推介或收益承诺。', 'This website provides company information and general reference material. It does not constitute investment advice, an offer, product solicitation or a promise of returns to any person.')}</p><p>{t('投资涉及风险。任何投资决策均应基于独立判断、适用的投资者要求及相关正式法律文件。研究方法、模型及历史经验均不能保证未来结果。', 'Investment involves risk. Decisions should be based on independent judgment, applicable investor requirements and formal legal documentation. Research methods, models and historical experience cannot guarantee future outcomes.')}</p><p>{t('本网站不提供线上认购服务。任何基金产品及投资安排均以相关正式法律文件为准。', 'This website does not offer online subscriptions. Any fund product or investment arrangement is governed by the relevant formal documentation.')}</p></>}<button className="text-link" onClick={onClose}>{t('我已了解', 'Close notice')}<Arrow/></button></div></dialog>;
}
function Footer() {
  const { locale, t } = useSite(); const [legal, setLegal] = useState(null);
  const groups = [
    { label: t('关于恒峰', 'ABOUT'), links: [[t('机构概览', 'The Firm'), route(locale, 'about')], [t('投资理念', 'Investment Philosophy'), route(locale, 'philosophy')], [t('文化与人才', 'Culture & Careers'), route(locale, 'culture')], [t('开放岗位', 'Open Roles'), route(locale, 'open-roles')]] },
    { label: t('策略与框架', 'STRATEGIES'), links: [[t('投资策略', 'Investment Strategies'), route(locale, 'strategies')], [t('全球宏观框架', 'Global Macro Framework'), route(locale, 'macro')], [t('量化权益框架', 'Quantitative Framework'), route(locale, 'quant')]] },
    { label: t('观点与合规', 'INSIGHTS & LEGAL'), links: [[t('研究观点', 'Insights'), route(locale, 'views')], [t('美元流动性复盘', 'Dollar Liquidity Record'), route(locale, 'liquidity')], [t('法律与合规声明', 'Legal & Disclosures'), route(locale, 'legal')], [t('反仿冒与防诈骗提示', 'Impersonation Notice'), `${route(locale, 'legal')}#fraud-notice`]] },
  ];
  return <><footer className="footer"><div className="wrap"><div className="footer-main footer-main--expanded"><div className="footer-brand"><Brand/><p>{t('以研究理解周期，以纪律应对变化。', 'Understanding cycles through research. Navigating change with discipline.')}</p></div>{groups.map(group => <div className="footer-directory" key={group.label}><p className="footer-label">{group.label}</p><nav className="footer-links" aria-label={group.label}>{group.links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav></div>)}<div className="footer-contact"><p className="footer-label">{t('机构联络', 'ENQUIRIES')}</p><p>{t('机构合作、投资研究与专业交流。', 'Institutional cooperation, investment research and professional correspondence.')}</p><a href={route(locale, 'contact')}>{t('联系恒峰资本', 'Contact Hengfeng Capital')}<Arrow/></a></div></div><div className="footer-legal"><p>{t('重要披露：本网站仅供介绍恒峰资本及其研究框架，不构成任何证券、基金份额或其他金融产品的公开要约、募集招揽、投资建议或收益承诺。任何投资安排仅可依据正式保密私募文件，在适用法律允许的司法辖区内专门面向合格机构及专业投资者提供。投资存在本金损失风险；过往表现、研究观点及模拟分析不代表未来结果。恒峰资本不面向社会公众招揽投资，唯一官方域名为 hengfengcap.com。', 'IMPORTANT DISCLOSURES: This website is provided solely for informational purposes to introduce Hengfeng Capital and its research framework and does not constitute an offer, solicitation, investment advice or guarantee of returns. Any offering may be made solely through formal confidential offering documentation to eligible institutional and qualified investors where lawful. Investing involves risk, including possible loss of principal; past performance and research perspectives are not indicative of future results. Hengfeng Capital does not solicit the general public; our sole official domain is hengfengcap.com.')}</p><div className="legal-buttons"><a href={route(locale, 'legal')}>{t('法律与合规声明', 'Legal & Disclosures')}</a><a href={`${route(locale, 'legal')}#fraud-notice`}>{t('反仿冒与防诈骗提示', 'Impersonation Notice')}</a><button onClick={() => setLegal('privacy')}>{t('隐私与数据治理', 'Privacy Governance')}</button></div></div><div className="copyright"><span>© 2026 {t('恒峰资本 ', '')}HENGFENG CAPITAL. All rights reserved.</span><span>GLOBAL MACRO · QUANTITATIVE RESEARCH</span></div><div className="footer-monument" aria-hidden="true"><HengfengWordmark className="footer-monument-svg" /></div></div></footer>{legal && <LegalDialog kind={legal} onClose={() => setLegal(null)}/>}</>;
}

function Pillars() { const { locale, text } = useSite(); return <div className="pillars">{principles.map((p) => <article className="pillar" key={p.id}><div className="pillar-top"><Icon type={p.id}/></div><h3 className={locale === 'en' ? 'english-heading' : undefined}>{text(p)}</h3>{locale === 'zh' && <p className="english" lang="en">{p.en}</p>}<p>{text(p.description)}</p></article>)}</div>; }
function InstitutionalPurpose() { const { locale } = useSite(); return <HomeCulture locale={locale}/>; }
const heroFilms = heroMedia(import.meta.env.VITE_MEDIA_BASE_URL || '');
const desktopHeroFilm = heroFilms.desktop.preferred;
const mobileHeroFilm = heroFilms.mobile.preferred;
function HeroFilm() {
  const video = useRef(null);
  const [source, setSource] = useState(null);
  const [playback, setPlayback] = useState(null);
  useEffect(() => {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const mobile = window.matchMedia('(max-width: 700px), (pointer: coarse)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMode = () => {
      if (reducedMotion.matches || connection?.saveData) {
        setSource(null);
        return;
      }
      const slowConnection = /(^|-)2g$/.test(connection?.effectiveType || '');
      setSource(mobile.matches || slowConnection ? mobileHeroFilm : desktopHeroFilm);
    };
    updateMode();
    mobile.addEventListener?.('change', updateMode);
    reducedMotion.addEventListener?.('change', updateMode);
    return () => {
      mobile.removeEventListener?.('change', updateMode);
      reducedMotion.removeEventListener?.('change', updateMode);
    };
  }, []);
  const status = playback?.source === source ? playback?.status : null;
  function recoverFilm(element) {
    if (video.current !== element) return;
    const fallback = localHeroFallback(source, heroFilms);
    if (fallback) {
      setPlayback(null);
      setSource(fallback);
    } else {
      setPlayback({ source, status: 'blocked' });
    }
  }
  function playFilm(element) {
    element.play().catch(error => {
      if (error.name !== 'AbortError' && video.current === element) {
        if (error.name === 'NotAllowedError') setPlayback({ source, status: 'blocked' });
        else recoverFilm(element);
      }
    });
  }
  return <>
    <img className="hero-poster" src="/assets/hero-poster-manhattan-v3.webp" alt="" width="1920" height="1080" fetchPriority="high" decoding="sync"/>
    {source && status !== 'blocked' && <video
      key={source}
      ref={video}
      className={`hero-video is-current${status === 'playing' ? ' is-ready' : ''}`}
      src={source}
      autoPlay muted playsInline loop preload="auto"
      disablePictureInPicture tabIndex="-1" aria-hidden="true"
      onLoadStart={event => playFilm(event.currentTarget)}
      onPlaying={() => setPlayback({ source, status: 'playing' })}
      onPause={() => setPlayback(current => current?.source === source && current.status === 'playing' ? null : current)}
      onError={event => recoverFilm(event.currentTarget)}
    />}
  </>;
}

function LatestResearch() {
  const { locale, t } = useSite();
  const [article] = viewArticles;
  const articleUrl = route(locale, article.id);
  return <section className="section home-latest-research" id="selected-research" aria-labelledby="latest-research-title">
    <div className="wrap">
      <div className="home-research-heading">
        <h2 className="section-title" id="latest-research-title">{t('最新研究', 'Latest Research')}</h2>
        <TextLink href={route(locale, 'views')}>{t('查看全部观点', 'All perspectives')}</TextLink>
      </div>
      <article className="home-research-feature">
        <img src={`/assets/${article.image}`} alt={article.imageAlt[locale]} loading="lazy" decoding="async"/>
        <div className="home-research-story">
          <p className="home-research-meta"><span>{article.topic[locale]}</span><time dateTime={article.dateISO}>{article.date[locale]}</time></p>
          <h3><a href={articleUrl}>{article.title[locale]}</a></h3>
          <p>{article.view[locale]}</p>
          <TextLink href={articleUrl}>{t('阅读研究', 'Read the research')}</TextLink>
        </div>
      </article>
    </div>
  </section>;
}

function Home() {
  const { locale, t } = useSite();
  return <><section className="hero hero--positioned" aria-labelledby="hero-title"><div className="hero-media"><HeroFilm/></div><div className="wrap hero-content"><div className="hero-statement"><p className="eyebrow">HENGFENG CAPITAL</p><h1 id="hero-title">{t(<><span>洞察周期，</span><span className="hero-break">笃行致远</span></>, <><span>Insight Through Cycles.</span><span className="hero-break">Conviction for the Long Term.</span></>)}</h1>
    <p className="hero-positioning">{t('聚焦全球宏观与量化权益，研究政策周期、资本流动与资产定价。', 'We focus on global macro and quantitative equity research, studying how policy cycles and capital flows shape asset prices.')}</p>
    <div className="hero-actions">
      <a className="hero-action hero-action--primary" href="#selected-research">{t('探索研究', 'Explore research')}<Arrow/></a>
      <a className="hero-action" href={route(locale, 'strategies')}>{t('了解投资方法', 'Our investment approach')}<Arrow/></a>
    </div>
  </div></div></section>
  <LatestResearch/>
  <CoreCapabilities locale={locale}/>
  <section className="home-principles" id="principles" aria-labelledby="principles-heading">
    <div className="wrap principles-foreground"><div className="section-heading-row"><div><p className="section-kicker eyebrow">{t('风险与投资纪律', 'RISK & INVESTMENT DISCIPLINE')}</p><h2 className="section-title" id="principles-heading">{t(<><span>以研究理解周期，</span><span>以纪律应对变化。</span></>, <><span>Understanding cycles through research.</span><span>Navigating change with discipline.</span></>)}</h2></div><a className="principles-mark" href={`${route(locale, 'strategies')}#risk-management`}>{t('了解我们的风险管理', 'Our approach to risk')}<Arrow/></a></div></div>
    <figure className="principles-visual"><img className="principles-photo" src="/assets/deer-study.webp" alt={t('草地中两只保持警觉的鹿，黑白摄影', 'Two watchful deer in a field, photographed in black and white')} width="2326" height="1308" loading="lazy"/><div className="principles-shade"/></figure>
    <div className="wrap principles-content"><Pillars/></div>
  </section>
  <section className="home-about home-about--panorama" id="about" aria-labelledby="about-heading"><div className="about-feature"><figure className="about-city"><picture><source media="(max-width: 620px)" srcSet="/assets/city-new-york-mobile-v3.webp"/><img src="/assets/city-new-york-v3.webp" alt={t('暮色中的纽约天际线，帝国大厦与世贸中心一号楼', 'The New York skyline at dusk, with the Empire State Building and One World Trade Center')} width="3840" height="2159" loading="lazy" decoding="async"/></picture></figure><div className="about-story"><p className="section-kicker eyebrow">ABOUT HENGFENG CAPITAL</p><h2 className="section-title" id="about-heading">{t('关于恒峰资本', 'About Hengfeng Capital')}</h2><div className="about-copy"><p>{t('我们的宏观与量化研究团队共同评估研究假设、组合风险和交易条件。', 'Our macro and quantitative research teams work together to assess research hypotheses, portfolio risks and trading conditions.')}</p><TextLink href={route(locale, 'about')}>{t('了解恒峰资本', 'About the firm')}</TextLink></div></div></div></section>
  <InstitutionalPurpose/>
  </>;
}

function BackTop() { const { t } = useSite(); const [visible, setVisible] = useState(false); useEffect(() => { const update = () => setVisible(window.scrollY > 700); window.addEventListener('scroll', update, { passive: true }); update(); return () => window.removeEventListener('scroll', update); }, []); return visible && <a className="back-top" href="#top" aria-label={t('返回顶部', 'Back to top')}><span aria-hidden="true">↑</span></a>; }
export default function App({ locale = 'zh', page = 'home' }) { const Content = page.startsWith('view-') ? ViewsPage : ({ views: ViewsPage, home: PhaseHome, culture: CulturePage, 'open-roles': OpenRolesPage, apply: CareerApplyPage, about: InstitutionalAbout, strategies: InstitutionalStrategies, philosophy: InstitutionalPhilosophy, responsibility: CulturePage, contact: InstitutionalContact, legal: LegalPage, macro: ResearchArticle, quant: ResearchArticle, liquidity: ResearchArticle }[page] || Home); return <SiteContext.Provider value={{ locale, page }}><Analytics locale={locale}/><MediaProtection/><div id="top"/><a className="skip" href="#main-content">{locale === 'zh' ? '跳至正文' : 'Skip to content'}</a><Header/><main id="main-content"><Content locale={locale} page={page}/></main><Footer/><BackTop/></SiteContext.Provider>; }
