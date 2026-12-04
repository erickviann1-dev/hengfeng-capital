import React, { useEffect, useRef, useState } from 'react';
import { route } from './content';
import { HomeCulture } from './HomeCulture';
import { viewArticles } from './viewsContent';
import { heroMedia, localHeroFallback } from './heroMedia';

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

/* Section 1: Airy architectural editorial chapter on light canvas (no bulky dark box right after dark Hero) */
function PlatformShowcase({ locale }) {
  const t = tr(locale);
  const pillars = [
    [t('宏观周期研究', 'Macro Cycle Research'), t('追踪主要经济体政策路径、利率结构与跨境资本流动。', 'Tracking policy paths, rate structures and cross-border capital flows.')],
    [t('量化实证验证', 'Quantitative Validation'), t('以经济逻辑提出假设，以样本外验证与交易成本检验信号。', 'Testing economically grounded hypotheses out of sample under real trading costs.')],
    [t('跨市场风险预算', 'Cross-Market Risk Budgets'), t('将研究判断转化为可执行、可审计的组合敞口与流动性约束。', 'Translating research into executable exposures governed by strict liquidity limits.')],
  ];

  return (
    <section id="platform" className="mlp-platform" aria-labelledby="mlp-platform-title">
      <div className="wrap">
        <div className="mlp-statement">
          <div className="mlp-statement-copy">
            <p className="phase-kicker">ABOUT HENGFENG CAPITAL</p>
            <h2 id="mlp-platform-title">
              {t(<>独立判断，<br />系统协同</>, <>Independent judgment.<br />Integrated discipline.</>)}
            </h2>
            <p>
              {t(
                '恒峰资本聚焦全球宏观与量化权益研究，以审慎的风险预算与长期主义视角应对复杂市场周期。',
                'Hengfeng Capital focuses on global macro and quantitative equity research, navigating market cycles with disciplined risk budgets and a long-term horizon.'
              )}
            </p>
          </div>
          <div className="mlp-statement-visual">
            <SlashLattice />
          </div>
        </div>

        <div className="mlp-editorial-split">
          <figure className="mlp-editorial-media">
            <img
              src="/assets/city-new-york-v3.webp"
              alt={t('暮色中的纽约天际线', 'New York skyline at dusk')}
              loading="lazy"
            />
            <figcaption>
              <span>GLOBAL PERSPECTIVE · CROSS-MARKET RESEARCH</span>
              <span>HENGFENG CAPITAL</span>
            </figcaption>
          </figure>

          <div className="mlp-editorial-panel">
            <p className="mlp-editorial-lead">
              {t(
                '将全球宏观洞察、量化实证方法与组合纪律连接在同一套机构化决策框架之中。',
                'Connecting global macro insight, quantitative evidence and portfolio discipline within one institutional decision framework.'
              )}
            </p>
            <dl className="mlp-editorial-pillars">
              {pillars.map(([title, desc], i) => (
                <div key={title}>
                  <dt>
                    <span>0{i + 1}</span>
                    {title}
                  </dt>
                  <dd>{desc}</dd>
                </div>
              ))}
            </dl>
            <div className="mlp-editorial-actions">
              <SlashButton href={route(locale, 'about')} tone="dark">
                {t('了解恒峰资本', 'About Hengfeng Capital')}
              </SlashButton>
              <a className="mlp-editorial-sublink" href={`${route(locale, 'strategies')}#investment-process`}>
                <span>{t('探索投资方法', 'Explore our approach')}</span>
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 2: Millennium `.accgrid` DNA — Balanced Staggered Solid-Color Accordion */
function StrategyAccordion({ locale }) {
  const t = tr(locale);
  const [openIndex, setOpenIndex] = useState(-1);
  const items = [
    {
      id: 'global-macro',
      num: '01',
      title: t('全球宏观', 'Global Macro'),
      en: 'Global Macro',
      tags: t('政策周期 · 资本流动 · 跨资产定价', 'Policy cycles · Capital flows · Cross-asset pricing'),
      body: t(
        '从政策周期、资本流动与跨资产定价中形成独立判断，捕捉主要经济体周期错位带来的结构性机会。',
        'Independent judgment across policy cycles, capital flows and cross-asset pricing across major economies.'
      ),
      accent: 'dark',
    },
    {
      id: 'quantitative',
      num: '02',
      title: t('量化权益', 'Quantitative Equity'),
      en: 'Quantitative Equity',
      tags: t('统计建模 · 样本外验证 · 组合优化', 'Statistical modelling · Out-of-sample tests · Optimisation'),
      body: t(
        '以经济逻辑提出假设，通过多维数据建模、样本外验证与交易成本约束构建稳健权益信号。',
        'Economically grounded hypotheses tested through out-of-sample validation and real-world trading constraints.'
      ),
      accent: 'bronze',
    },
    {
      id: 'fixed-income',
      num: '03',
      title: t('固定收益', 'Fixed Income'),
      en: 'Fixed Income',
      tags: t('利率路径 · 收益率曲线 · 融资条件', 'Rate paths · Yield curves · Funding conditions'),
      body: t(
        '围绕利率周期、收益率曲线形态与融资条件演变，在久期风险与跨市场利差中寻找审慎回报。',
        'Researching rates, yield curves and funding conditions across sovereign and credit markets.'
      ),
      accent: 'dark',
    },
    {
      id: 'equity-arbitrage',
      num: '04',
      title: t('股权套利', 'Equity Arbitrage'),
      en: 'Equity Arbitrage',
      tags: t('关联定价 · 事件驱动 · 对冲与流动性', 'Relative pricing · Event dynamics · Hedging & liquidity'),
      body: t(
        '结合基本面洞察与量化工具，在事件进展、对冲成本与流动性约束下捕捉关联证券的相对价值。',
        'Combining fundamental insight with quantitative tools to assess relative value under event and liquidity constraints.'
      ),
      accent: 'dark',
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
            <span className="mlp-acc-num">{item.num}</span>
            <strong>{item.title}</strong>
            {locale === 'zh' && <em lang="en">{item.en}</em>}
            <span className="mlp-acc-tags">{item.tags}</span>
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
            <a className="mlp-acc-link" href={`${route(locale, 'strategies')}#${item.id}`} tabIndex={expanded ? 0 : -1}>
              <span>{t('深入阅读策略框架', 'Explore strategy')}</span>
              <Arrow />
            </a>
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
              {t('以多元方法，理解复杂市场', 'Different disciplines. A shared standard.')}
            </h2>
          </div>
          <p className="mlp-accgrid-lead">
            {t(
              '四条核心研究与策略脉络，在统一的流动性评估与独立风险预算下演进，兼顾独立判断与组合协同。',
              'Four core research and strategy disciplines evolving under shared liquidity assessment and independent risk budgets.'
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
              <div>
                <p className="mlp-acc-summary-kicker">FULL COVERAGE</p>
                <h3>{t('探索完整策略与决策流程', 'Explore full strategy coverage & process')}</h3>
              </div>
              <span className="mlp-acc-summary-cta">
                <span>{t('全部投资策略', 'All strategies')}</span>
                <Arrow />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 3: Full-bleed Alpine Peak Risk Chapter with Millennium `//` manifesto */
function Risk({ locale }) {
  const t = tr(locale);
  const pillars = [
    {
      title: t('风险为先', 'Risk First'),
      body: t(
        '在评估潜在回报之前，先识别可能损失、共同风险来源与极端情景下的损失路径。',
        'Identify possible loss, shared risk drivers and downside paths before assessing potential return.'
      ),
    },
    {
      title: t('审慎配置', 'Prudent Allocation'),
      body: t(
        '让仓位规模与资产流动性、融资条件及独立风险预算严格匹配。',
        'Align position sizing with liquidity depth, funding terms and independent risk budgets.'
      ),
    },
    {
      title: t('持续复核', 'Ongoing Review'),
      body: t(
        '持续跟踪敞口、相关性与交易执行成本，随市场结构演变及时修正假设。',
        'Continuously monitor exposures, correlations and execution costs as market structure evolves.'
      ),
    },
  ];

  return (
    <section className="phase-risk" aria-labelledby="phase-risk-title">
      <div className="phase-risk-backdrop" aria-hidden="true">
        <img src="/assets/mountains.webp" alt="" loading="lazy" />
        <div className="phase-risk-veil" />
      </div>
      <div className="wrap phase-risk-inner">
        <div className="phase-risk-top">
          <div>
            <p className="phase-kicker">RISK &amp; INVESTMENT DISCIPLINE</p>
            <h2 id="phase-risk-title">
              {t(<>以研究为起点，<br />以纪律为边界</>, <>Research at the core.<br />Discipline at every step.</>)}
            </h2>
          </div>
          <SlashButton href={`${route(locale, 'strategies')}#risk-management`} tone="light">
            {t('风险管理框架', 'Risk framework')}
          </SlashButton>
        </div>

        <div className="phase-risk-pillars">
          {pillars.map(p => (
            <article className="phase-risk-pillar" key={p.title}>
              <h3>{p.title}</h3>
              <p className="phase-risk-desc">{p.body}</p>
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
  const articles = viewArticles.slice(0, 4);
  const a = articles[index];

  return (
    <section className="mlp-insights" id="selected-research" aria-labelledby="mlp-insights-heading">
      <div className="wrap">
        <div className="mlp-insights-head">
          <div>
            <p className="phase-kicker">SELECTED INSIGHTS</p>
            <h2 id="mlp-insights-heading">{t('以研究，回应市场', 'Perspectives grounded in research')}</h2>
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
          {t(<>与独立思考者，<br />共赴长期主义</>, <>Independent minds.<br />Long-term dialogue.</>)}
        </h2>
        <div className="mlp-promo-actions">
          <SlashButton href={route(locale, 'culture')} tone="dark">
            {t('文化与人才', 'Culture & Careers')}
          </SlashButton>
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
  const values = [
    [t('研究驱动，独立思考', 'Research-driven. Independent-minded.'), t('从假设提出到样本外检验，让证据决定观点的权重。', 'From hypotheses to out-of-sample tests, evidence determines the weight of a view.')],
    [t('透明复盘，尊重分歧', 'Open review. Respectful debate.'), t('清晰表达判断，认真倾听反方证据，为修正留出空间。', 'Express judgments clearly, consider opposing evidence and leave room to revise.')],
    [t('审慎承诺，长期共赢', 'Careful commitments. Lasting partnerships.'), t('明确职责与边界，以持续行动回应合作伙伴的信任。', 'Define responsibilities and boundaries, earning trust through consistent action.')],
  ];
  const tracks = [
    [
      'MACRO & STRATEGY',
      t('全球宏观与策略研究', 'Macro & Strategy Research'),
      t('面向具备跨资产周期洞察、独立分析框架与严谨定价逻辑的研究伙伴。', 'For researchers with cross-asset insight, independent analytical frameworks and rigorous pricing discipline.'),
      t('宏观周期 · 跨资产定价 · 基本面研究', 'Macro cycles · Cross-asset pricing · Fundamentals'),
    ],
    [
      'QUANTITATIVE RESEARCH',
      t('量化研究与模型构建', 'Quantitative Research'),
      t('从复杂市场数据中提炼统计规律，重视样本外验证与风险归因。', 'Extract robust statistical patterns from complex data, with an emphasis on validation and risk attribution.'),
      t('统计建模 · 因子与信号 · 组合优化', 'Statistical modelling · Signals · Portfolio optimisation'),
    ],
    [
      'ENGINEERING & INFRASTRUCTURE',
      t('数据与交易基础设施', 'Engineering & Infrastructure'),
      t('面向追求高可靠与工程质量的软件及数据工程师，共同构建投研底座。', 'For software and data engineers committed to reliability and quality in research infrastructure.'),
      t('数据管线 · 执行系统 · 风险监控', 'Data pipelines · Execution systems · Risk monitoring'),
    ],
  ];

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
          {t(<>独立思考，<br />与长期同行者共事</>, <>Independent minds.<br />A shared long-term perspective.</>)}
        </h1>
        <p>
          {t(
            '我们致力于打造扁平、开放、以研究与逻辑为标尺的投研环境。决定观点权重的是证据与严谨度，而非层级。',
            'We seek an open, collaborative research environment where evidence and rigorous reasoning give a view its weight.'
          )}
        </p>
      </section>

      <section className="phase-values wrap">
        {values.map(([title, desc]) => (
          <article key={title}>
            <h2>{title}</h2>
            <p>{desc}</p>
          </article>
        ))}
      </section>

      <section className="phase-tracks phase-section">
        <div className="wrap">
          <div className="phase-heading">
            <div>
              <p className="phase-kicker">WHO WE WORK WITH</p>
              <h2>{t('我们在寻找的同行者', 'People we want to work with')}</h2>
            </div>
            <p>{t('围绕共同的专业标准，保持长期开放的对话。', 'An ongoing conversation around shared professional standards.')}</p>
          </div>
          <div className="phase-track-grid">
            {tracks.map(([en, title, desc, tags], i) => (
              <a
                href={`${route(locale, 'contact')}?topic=careers&track=${['macro', 'quant', 'engineering'][i]}`}
                className="phase-track"
                key={en}
              >
                <p className="phase-kicker">0{i + 1} · {en}</p>
                <h3>{title}</h3>
                <p>{desc}</p>
                <div className="phase-track-tags">{tags}</div>
                <span className="phase-card-foot">
                  <span>{t('开启对话', 'Start a conversation')}</span>
                  <Arrow />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="phase-talent-close phase-section">
        <div className="wrap">
          <p className="phase-kicker">START A CONVERSATION</p>
          <h2>{t('开启长期对话', 'Start a lasting conversation')}</h2>
          <p>
            {t(
              '我们常年欢迎投研、量化与工程人才与我们保持联系。期待了解您的研究思考、技术经历或合作构想。',
              'We welcome conversations with research, quantitative and engineering talent. Share your research thinking, technical experience or ideas for collaboration.'
            )}
          </p>
          <SlashButton href={`${route(locale, 'contact')}?topic=careers`} tone="dark">
            {t('提交人才联络意向', 'Share your interest')}
          </SlashButton>
        </div>
      </section>
    </>
  );
}
