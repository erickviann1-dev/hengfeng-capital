import React, { useEffect, useRef, useState } from 'react';
import { route } from './content';
import { HomeCulture } from './HomeCulture';
import { viewArticles } from './viewsContent';
import { heroMedia, localHeroFallback } from './heroMedia';
import { CAREER_ROLES, HIRING_STEPS } from './careersData';

const tr = locale => (zh, en) => locale === 'zh' ? zh : en;
const heroFilms = heroMedia(import.meta.env.VITE_MEDIA_BASE_URL || '');
const desktopHeroFilm = heroFilms.desktop.preferred;
const mobileHeroFilm = heroFilms.mobile.preferred;

function Arrow() {
  return (
    <svg className="phase-arrow" viewBox="0 0 32 16" aria-hidden="true">
      <path d="M1 8h28M23 2l6 6-6 6" />
    </svg>
  );
}

/* Restrained 1px institutional outline button with refined hairline arrow */
function SlashButton({ href, children, tone = 'dark', className = '' }) {
  return (
    <a className={`mlp-btn mlp-btn--${tone}${className ? ' ' + className : ''}`} href={href}>
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

function PhaseLink({ href, children, className = '' }) {
  return (
    <a className={`phase-link${className ? ' ' + className : ''}`} href={href}>
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

/* Subtle Millennium-inspired animated slash lattice motif */
function SlashLattice() {
  const cells = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 7; col++) {
      const x = col * 36;
      const y = row * 36;
      const forward = (row + col) % 2 === 0;
      const delay = ((row * 0.35 + col * 0.22) % 4).toFixed(2);
      cells.push(
        <line
          key={`${row}-${col}`}
          x1={forward ? x + 6 : x + 28}
          y1={y + 6}
          x2={forward ? x + 28 : x + 6}
          y2={y + 28}
          style={{ animationDelay: `${delay}s` }}
        />
      );
    }
  }
  return (
    <svg className="mlp-lattice" viewBox="0 0 250 180" fill="none" aria-hidden="true">
      {cells}
    </svg>
  );
}

function PhaseHeroFilm() {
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

  return (
    <div className="phase-hero-media" aria-hidden="true">
      <img
        className="phase-hero-poster"
        src="/assets/hero-poster-manhattan-v3.webp"
        alt=""
        width="1920"
        height="1080"
        fetchPriority="high"
        decoding="sync"
      />
      {source && status !== 'blocked' && (
        <video
          key={source}
          ref={video}
          className={`phase-hero-video${status === 'playing' ? ' is-ready' : ''}`}
          src={source}
          autoPlay
          muted
          playsInline
          loop
          preload="auto"
          disablePictureInPicture
          tabIndex="-1"
          aria-hidden="true"
          onLoadStart={event => playFilm(event.currentTarget)}
          onPlaying={() => setPlayback({ source, status: 'playing' })}
          onPause={() => setPlayback(current => (current?.source === source && current.status === 'playing' ? null : current))}
          onError={event => recoverFilm(event.currentTarget)}
        />
      )}
      <div className="phase-hero-scrim" />
    </div>
  );
}

/* Section 1: Pure, restrained magazine-spread About section (zero repetitive intros, zero AI 01/02/03 lists) */
function PlatformShowcase({ locale }) {
  const t = tr(locale);
  return (
    <section id="platform" className="mlp-platform" aria-labelledby="mlp-platform-title">
      <div className="wrap mlp-about-spread">
        <figure className="mlp-about-photo">
          <img
            src="/assets/city-new-york-v3.webp"
            alt={t('暮色中的纽约天际线', 'New York skyline at dusk')}
            loading="lazy"
          />
        </figure>
        <div className="mlp-about-body">
          <p className="phase-kicker">ABOUT HENGFENG CAPITAL</p>
          <h2 id="mlp-platform-title">
            {t(<>专注全球宏观与<br />量化权益研究</>, <>Focused on global macro<br />and quantitative equity</>)}
          </h2>
          <p>
            {t(
              '我们以宏观周期与货币信用为坐标，追踪财政约束、美元流动性与跨市场定价偏差；同时走进产业链一线核查毛利边际与供需变化，把宏观路径分析与实证研究放在同一套组合框架内校验。',
              'We track economic cycles, fiscal constraints, dollar funding and cross-market mispricing from the top down, while verifying supply-chain realities and margin inflections from the ground up within one disciplined portfolio framework.'
            )}
          </p>
          <p>
            {t(
              '在恒峰，观点本身不构成决策依据。每项研究都需明确可观测的先行指标与证伪条件，并接受样本外检验、市场深度与对冲成本的约束——不追逐市场口号，也不以单一路径押注组合。',
              'Views alone never drive allocation. Every thesis requires observable leading indicators, explicit falsification criteria, out-of-sample testing and realistic liquidity and hedging constraints—never a single-path bet.'
            )}
          </p>
          <div className="mlp-about-actions">
            <SlashButton href={route(locale, 'about')} tone="dark">
              {t('了解恒峰资本', 'About Hengfeng Capital')}
            </SlashButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 2: Millennium `.accgrid` hover-expand solid blocks — clean, human copy without AI clutter */
function StrategyAccordion({ locale }) {
  const t = tr(locale);
  const [openIndex, setOpenIndex] = useState(-1);
  const items = [
    {
      id: 'global-macro',
      title: t('全球宏观', 'Global Macro'),
      en: 'Global Macro',
      body: t(
        '围绕主要经济体的财政与货币边界、银行准备金与跨境资本流动开展事件驱动的路径分析。每一项跨资产判断都绑定明确的证伪条件，在利率、汇率与风险溢价偏离时寻找非对称机会。',
        'Event-driven path analysis across fiscal constraints, monetary liquidity, bank reserves and cross-border flows—pairing every cross-asset view with explicit falsification triggers across rates, FX and equity risk premia.'
      ),
      href: route(locale, 'macro'),
      linkLabel: t('阅读宏观研究框架', 'Global macro framework'),
      accent: 'obsidian',
    },
    {
      id: 'quantitative',
      title: t('量化权益', 'Quantitative Equity'),
      en: 'Quantitative Equity',
      body: t(
        '从经济逻辑与市场微观结构出发提炼权益信号，区分产业景气敞口与独立信号贡献，在跨周期样本外环境、持有期分布与真实交易成本下持续检验策略稳健性。',
        'Economically grounded equity signals built from market microstructure and fundamentals, separating industry exposure from signal alpha across out-of-sample regimes, holding horizons and realized trading costs.'
      ),
      href: route(locale, 'quant'),
      linkLabel: t('阅读量化研究框架', 'Quantitative framework'),
      accent: 'bronze',
    },
    {
      id: 'fixed-income',
      title: t('固定收益', 'Fixed Income'),
      en: 'Fixed Income',
      body: t(
        '结合收益率曲线形态、财政发债供给、久期风险分布与在岸离岸对冲成本，评估真实套息回报与长短端定价分化，审慎管理期限错配与流动性冲击。',
        'Analyzing yield-curve structure, sovereign issuance, duration risk asymmetry and onshore/offshore hedging costs to measure real carry and manage maturity and funding risk.'
      ),
      href: null,
      linkLabel: null,
      accent: 'slate',
    },
    {
      id: 'equity-arbitrage',
      title: t('股权套利', 'Equity Arbitrage'),
      en: 'Equity Arbitrage',
      body: t(
        '结合基本面定价与期权、衍生品做市微观结构，剥离被动对冲流动与真实方向性定价，在事件进度、融资安排与流动性深度约束下捕捉关联证券的相对价值。',
        'Combining fundamental valuation with derivatives and dealer-hedging microstructure to separate mechanical flows from true pricing gaps across linked securities under strict liquidity and funding limits.'
      ),
      href: null,
      linkLabel: null,
      accent: 'basalt',
    },
  ];

  const isHoverCapable = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const renderTile = item => {
    const i = items.findIndex(entry => entry.id === item.id);
    const expanded = openIndex === i;
    return (
      <article
        key={item.id}
        className={`mlp-acc-tile mlp-acc-tile--${item.accent}${expanded ? ' is-open' : ''}`}
        onMouseEnter={() => { if (isHoverCapable()) setOpenIndex(i); }}
        onMouseLeave={() => { if (isHoverCapable()) setOpenIndex(current => (current === i ? -1 : current)); }}
        onFocus={() => setOpenIndex(i)}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setOpenIndex(current => (current === i ? -1 : current));
          }
        }}
      >
        <button
          type="button"
          className="mlp-acc-trigger"
          aria-expanded={expanded}
          aria-controls={`mlp-strategy-panel-${item.id}`}
          onClick={() => { if (!isHoverCapable()) setOpenIndex(expanded ? -1 : i); }}
        >
          <span className="mlp-acc-titles">
            <strong>{item.title}</strong>
            {locale === 'zh' && <em lang="en">{item.en}</em>}
          </span>
          <span className="mlp-acc-plus" aria-hidden="true" />
        </button>
        <div
          id={`mlp-strategy-panel-${item.id}`}
          className="mlp-acc-collapse"
          aria-hidden={!expanded}
        >
          <div className="mlp-acc-body">
            <p>{item.body}</p>
            {item.href && (
              <a className="mlp-acc-link" href={item.href} tabIndex={expanded ? 0 : -1}>
                <span>{item.linkLabel}</span>
                <Arrow />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <section className="mlp-accgrid" id="strategies" aria-labelledby="mlp-strategies-title">
      <div className="wrap">
        <div className="mlp-accgrid-head">
          <div>
            <p className="phase-kicker">INVESTMENT STRATEGIES</p>
            <h2 id="mlp-strategies-title">
              {t('多元策略，同一标准', 'Different disciplines. A shared standard.')}
            </h2>
          </div>
          <p className="mlp-accgrid-lead">
            {t(
              '不同策略独立研究，共享同一套风控与流动性标准。',
              'Each strategy is researched independently under one shared standard of risk and liquidity.'
            )}
          </p>
        </div>

        <div className="mlp-stagger-grid">
          <div className="mlp-stagger-col">
            {renderTile(items[0])}
            {renderTile(items[2])}
          </div>
          <div className="mlp-stagger-col mlp-stagger-col--offset">
            {renderTile(items[1])}
            {renderTile(items[3])}
            <a className="mlp-acc-summary" href={route(locale, 'strategies')}>
              <h3>{t('查看全部策略与决策流程', 'All strategies & investment process')}</h3>
              <span className="mlp-acc-summary-arrow" aria-hidden="true">
                <Arrow />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 3: Pure, restrained institutional dark chapter — zero 01/02/03 lists, zero buzzword tags */
function Risk({ locale }) {
  const t = tr(locale);
  const pillars = [
    {
      title: t('风险边界', 'Downside First'),
      body: t(
        '建仓前先界定极端情景下的损失路径与证伪条件，采用情景加权仓位而非单边押注，并将尾部对冲视为必要的纪律成本。',
        'Define stress-scenario loss paths and falsification triggers before entry, relying on scenario-weighted sizing and explicit tail hedges rather than single-path bets.'
      ),
    },
    {
      title: t('流动性匹配', 'Liquidity Discipline'),
      body: t(
        '仓位尺度服从市场深度、融资条件与对冲成本，在跨资产相关性骤升或快速现金化发生前预留充足的调整余地。',
        'Size positions strictly to market depth, funding terms and hedging costs so the portfolio retains room to adjust before correlations spike or cash-raising accelerates.'
      ),
    },
    {
      title: t('持续复盘', 'Ongoing Review'),
      body: t(
        '将长期投资与短线交易清晰分野，持续核查组合敞口、交易成本与基本面边际变化；当证据推翻既有假设时，果断修正而不抱侥幸。',
        'Keep long-term investing distinct from tactical trading while monitoring exposures, slippage and margin inflections—revising positions promptly whenever facts break the thesis.'
      ),
    },
  ];

  return (
    <section className="phase-risk" aria-labelledby="phase-risk-title">
      <div className="wrap">
        <div className="phase-risk-header">
          <div className="phase-risk-statement">
            <p className="phase-kicker">RISK &amp; DISCIPLINE</p>
            <h2 id="phase-risk-title">
              {t(<>在评估回报之前，<br />先明确可能承担的损失。</>, <>Before assessing return,<br />define what could be lost.</>)}
            </h2>
          </div>
          <a className="phase-risk-link" href={route(locale, 'philosophy')}>
            <span>{t('投资理念与纪律', 'Investment philosophy')}</span>
            <Arrow />
          </a>
        </div>

        <div className="phase-risk-grid">
          {pillars.map(p => (
            <article className="phase-risk-col" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Section 4: Light gallery canvas framing a rounded dark editorial carousel */
function Research({ locale }) {
  const t = tr(locale);
  const [index, setIndex] = useState(0);
  const articles = viewArticles.slice(0, 6);
  const a = articles[index];

  return (
    <section className="mlp-insights" id="selected-research" aria-labelledby="mlp-insights-heading">
      <div className="wrap">
        <div className="mlp-insights-head">
          <div>
            <p className="phase-kicker">INSIGHTS</p>
            <h2 id="mlp-insights-heading">{t('研究观点', 'Selected Insights')}</h2>
          </div>
          <SlashButton href={route(locale, 'views')} tone="dark">
            {t('全部研究观点', 'All insights')}
          </SlashButton>
        </div>

        <div className="mlp-insights-stage">
          <div className="mlp-insights-media" key={a.id}>
            <img src={`/assets/${a.image}`} alt={a.imageAlt?.[locale] || ''} loading="lazy" />
            <div className="mlp-insights-fade" aria-hidden="true" />
          </div>
          <div className="mlp-insights-inner">
            <div className="mlp-insights-copy">
              <p className="mlp-insights-meta">
                <span>{a.topic[locale]}</span>
                <time dateTime={a.dateISO}>{a.date[locale]}</time>
              </p>
              <h3>
                <a href={route(locale, a.id)}>{a.title[locale]}</a>
              </h3>
              <p className="mlp-insights-excerpt">{a.view?.[locale] || a.summary?.[locale]}</p>
              <div className="mlp-insights-cta">
                <SlashButton href={route(locale, a.id)} tone="light">
                  {t('阅读研究', 'Read research')}
                </SlashButton>
              </div>
            </div>

            <div className="mlp-rail-bar">
              <span className="mlp-rail-label">{t('精选观点', 'FEATURED PERSPECTIVE')}</span>
              <span className="mlp-rail-count">
                {index + 1} / {articles.length}
              </span>
              <div className="mlp-rail-nav">
                <button
                  type="button"
                  onClick={() => setIndex((index + articles.length - 1) % articles.length)}
                  aria-label={t('上一篇', 'Previous insight')}
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((index + 1) % articles.length)}
                  aria-label={t('下一篇', 'Next insight')}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 6: Millennium `.footerPromo` DNA — Monumental high-contrast negative-space closing band */
function ClosingPromo({ locale }) {
  const t = tr(locale);
  return (
    <section className="mlp-promo" id="contact-preview" aria-labelledby="mlp-promo-title">
      <div className="wrap mlp-promo-inner">
        <h2 id="mlp-promo-title">
          {t(<>研究交流、机构合作<br />与长期人才对话</>, <>Research dialogue,<br />partnerships and talent.</>)}
        </h2>
        <div className="mlp-promo-actions">
          <SlashButton href={route(locale, 'contact')} tone="dark">
            {t('联系恒峰团队', 'Contact the team')}
          </SlashButton>
        </div>
      </div>
    </section>
  );
}

export function PhaseHome({ locale }) {
  const t = tr(locale);
  return (
    <>
      <section className="hero phase-hero" aria-labelledby="hero-title">
        <PhaseHeroFilm />
        <div className="wrap phase-hero-content">
          <div className="phase-hero-copy">
            <h1 id="hero-title">
              {t(<>洞察周期，<br />笃行致远</>, <>Insight Through Cycles.<br />Conviction for the Long Term.</>)}
            </h1>
            {locale === 'zh' && (
              <p className="phase-hero-english" lang="en">
                Insight Through Cycles. Conviction for the Long Term.
              </p>
            )}
            <div className="phase-hero-actions">
              <SlashButton href={route(locale, 'strategies')} tone="light">
                {t('探索投资策略', 'Explore strategies')}
              </SlashButton>
            </div>
          </div>
        </div>
        <div className="wrap phase-hero-bar">
          <p className="phase-hero-pillars">
            {t('全球视野 · 深度研究 · 纪律投资', 'GLOBAL PERSPECTIVE · DEEP RESEARCH · DISCIPLINED EXECUTION')}
          </p>
          <a className="phase-scroll" href="#platform">
            <span>SCROLL</span>
            <i aria-hidden="true" />
          </a>
        </div>
      </section>

      <PlatformShowcase locale={locale} />
      <StrategyAccordion locale={locale} />
      <Risk locale={locale} />
      <Research locale={locale} />
      <HomeCulture locale={locale} />
      <ClosingPromo locale={locale} />
    </>
  );
}

export function CulturePage({ locale }) {
  const t = tr(locale);
  const [activeHabit, setActiveHabit] = useState(0);
  const [deckIndex, setDeckIndex] = useState(0);
  const [deptFilter, setDeptFilter] = useState('all');
  const [trackFilter, setTrackFilter] = useState('all');
  const [locFilter, setLocFilter] = useState('all');
  const [openRole, setOpenRole] = useState(CAREER_ROLES[0].id);
  const isHoverCapable = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const officeDeck = [
    {
      src: '/assets/culture-desk-harbor.jpg',
      alt: t('俯瞰海港与金融天际线的投研工作区，研究员专注开展跨市场分析', 'Sunlit high-floor research floor overlooking the harbor skyline'),
      caption: t('研究与交易空间 · 专注、开放、跨学科并肩协作', 'Research floor · Open, focused cross-disciplinary collaboration'),
    },
    {
      src: '/assets/culture-studio-dialogue.jpg',
      alt: t('自然采光的石材与玻璃研究讨论室，两位研究员正在桌面复核研究资料', 'Sunlit travertine and glass research studio during an analytical discussion'),
      caption: t('专题讨论室 · 围绕事实、数据与反方证据展开坦诚辩论', 'Research studio · Candid debate grounded in facts and counter-evidence'),
    },
    {
      src: '/assets/culture-library-horizon.jpg',
      alt: t('午后斜阳下的高空投研图书阅读区，俯瞰城市天际线与河湾', 'Golden-hour institutional research library overlooking the city skyline and harbor'),
      caption: t('阅读与沉思空间 · 为跨周期的深度思考保留安静尺度', 'Reading library · Quiet space preserved for deep long-horizon thinking'),
    },
  ];

  const qualities = [
    [
      'INTELLECTUAL HUMILITY',
      t('智识谦逊', 'Intellectual Humility'),
      t(
        '市场本质上充满不确定性。保持谦逊让我们持续质疑既有假设、坦诚面对失误，并在新证据出现时迅速修正模型与判断。',
        'Markets are inherently uncertain. Intellectual humility keeps us questioning assumptions, acknowledging errors openly and updating views quickly when evidence shifts.'
      ),
    ],
    [
      'CURIOSITY & RIGOR',
      t('永不停歇的好奇心', 'Curiosity & Rigor'),
      t(
        '真正的定价偏差往往藏在别人忽略的边界条件、尾部风险与微观机制里。我们享受把复杂市场拆解成可检验问题的过程。',
        'Durable edge often hides in edge cases, tail risks and market mechanics others gloss over. We enjoy breaking complex problems into testable questions.'
      ),
    ],
    [
      'LOW-EGO COLLABORATION',
      t('放下自我，随时发问', 'Low-Ego Collaboration'),
      t(
        '相比“谁是对的”，我们只在乎“什么是对的”。这里没有层级壁垒，宏观、产业、量化与工程并肩协作，随时可以向任何人提出尖锐追问。',
        'We care far more about finding the right answer than who gets credit. Macro, industry, quant and engineering sit side by side in an ask-anyone culture.'
      ),
    ],
    [
      'INTEGRITY & HONESTY',
      t('坦诚与底线', 'Integrity & Honesty'),
      t(
        '我们绝不要求任何人去为一个连自己都不相信的判断辩护。对事实诚实、对风险敬畏，是长期复利与机构信任的根本前提。',
        'No one is ever asked to defend a view they do not genuinely hold. Honesty with facts and respect for risk underpin lasting institutional trust.'
      ),
    ],
  ];

  const hubs = [
    [
      'BEIJING',
      t('北京', 'Beijing'),
      t('立足本土政策周期、产业升级与一线制造供应链调研，贴近中国核心资产与实体经济脉搏。', 'Anchored in domestic policy cycles, industrial upgrading and ground-level supply-chain research across China\'s real economy.'),
    ],
    [
      'HONG KONG',
      t('香港', 'Hong Kong'),
      t('面向亚洲国际金融枢纽，承接在岸与离岸定价、跨境资金流动与亚太跨市场研究的交汇。', 'Positioned at Asia\'s international financial gateway, bridging onshore and offshore pricing, cross-border flows and regional macro research.'),
    ],
    [
      'NEW YORK',
      t('纽约', 'New York'),
      t('直面全球美元流动性中枢、利率汇率定价与国际资本市场前沿，保持全球坐标的即时校准。', 'Connected directly to global dollar liquidity, sovereign rates and international capital markets to keep our global perspective continuously calibrated.'),
    ],
  ];

  const environment = [
    {
      id: 'merit',
      kicker: 'MERITOCRACY OF IDEAS',
      title: t('让最好的观点胜出，而非让层级决定结论', 'The strongest evidence wins—regardless of title'),
      summary: t('扁平对话 · 直接触达决策', 'Flat dialogue · Direct path to capital'),
      body: t(
        '在恒峰，判断的权重只取决于证据质量、逻辑严密性与风险边界，而不取决于资历或头衔。优秀的洞察无需经过冗长汇报，直接进入核心组合讨论并接受市场检验。',
        'At Hengfeng, the weight of an argument rests solely on evidence, analytical rigor and risk framing—never tenure. Compelling insights move directly into portfolio debate without bureaucratic layers.'
      ),
      note: t('研究标准：任何核心观点均可被质疑，任何质疑均须基于可核查的数据与逻辑。', 'Standard: every thesis is open to challenge, and every challenge rests on verifiable data and logic.'),
    },
    {
      id: 'impatience',
      kicker: 'LONG-TERM ALIGNMENT',
      title: t('不以短期净值考核制造急躁', 'Free from short-term targets that distort judgment'),
      summary: t('拒绝短视 · 保护深度思考', 'No short-termism · Space for deep work'),
      body: t(
        '资本市场中最昂贵的错误往往源于急躁。我们不对研究和交易设置简单的短期绩效指标，避免团队为了迎合月度波动而追涨杀跌，或出于侥幸心理为脆弱持仓寻找理由。',
        'Impatience is among the costliest forces in markets. We avoid simplistic short-term performance scorecards that incentivize chasing noise or rationalizing flawed positions.'
      ),
      note: t('管理原则：对机构资本而言，可复现的决策质量与回撤控制远比一时弹性重要。', 'Principle: for institutional capital, repeatable decision quality and drawdown discipline outweigh brief bursts of upside.'),
    },
    {
      id: 'field',
      kicker: 'PRIMARY EVIDENCE',
      title: t('走出屏幕，走向真实产业链与市场现场', 'Primary research beyond consensus screens'),
      summary: t('一线调研 · 微观结构实证', 'Field checks · Microstructure proof'),
      body: t(
        '真正稀缺的认知很少藏在二手研报里。无论是半导体前道设备的产线验证、算力中心的真实上架率，还是衍生品做市与货币市场利差，我们坚持以一手细节修正纸面假设的盲区。',
        'Durable insight rarely sits in consensus reports. Whether checking semiconductor tool qualification on the ground, verifying compute utilization or auditing money-market funding spreads, primary facts correct desk-bound blind spots.'
      ),
      note: t('验证方式：现场观察、公开披露与统计回测三方交叉核对。', 'Verification: field observations, public filings and statistical checks cross-examined together.'),
    },
    {
      id: 'falsify',
      kicker: 'SCIENTIFIC DISCIPLINE',
      title: t('事前立下证伪条件，坦诚面对每一次复盘', 'Falsification upfront, candid review throughout'),
      summary: t('假设可追踪 · 负向实验留档', 'Traceable theses · Full review culture'),
      body: t(
        '市场没有永远正确的预测。我们在建仓前就写明足以推翻核心假设的观测指标，并把未通过显著性检验的实验与历史复盘视为长期研究资产，让整个体系随时间持续进化。',
        'No team forecasts markets without error. Every core view is paired upfront with explicit falsification triggers, and null experiments are preserved as institutional knowledge so our process sharpens over time.'
      ),
      note: t('复盘文化：推翻一个脆弱假设，与发现一次定价偏差享有同等的专业尊重。', 'Culture: falsifying a fragile hypothesis earns the same respect as uncovering a mispriced opportunity.'),
    },
  ];

  const filteredRoles = CAREER_ROLES.filter(r =>
    (deptFilter === 'all' || r.department === deptFilter) &&
    (trackFilter === 'all' || r.tracks.includes(trackFilter)) &&
    (locFilter === 'all' || r.locations.includes(locFilter))
  );

  const currentEnv = environment[activeHabit];
  const prevSlide = () => setDeckIndex(i => (i + officeDeck.length - 1) % officeDeck.length);
  const nextSlide = () => setDeckIndex(i => (i + 1) % officeDeck.length);
  const frontSlide = officeDeck[deckIndex];
  const midSlide = officeDeck[(deckIndex + 1) % officeDeck.length];
  const backSlide = officeDeck[(deckIndex + 2) % officeDeck.length];

  return (
    <>
      <section className="phase-culture-hero wrap">
        <nav className="phase-breadcrumb" aria-label={t('面包屑导航', 'Breadcrumb')}>
          <a href={route(locale)}>{t('首页', 'Home')}</a>
          <span>/</span>
          <span>{t('文化与人才', 'Culture & Careers')}</span>
        </nav>
        <p className="phase-kicker">CULTURE &amp; CAREERS</p>
        <h1>
          {t(<>与最清醒的思考者，<br />解决最难的定价问题。</>, <>Sharpest minds.<br />Hardest pricing questions.</>)}
        </h1>
        <p className="phase-culture-lead">
          {t(
            '恒峰资本面向亚洲与全球市场，寻找能够穿透市场噪音、独立提出假设并敢于用真实数据与时间检验判断的同行者。在这里，决定观点权重的不是层级，而是逻辑、证据与纪律。',
            'Focused on Asian and global markets, Hengfeng Capital seeks thinkers who cut through noise, form independent hypotheses and test conviction against data and time. Here, evidence and discipline—never hierarchy—determine the weight of a view.'
          )}
        </p>
      </section>

      {/* D. E. Shaw-inspired layered documentary workspace photo deck */}
      <section className="phase-deck wrap" aria-label={t('研究与协作空间纪实', 'Workspace and research environment gallery')}>
        <div className="phase-deck-stage">
          <figure className="phase-deck-layer phase-deck-layer--back" onClick={prevSlide} aria-hidden="true">
            <img src={backSlide.src} alt="" loading="lazy" />
          </figure>
          <figure className="phase-deck-layer phase-deck-layer--mid" onClick={nextSlide} aria-hidden="true">
            <img src={midSlide.src} alt="" loading="lazy" />
          </figure>
          <figure className="phase-deck-layer phase-deck-layer--front" key={frontSlide.src}>
            <img src={frontSlide.src} alt={frontSlide.alt} loading="eager" />
          </figure>
        </div>
        <div className="phase-deck-bar">
          <p className="phase-deck-caption">
            <span>0{deckIndex + 1} / 0{officeDeck.length}</span>
            {frontSlide.caption}
          </p>
          <div className="phase-deck-controls">
            <button type="button" onClick={prevSlide} aria-label={t('上一张空间照片', 'Previous workspace photo')}>←</button>
            <button type="button" onClick={nextSlide} aria-label={t('下一张空间照片', 'Next workspace photo')}>→</button>
          </div>
        </div>
      </section>

      <section className="phase-qualities wrap" aria-labelledby="phase-qualities-title">
        <div className="phase-qualities-head">
          <p className="phase-kicker">OUR VALUES</p>
          <h2 id="phase-qualities-title">{t('我们的文化准则', 'Principles that shape our culture')}</h2>
        </div>
        <div className="phase-qualities-grid">
          {qualities.map(([en, title, desc]) => (
            <article key={en}>
              <p className="phase-kicker">{en}</p>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Jane Street-inspired Global Perspectives / Hubs section */}
      <section className="phase-hubs" aria-labelledby="phase-hubs-title">
        <div className="wrap">
          <div className="phase-hubs-head">
            <div>
              <p className="phase-kicker">GLOBAL PERSPECTIVE</p>
              <h2 id="phase-hubs-title">{t('跨时区研究坐标', 'Connected across key financial hubs')}</h2>
            </div>
            <p>
              {t(
                '伟大的研究不诞生于封闭的孤岛。我们在安静专注的协作空间里，保持北京、香港与纽约跨时区的视野共振与即时校准。',
                'Strong ideas rarely form in silos. Within calm, thoughtfully designed research spaces, we stay continuously calibrated across Beijing, Hong Kong and New York.'
              )}
            </p>
          </div>
          <div className="phase-hubs-grid">
            {hubs.map(([en, city, desc]) => (
              <article key={en}>
                <p className="phase-kicker">{en}</p>
                <h3>{city}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="phase-env" aria-labelledby="phase-env-title">
        <div className="wrap">
          <div className="phase-env-head">
            <p className="phase-kicker">HOW WE WORK</p>
            <h2 id="phase-env-title">{t('在这里，研究如何真正发生', 'How serious research happens here')}</h2>
          </div>
          <div className="phase-env-grid">
            <nav className="phase-env-nav" aria-label={t('工作方式与投研文化', 'Working culture pillars')}>
              {environment.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`phase-env-tab${activeHabit === idx ? ' is-active' : ''}`}
                  aria-expanded={activeHabit === idx}
                  onMouseEnter={() => { if (isHoverCapable()) setActiveHabit(idx); }}
                  onFocus={() => setActiveHabit(idx)}
                  onClick={() => setActiveHabit(idx)}
                >
                  <span>
                    <strong>{item.title}</strong>
                    <em>{item.summary}</em>
                  </span>
                  <span className="phase-env-arrow" aria-hidden="true">→</span>
                </button>
              ))}
            </nav>
            <div className="phase-env-detail" key={currentEnv.id}>
              <p className="phase-kicker">{currentEnv.kicker}</p>
              <h3>{currentEnv.title}</h3>
              <p className="phase-env-body">{currentEnv.body}</p>
              <p className="phase-env-note">{currentEnv.note}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="phase-roles phase-section" id="open-roles" aria-labelledby="phase-roles-title">
        <div className="wrap">
          <div className="phase-heading">
            <div>
              <p className="phase-kicker">OPEN ROLES</p>
              <h2 id="phase-roles-title">{t('开放研究与工程岗位', 'Open Research & Engineering Roles')}</h2>
            </div>
            <p>
              {t(
                '面向全职社招、顶尖高校应届生与常年研究实习生。一份投递将自动纳入全部合适方向的综合评估。',
                'Open to experienced professionals, new graduates and rolling research interns. A single application is considered across all relevant teams.'
              )}
            </p>
          </div>

          <div className="phase-role-filters" role="region" aria-label={t('筛选开放岗位', 'Filter open roles')}>
            <div className="phase-filter-group">
              <span>{t('职能方向', 'DISCIPLINE')}</span>
              <div>
                {[
                  ['all', t('全部', 'All')],
                  ['macro', t('宏观与产业', 'Macro & Fundamental')],
                  ['quant', t('量化研究', 'Quantitative')],
                  ['engineering', t('基础设施工程', 'Engineering')],
                ].map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className={deptFilter === val ? 'is-active' : ''}
                    onClick={() => setDeptFilter(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="phase-filter-group">
              <span>{t('候选人类型', 'TRACK')}</span>
              <div>
                {[
                  ['all', t('全部', 'All')],
                  ['experienced', t('全职 · 社招', 'Experienced')],
                  ['campus', t('校招与实习', 'Students & New Grads')],
                ].map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className={trackFilter === val ? 'is-active' : ''}
                    onClick={() => setTrackFilter(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="phase-filter-group">
              <span>{t('意向城市', 'LOCATION')}</span>
              <div>
                {[
                  ['all', t('全部', 'All')],
                  ['beijing', t('北京', 'Beijing')],
                  ['hongkong', t('香港', 'Hong Kong')],
                  ['newyork', t('纽约', 'New York')],
                ].map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className={locFilter === val ? 'is-active' : ''}
                    onClick={() => setLocFilter(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="phase-role-list">
            {filteredRoles.length === 0 ? (
              <div className="phase-role-empty">
                <p>{t('当前筛选条件下暂无对应条目。您可直接重置筛选，或通过开放性投递与我们建立联系。', 'No roles match the selected filters. Clear filters or reach out for general consideration.')}</p>
                <button
                  type="button"
                  onClick={() => { setDeptFilter('all'); setTrackFilter('all'); setLocFilter('all'); }}
                >
                  {t('重置全部筛选', 'Reset filters')}
                </button>
              </div>
            ) : (
              filteredRoles.map(roleItem => {
                const expanded = openRole === roleItem.id;
                return (
                  <article key={roleItem.id} className={`phase-role-item${expanded ? ' is-open' : ''}`}>
                    <button
                      type="button"
                      className="phase-role-trigger"
                      aria-expanded={expanded}
                      aria-controls={`role-panel-${roleItem.id}`}
                      onClick={() => setOpenRole(expanded ? '' : roleItem.id)}
                    >
                      <span className="phase-role-main">
                        <span className="phase-role-dept">{roleItem.departmentLabel[locale]}</span>
                        <strong>{roleItem.title[locale]}</strong>
                      </span>
                      <span className="phase-role-meta">
                        <span>{roleItem.trackLabel[locale]}</span>
                        <em>{roleItem.locationLabel[locale]}</em>
                      </span>
                      <span className="phase-role-plus" aria-hidden="true" />
                    </button>

                    <div id={`role-panel-${roleItem.id}`} className="phase-role-collapse" aria-hidden={!expanded}>
                      <div className="phase-role-body">
                        <p className="phase-role-summary">{roleItem.summary[locale]}</p>
                        <div className="phase-role-cols">
                          <div>
                            <h4>{t('你将参与的工作', 'What You Will Work On')}</h4>
                            <ul>
                              {roleItem.work[locale].map(line => <li key={line}>{line}</li>)}
                            </ul>
                          </div>
                          <div>
                            <h4>{t('我们期待的你', 'What We Look For')}</h4>
                            <ul>
                              {roleItem.lookingFor[locale].map(line => <li key={line}>{line}</li>)}
                            </ul>
                          </div>
                        </div>
                        <div className="phase-role-actions">
                          <SlashButton
                            href={`${route(locale, 'contact')}?topic=careers&role=${roleItem.id}`}
                            tone="dark"
                          >
                            {t('申请此岗位', 'Apply for this role')}
                          </SlashButton>
                          <span className="phase-role-email-hint">
                            {t('或直接发送简历至 contact@hengfengcap.com', 'Or email your resume to contact@hengfengcap.com')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      <section className="phase-hiring phase-section" aria-labelledby="phase-hiring-title">
        <div className="wrap">
          <div className="phase-heading">
            <div>
              <p className="phase-kicker">HOW WE HIRE</p>
              <h2 id="phase-hiring-title">{t('交流与评估流程', 'The Hiring Experience')}</h2>
            </div>
            <p>
              {t(
                '透明、直接、以真实问题为核心。整个过程由投研与工程团队直接参与，重视深度思考而非应试技巧。',
                'Direct, transparent and centered on real problems—led by researchers and engineers who value depth of thought over rehearsed answers.'
              )}
            </p>
          </div>
          <div className="phase-hiring-grid">
            {HIRING_STEPS.map(s => (
              <article key={s.code}>
                <p className="phase-hiring-step"><span>{s.step}</span><em>{s.code}</em></p>
                <h3>{s.title[locale]}</h3>
                <p>{s.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="phase-talent-close phase-section">
        <div className="wrap">
          <p className="phase-kicker">DIRECT CONVERSATIONS</p>
          <h2>{t('如果这些标准与你契合，欢迎直接与我们对话。', 'If these standards resonate, we welcome a direct conversation.')}</h2>
          <p>
            {t(
              '无论你来自顶级买方机构、科研院所还是顶尖高校，只要你在宏观研究、产业链调研、量化建模或工程基础设施上有扎实的独立思考，都欢迎与恒峰团队建立长期联系。',
              'Whether you come from a leading investment firm, research lab or university, if you bring independent depth in macro, field industry research, quantitative modelling or engineering, we welcome a lasting dialogue.'
            )}
          </p>
          <SlashButton href={`${route(locale, 'contact')}?topic=careers`} tone="dark">
            {t('联系恒峰团队', 'Connect with our team')}
          </SlashButton>
        </div>
      </section>
    </>
  );
}
