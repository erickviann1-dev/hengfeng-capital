import React, { useEffect, useRef } from 'react';
import { pageInfo, route, strategies, principles, researchPortfolio } from './content';
import { ContactForm } from './ContactForm';
import { InvestmentPrinciples } from './InvestmentPrinciples';
import { GlobalResearchMap } from './GlobalResearchMap';
import { StrategyPlatform } from './StrategyPlatform';
import { ResponsibilityCulture } from './ResponsibilityCulture';
import './about-editorial.css';

const copy = locale => (zh, en) => locale === 'zh' ? zh : en;
function Arrow() { return <svg className="arrow" viewBox="0 0 32 16" aria-hidden="true"><path d="M0 8h29M23 2l6 6-6 6"/></svg>; }
function Link({ href, children }) { return <a className="text-link" href={href}>{children}<Arrow/></a>; }
function PageTitle({ locale, page, subtitle, description, children }) {
  const t = copy(locale);
  return <section className="inner-hero institutional-title"><div className="wrap">
    <nav className="breadcrumbs" aria-label={t('面包屑导航', 'Breadcrumb')}><a href={route(locale)}>{t('首页', 'Home')}</a><span aria-hidden="true">/</span><span aria-current="page">{pageInfo[page][locale]}</span></nav>
    <h1>{pageInfo[page][locale]}</h1>
    {locale === 'zh' && <p className="english" lang="en">{subtitle}</p>}
    {description && <p className="inner-deck">{description}</p>}
    {children}
  </div></section>;
}
function Next({ locale, page }) {
  const t = copy(locale);
  return <section className="inner-next"><div className="wrap"><p className="next-label">{t('继续了解恒峰资本', 'Explore Hengfeng Capital')}</p><a className="next-page" href={route(locale, page)}><h2>{pageInfo[page][locale]}</h2><Arrow/></a></div></section>;
}

export function InstitutionalAbout({ locale }) {
  const t = copy(locale);
  const reelRef = useRef(null);

  useEffect(() => {
    const video = reelRef.current;
    if (!video) return;
    const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      video.pause();
      return;
    }
    const p = video.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {});
    }
  }, []);

  const firmDossier = [
    ['FIRM PROFILE', t('立足亚洲、面向全球的多策略投资管理机构', 'Asia-rooted, globally mandated multi-strategy investment firm')],
    ['CORE STRATEGIES', t('全球宏观 · 量化权益 · 跨资产定价', 'Global Macro · Quantitative Equity · Cross-Asset Pricing')],
    ['RESEARCH STANDARD', t('事前证伪 · 产业一线核查 · 样本外实证', 'Ex-Ante Falsification · Field Checks · Out-of-Sample Proof')],
    ['CAPITAL DISCIPLINE', t('容量上限优先于规模 · 情景加权风控', 'Capacity Over Scale · Scenario-Weighted Risk Budgeting')],
    ['PARTNER ETHOS', t('审慎选择具备跨周期耐心的长期机构伙伴', 'Selective alignment with long-horizon institutional capital')],
    ['GLOBAL HUBS', t('北京 · 香港 · 纽约', 'Beijing · Hong Kong · New York')],
  ];

  const partnerStandards = [
    [
      'ALIGNMENT ON METHOD',
      t('方法论同频', 'Alignment on Method'),
      t(
        '理解宏观路径分析、一线产业核查与系统化实证的运行规律，不以单一季度的市场噪音干扰既定投资纪律。',
        'A shared understanding of macro path analysis, primary industry checks and systematic validation—never letting single-quarter noise override discipline.'
      ),
    ],
    [
      'CAPACITY OVER SCALE',
      t('容量优先于规模', 'Capacity Over Scale'),
      t(
        '每项策略都有真实的流动性深度与交易成本边界。我们主动管理容量上限，绝不为资产规模扩张稀释长期回报质量。',
        'Every strategy faces real liquidity and trading-cost limits. We govern capacity deliberately rather than allowing asset gathering to dilute return quality.'
      ),
    ],
    [
      'CLARITY OF MANDATE',
      t('透明而坦诚的边界', 'Clarity of Mandate'),
      t(
        '在合作之初即明确风险预算、极端情景损失路径与沟通口径——不迎合短期情绪，不作脱离市场现实的收益承诺。',
        'Risk budgets, stress-scenario loss paths and reporting standards are defined upfront—with candid dialogue and zero short-term return promises.'
      ),
    ],
    [
      'MULTI-CYCLE HORIZON',
      t('穿越周期的耐心', 'Multi-Cycle Horizon'),
      t(
        '真正的复利需要时间检验。我们优先向具备长久期资本属性、愿意共同穿越完整经济与市场周期的机构伙伴开放合作。',
        'Durable compounding requires time. We prioritize long-horizon institutional capital willing to stay aligned across full economic and market cycles.'
      ),
    ],
  ];

  return (
    <div className="about-monograph">
      <section className="about-cinema-hero" aria-label={t('关于恒峰资本', 'About Hengfeng Capital')}>
        <div className="about-cinema-media" aria-hidden="true">
          <img
            className="about-cinema-poster"
            src="/assets/about-firm-reel-poster.jpg"
            alt=""
            width="1600"
            height="760"
            fetchPriority="high"
            decoding="sync"
          />
          <video
            ref={reelRef}
            className="about-cinema-video"
            src="/assets/video/about-firm-reel-v4.mp4"
            poster="/assets/about-firm-reel-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            tabIndex="-1"
            aria-hidden="true"
          />
          <div className="about-cinema-scrim" />
        </div>

        <div className="wrap about-cinema-inner">
          <nav className="breadcrumbs breadcrumbs--light" aria-label={t('面包屑导航', 'Breadcrumb')}>
            <a href={route(locale)}>{t('首页', 'Home')}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{pageInfo.about[locale]}</span>
          </nav>

          <header className="about-cinema-masthead">
            <p className="about-kicker about-kicker--lined about-kicker--light">THE FIRM · HENGFENG CAPITAL</p>
            <h1>
              {t(
                <>以独立判断定义标准，<br />只与理解长期价值的资本同行。</>,
                <>Defined by independent judgment.<br />Aligned with capital built for the long term.</>
              )}
            </h1>
          </header>

          <div className="about-cinema-bar">
            <span className="about-cinema-meta">
              {t('全球宏观 · 量化权益 · 北京 · 香港 · 纽约', 'GLOBAL MACRO · QUANTITATIVE EQUITY · BEIJING · HONG KONG · NEW YORK')}
            </span>
          </div>
        </div>
      </section>

      <section className="about-map-band about-map-band--lead">
        <div className="wrap">
          <GlobalResearchMap locale={locale} />
        </div>
      </section>

      <section className="about-letter-section">
        <div className="wrap">
          <div className="about-letter-spread">
            <article className="about-letter-body" aria-labelledby="about-letter-kicker">
              <p className="about-letter-tag" id="about-letter-kicker">
                {t('致长期同行者', 'A NOTE ON BUILDING HENGFENG')}
              </p>
              <p className="about-letter-lead">
                {t(
                  '资本市场从不缺少喧嚣的观点；真正稀缺的，是在周期切换与流动性骤变之前，依然守住研究与风控尺度的机构。',
                  'Capital markets are never short of loud narratives. What remains genuinely scarce is an institution that holds its research and risk discipline before cycles turn and liquidity shifts.'
                )}
              </p>
              <p>
                {t(
                  '恒峰资本的建立，源于一个清晰而笃定的认知：国际视角常难以穿透亚洲实体产业链的一线边际变化，而本土经验又容易低估美元流动性、主权财政边界与跨市场微观结构的传导力量。我们选择站在这两套定价体系的交汇处，把宏观路径分析、产业链一线核查与系统化量化实证纳入同一套框架之内。',
                  'Hengfeng Capital was built on a clear observation: offshore capital often misses ground-level inflections across Asian supply chains, while local views can underestimate dollar liquidity, sovereign fiscal constraints and cross-market microstructure. We operate deliberately at the intersection of both pricing systems—uniting macro path analysis, primary field checks and systematic empirical research inside one framework.'
                )}
              </p>
              <p>
                {t(
                  '在恒峰，我们刻意保持克制。我们不以管理规模的扩张定义成功，不以短期净值博弈迎合市场情绪，也不把任何历史回测或宏大叙事视为终局答案。每一笔资本配置之前，我们都先界定极端情景下的损失路径、真实流动性深度与足以推翻既有假设的证伪清单。',
                  'Restraint is intentional at Hengfeng. We do not measure success by asset gathering, we do not chase short-term sentiment, and we never treat a backtest or macro narrative as a final answer. Before deploying capital, we establish stress-scenario loss paths, realistic liquidity limits and explicit criteria that would falsify our thesis.'
                )}
              </p>
              <p>
                {t(
                  '我们深信，资本的属性决定了一家机构能够走多远。恒峰主动管理策略容量上限，只向真正理解研究方法、尊重风控边界并具备跨周期耐心的长期机构伙伴开放合作。时间会淘汰噪音，而独立判断与纪律终将兑现复利。',
                  'The quality of capital determines how far an investment firm can endure. We govern capacity deliberately, partnering only with long-horizon institutions that understand our method and respect risk boundaries. Time filters out noise; independent judgment and discipline endure.'
                )}
              </p>
              <footer className="about-letter-signoff">
                <span>{t('恒峰资本', 'Hengfeng Capital')}</span>
                <em>BEIJING · HONG KONG · NEW YORK</em>
              </footer>
            </article>

            <aside className="about-dossier" aria-labelledby="about-dossier-title">
              <p className="about-dossier-head" id="about-dossier-title">
                <span>FIRM DOSSIER</span>
                <em>{t('机构档案', 'OVERVIEW')}</em>
              </p>
              <dl className="about-dossier-list">
                {firmDossier.map(([en, val]) => (
                  <div key={en}>
                    <dt>{en}</dt>
                    <dd>{val}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="about-manifesto wrap" aria-labelledby="about-manifesto-title">
        <div className="about-manifesto-grid">
          <div>
            <p className="about-kicker">OUR CONVICTION</p>
            <h2 id="about-manifesto-title">{t('我们不为共识而存在', 'We do not exist to echo consensus')}</h2>
          </div>
          <div className="about-manifesto-copy">
            <p>
              {t(
                '我们关注财政约束、货币信用、资金条件与资产定价之间的真实传导。宏观研究通过事件驱动的路径分析厘清市场正在定价的前提，产业链一线调研核查毛利边际与供给节奏，量化方法则在不同样本与市场状态下检验研究假设是否稳健。',
                'We study how fiscal constraints, monetary credibility, funding conditions and industry fundamentals flow into asset prices. Event-driven macro path analysis clarifies what markets are pricing, field supply-chain checks verify margin inflections, and quantitative research tests robustness across market regimes.'
              )}
            </p>
            <p>
              {t(
                '研究结论只有能够落实到组合配置，才具有投资价值。我们在建仓前先界定极端情景下的损失路径、流动性深度与对冲成本，采用情景加权仓位而非单边押注，并事先写明足以推翻核心判断的证伪清单。',
                'Research becomes investable only when translated into portfolio architecture. Before deploying capital, we define stress-scenario loss paths, market depth and hedging costs, favor scenario-weighted sizing over single-path bets, and establish explicit falsification criteria in advance.'
              )}
            </p>
            <p>
              {t(
                '我们不把模型输出、历史回测或宏大叙事视为最终答案。持续监测、研究假设与修订记录、决策归因及事后检验，帮助我们在复杂波动中区分短期流动冲击与基本面变化，让研究、组合构建与执行始终遵循一致的纪律。',
                'We never treat model output, backtests or macro narratives as final answers. Ongoing monitoring, versioned assumption logs, decision attribution and ex-post review keep research, portfolio construction and execution under one discipline.'
              )}
            </p>
          </div>
        </div>

        <div className="about-diptych">
          <figure className="about-diptych-primary">
            <div className="about-diptych-frame">
              <img
                src="/assets/about-research-floor.jpg"
                alt={t('明净高空投研工作区，两位买方研究员正围绕多屏量化与宏观数据终端展开讨论', 'Sunlit high-rise investment research floor with two researchers reviewing quantitative and macro charts across multi-monitor workstations')}
                loading="lazy"
              />
            </div>
            <figcaption>
              <span>GLOBAL RESEARCH FLOOR</span>
              <p>{t('宏观、产业与量化研究在同一套数据底座与风控尺度下高效协同。', 'Macro, fundamental and quantitative researchers collaborating on one shared data and risk platform.')}</p>
            </figcaption>
          </figure>

          <figure className="about-diptych-secondary">
            <div className="about-diptych-frame">
              <img
                src="/assets/about-team-meeting.jpg"
                alt={t('投研小组围坐玻璃会议室展开专注讨论', 'Investment research team discussing findings inside a glass-walled conference room')}
                loading="lazy"
              />
            </div>
            <figcaption>
              <span>INVESTMENT TEAM BRIEFING</span>
              <p>{t('围绕核心假设、反方证据与风险边界的常态化投研讨论。', 'Regular research reviews testing core theses, counter-evidence and risk limits.')}</p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="about-teams-dark" id="research-team" aria-labelledby="research-team-title">
        <div className="wrap">
          <header className="about-teams-head">
            <div>
              <p className="about-kicker">OUR TEAMS</p>
              <h2 id="research-team-title">
                {t(<>汇聚独立的专业判断，<br />约束在同一套风控尺度之下。</>, <>Independent expertise.<br />One shared risk standard.</>)}
              </h2>
            </div>
            <p>
              {t(
                '恒峰资本汇聚具备全球顶尖院校与买方背景的研究与工程人才。全球宏观与量化团队各有专长，将对经济周期、政策与资本流动的深入分析，与严格的数据实证和模型验证相结合，以独立研究支持组合构建。',
                'Hengfeng Capital brings together researchers and engineers from leading global universities and buy-side institutions, uniting macro cycle analysis with rigorous empirical testing and portfolio construction.'
              )}
            </p>
          </header>

          <div className="about-teams-split">
            <article className="about-team-col">
              <p className="about-kicker">GLOBAL MACRO</p>
              <h3>{t('全球宏观团队', 'Global Macro Team')}</h3>
              <p className="about-team-thesis">{t('理解周期演变，研判跨资产定价。', 'Understanding cycles. Interpreting cross-asset pricing.')}</p>
              <p className="about-team-desc">
                {t(
                  '围绕增长、通胀、财政与货币边界以及跨境资本流动，研究主要经济体之间的相互作用，识别市场预期与基本面变化之间的偏差，并评估其对资产配置与组合风险的传导。',
                  'We study growth, inflation, fiscal and monetary boundaries, and cross-border capital flows across major economies, identifying gaps between consensus pricing and changing fundamentals.'
                )}
              </p>
              <a className="about-dark-link" href={route(locale, 'macro')}>
                <span>{t('探索全球宏观框架', 'Explore global macro framework')}</span>
                <Arrow />
              </a>
            </article>

            <article className="about-team-col">
              <p className="about-kicker">QUANTITATIVE RESEARCH</p>
              <h3>{t('量化研究团队', 'Quantitative Research Team')}</h3>
              <p className="about-team-thesis">{t('以严谨验证，推进系统化投资。', 'Rigorous validation. Systematic investing.')}</p>
              <p className="about-team-desc">
                {t(
                  '从经济逻辑与市场微观结构出发，将投资假设转化为可复现、可审计的系统化研究。通过时点数据检验、条件随机对照与真实交易成本核算，评估信号的长期稳健性。',
                  'We turn economically grounded hypotheses into reproducible, auditable systematic research—testing signals through point-in-time data audits, conditional random controls and realized trading costs.'
                )}
              </p>
              <a className="about-dark-link" href={route(locale, 'quant')}>
                <span>{t('探索量化权益框架', 'Explore quantitative framework')}</span>
                <Arrow />
              </a>
            </article>
          </div>

          <div className="about-teams-shared">
            <div>
              <p className="about-kicker">PORTFOLIO CONSTRUCTION &amp; RISK</p>
              <h3>{t('组合构建与风险管理', 'Portfolio Construction & Risk Management')}</h3>
            </div>
            <div>
              <p className="about-team-thesis">{t('让研究判断落实于严苛的资本配置纪律。', 'Translating conviction into disciplined capital allocation.')}</p>
              <p className="about-team-desc">
                {t(
                  '宏观与量化团队共同评估投资机会，结合研究依据的可靠程度、资产相关性、市场深度与对冲成本确定仓位及风险预算，并通过压力情景与持续复核动态调整组合。',
                  'Our macro and quantitative teams jointly evaluate opportunities, calibrating position sizes and risk budgets against evidence quality, correlations, market depth and hedging costs.'
                )}
              </p>
              <a className="about-dark-link" href={route(locale, 'strategies') + '#risk-management'}>
                <span>{t('了解组合风险约束', 'Our portfolio risk process')}</span>
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="about-selective" aria-labelledby="about-selective-title">
        <div className="wrap">
          <div className="about-selective-head">
            <div>
              <p className="about-kicker">SELECTIVE PARTNERSHIPS</p>
              <h2 id="about-selective-title">
                {t('资本的属性，决定策略能够走多远。', 'The quality of capital defines how far a strategy can compound.')}
              </h2>
            </div>
            <p>
              {t(
                '恒峰资本不以规模扩张为目标，而以长期风险调整后回报质量为唯一标尺。我们主动管理策略容量，只与真正理解研究方法、尊重风控纪律并具备跨周期耐心的长期机构资本建立深度伙伴关系。',
                'Hengfeng Capital measures success by long-term risk-adjusted return quality rather than asset growth. We manage capacity selectively, partnering only with long-horizon institutional capital aligned on method and risk discipline.'
              )}
            </p>
          </div>

          <div className="about-selective-grid">
            {partnerStandards.map(([en, title, desc]) => (
              <article key={en}>
                <p className="about-kicker">{en}</p>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>

          <figure className="about-partners-plate">
            <div className="about-partners-plate-frame">
              <img
                src="/assets/about-private-boardroom.jpg"
                alt={t('云层之上的私密合伙人会议室，长条烟熏橡木桌面向澄明高空与远方金融天际线', 'Private partners boardroom high above sunlit clouds and distant financial skyline spires')}
                loading="lazy"
              />
            </div>
            <figcaption className="about-plate-caption">
              <span>PRIVATE INSTITUTIONAL MANDATE</span>
              <span>{t('克制容量 · 长期同频 · 深度互信', 'GOVERNED CAPACITY · ALIGNED HORIZON · ENDURING TRUST')}</span>
            </figcaption>
          </figure>

          <div className="about-selective-credo">
            <blockquote>
              {t('“我们审慎选择合作伙伴，正如我们审慎配置每一笔资本。”', '“We are as selective about our partners as we are about our investments.”')}
            </blockquote>
            <Link href={route(locale, 'contact')}>{t('开启机构对话', 'Initiate an institutional dialogue')}</Link>
          </div>
        </div>
      </section>

      <Next locale={locale} page="strategies" />
    </div>
  );
}

const coreCapabilities = [
  {
    id: 'global-macro',
    title: { zh: '全球宏观', en: 'Global Macro' },
    description: {
      zh: '以宏观硬约束为主轴，围绕财政边界、美元货币市场流动性、汇率双机制与跨资产风险溢价，开展事件驱动的路径分析与事前证伪检验。',
      en: 'Anchored in structural macro constraints, we trace fiscal boundaries, dollar funding liquidity, currency regimes and cross-asset risk premia through event-driven path analysis and ex-ante falsification.',
    },
    researchPage: 'macro',
    link: { zh: '框架：全球宏观研究体系', en: 'Framework: Global Macro Research' },
  },
  {
    id: 'quantitative',
    title: { zh: '量化权益', en: 'Quantitative Equity' },
    description: {
      zh: '将投资假设转化为可检验的权益信号，通过样本外验证、持有期比较与交易成本分析，评估信号在不同市场条件下的表现。',
      en: 'We turn investment hypotheses into testable equity signals and evaluate them across market conditions through out-of-sample validation, holding-period comparisons and trading-cost analysis.',
    },
    researchPage: 'quant',
    link: { zh: '方法：权益信号如何验证', en: 'Method: How we validate equity signals' },
  },
];

export function CoreCapabilities({ locale }) {
  const t = copy(locale);
  return <section className="section core-capabilities" aria-labelledby="core-capabilities-title">
    <div className="wrap">
      <h2 className="section-title" id="core-capabilities-title">{t('核心研究能力', 'Core Research Capabilities')}</h2>
      <div className="core-capability-grid">
        {coreCapabilities.map(item => <article className="core-capability" key={item.id} id={item.id}>
          <h3>{item.title[locale]}</h3>
          <p>{item.description[locale]}</p>
          <Link href={route(locale, item.researchPage)}>{item.link[locale]}</Link>
        </article>)}
      </div>
    </div>
  </section>;
}

export function InstitutionalStrategies({ locale }) {
  const t = copy(locale);
  return <>
    <PageTitle locale={locale} page="strategies" subtitle="Investment Strategies" description={t('全球宏观与量化权益是恒峰资本的核心研究方向。我们以宏观分析理解定价变化，以量化方法检验投资假设，并在组合构建中评估流动性、交易成本和风险。', 'Global macro and quantitative equity are our core research disciplines. We use macro analysis to understand changes in pricing, test investment hypotheses systematically, and evaluate liquidity, trading costs and risk when constructing portfolios.')}/>
    <div id="investment-process"><InvestmentPrinciples locale={locale}/></div><CoreCapabilities locale={locale}/>
    <StrategyPlatform locale={locale}/>
    <section className="section strategy-research-section strategy-comparison-section strategy-coverage" aria-labelledby="strategy-coverage-title"><div className="wrap">
      <h2 className="section-title" id="strategy-coverage-title">{t('其他研究覆盖', 'Additional Research Coverage')}</h2>
      <div className="strategy-comparison-grid">
      {strategies.filter(s => s.id !== 'quantitative').map(s => <article className="strategy-comparison" id={s.id} key={s.id}>
        <p className="strategy-index">{s.en.toUpperCase()}</p>
        <h3>{s[locale]}</h3>
        <p className="strategy-comparison-summary">{s.description[locale]}</p>
      </article>)}
    </div></div></section>
    <section className="portfolio-lens" id="risk-management" aria-labelledby="portfolio-lens-title"><div className="wrap portfolio-lens-layout"><div className="portfolio-lens-heading"><p className="section-kicker eyebrow">PORTFOLIO &amp; RISK</p><h2 id="portfolio-lens-title">{t('以组合视角审视每项投资', 'Assessing Every Investment in a Portfolio Context')}</h2><p>{t('从研究立项到持仓复核，持续评估潜在损失、共同风险来源及流动性约束，明确仓位规模、融资安排与退出条件。', 'From the initial research question to position reviews, we assess potential losses, shared risk drivers and liquidity constraints, defining position sizes, funding arrangements and exit conditions.')}</p></div><div className="portfolio-lens-list">{principles.map(item => <article key={item.id}><h3>{item[locale]}</h3><p>{item.description[locale]}</p></article>)}</div></div></section>
    <Next locale={locale} page="views"/>
  </>;
}

function ResearchSelection({ locale }) {
  const t = copy(locale);
  return <section className="section research-selection" id="selected-research" aria-labelledby="selected-research-title"><div className="wrap">
    <div className="research-section-head"><div><p className="section-kicker eyebrow gold">RESEARCH PERSPECTIVES</p><h2 className="section-title" id="selected-research-title">{t('研究视角', 'Research Perspectives')}</h2></div></div>
    <div className="research-ledger">{researchPortfolio.map((item) => <a className="research-entry" href={route(locale, item.page)} key={item.id}>
      <div className="research-entry-main"><p className="research-entry-meta"><span>{item.topic[locale]}</span><span aria-hidden="true">/</span><span>{item.type[locale]}</span></p><h3>{item[locale]}</h3><p className="research-entry-description">{item.description[locale]}</p></div><span className="research-entry-access">{t(item.id === 'liquidity' ? '阅读摘要' : '查看框架', item.id === 'liquidity' ? 'Read summary' : 'Explore framework')}<Arrow/></span>
    </a>)}</div>
  </div></section>;
}

export function InstitutionalPhilosophy({ locale }) {
  const t = copy(locale);
  return <>
    <PageTitle locale={locale} page="philosophy" subtitle="Investment Philosophy" description={t('以长期视野理解技术变革，以独立研究形成判断，以投资纪律兑现信念。我们相信，AI 与科技创新正在开启值得长期研究的新阶段，资本应始终围绕价值创造与可验证的证据作出选择。', 'A long-term perspective on technological change. Independent research to form judgment. Investment discipline to act with conviction. We believe AI and technological innovation are opening a new phase worthy of sustained research, with capital allocated around value creation and verifiable evidence.')}/>
    <section className="philosophy-outlook"><div className="wrap"><p className="section-kicker eyebrow">OUR LONG-TERM CONVICTION</p><h2>{t('看见时代的方向，守住判断的尺度。', 'A View of the Future. A Discipline for the Present.')}</h2><div className="philosophy-outlook-body"><p>{t('我们对技术进步的长期判断，立足于生产力扩张与核心资产结构的真实变迁。人工智能正在重塑计算、知识工作与产业效率的成本曲线，但产业链内部的风险与回报极不均匀——从重资产算力设施、终端应用到半导体设备与电力等上游支撑环节，资本开支节奏、产能利用率与商业兑现周期各不相同。', 'Our long-term view on technological progress is grounded in productivity growth and how core asset bases compound value. Artificial intelligence is reshaping the economics of compute, knowledge work and industrial efficiency, yet risk and return vary sharply across the value chain—from heavy-asset compute infrastructure and end-user applications to enabling upstream layers such as semiconductor equipment and power.')}</p><p>{t('每一轮产业周期都会经历资本开支前置、毛利率边际切换与估值重定价的反复过程。我们的工作不是追逐最喧嚣的叙事，而是走进产业链一线核查订单、利用率与现金流回收，在宏观风险溢价与估值安全边际之间找到匹配持有期限的价格。长期信念，最终必须经得起证伪检验，并落实在每一次仓位与风控决策的质量上。', 'Every industrial cycle moves through front-loaded capex, gross-margin inflections and valuation resets. Our job is not to chase the loudest narrative, but to verify orders, utilization and cash-flow payback on the ground—matching holding horizons to valuation discipline and equity risk premia. Long-term conviction endures only when paired with falsifiable research and rigorous risk execution.')}</p></div></div></section>
    <InvestmentPrinciples locale={locale}/>
    <ResearchSelection locale={locale}/>
    <Next locale={locale} page="contact"/>
  </>;
}

export function InstitutionalResponsibility({ locale }) { return <ResponsibilityCulture locale={locale}/>; }

export function InstitutionalContact({ locale }) {
  const t = copy(locale);
  return <div className="contact-page contact-page--editorial">
    <PageTitle locale={locale} page="contact" subtitle="Contact Hengfeng Capital">
      <ul className="contact-cities" aria-label={t('北京、香港、纽约及联络邮箱', 'Beijing, Hong Kong, New York and enquiry emails')}>
        {[['北京', 'Beijing'], ['香港', 'Hong Kong'], ['纽约', 'New York']].map(([zh, en]) => <li key={en}>
          <span className="contact-city-name">{t(zh, en)}</span>
          {locale === 'zh' && <span className="contact-city-english" lang="en">{en}</span>}
        </li>)}
        <li className="contact-email-item">
          <span className="contact-city-name">{t('机构联络', 'Enquiries')}</span>
          <div className="contact-email-links">
            <span><small>{t('一般联络', 'GENERAL')}</small><a href="mailto:contact@hengfengcap.com">contact@hengfengcap.com</a></span>
            <span><small>{t('投资者关系', 'INVESTOR RELATIONS')}</small><a href="mailto:ir@hengfengcap.com">ir@hengfengcap.com</a></span>
          </div>
        </li>
      </ul>
    </PageTitle>
    <section className="section contact-enquiries" aria-labelledby="contact-enquiries-title">
      <div className="wrap contact-grid institutional-contact">
        <div className="contact-introduction">
          <p className="section-kicker eyebrow gold">INSTITUTIONAL ENQUIRIES</p>
          <h2 className="section-title" id="contact-enquiries-title">{t('给恒峰资本留言', 'Write to Hengfeng Capital')}</h2>
          <p className="contact-intro-deck">{t('欢迎机构合作、研究交流与投资者关系问询。请先选择联络事由。', 'For institutional partnerships, research dialogue and investor relations enquiries, please select a topic below.')}</p>
          <p className="contact-careers-bridge">
            {t('正在关注投研或量化机会？', 'Exploring career opportunities? ')}{' '}
            <a href={route(locale, 'open-roles')}>
              {t('前往开放岗位与申请 →', 'Open Roles & Apply →')}
            </a>
          </p>
          <figure className="contact-studio-plate">
            <div className="contact-studio-frame">
              <img
                src="/assets/contact-research-studio.jpg"
                alt={t('多层空间纵深的现代投研办公室，前景研究员专注研读资料，后方玻璃讨论室内两位同事围绕研究图表展开交流', 'Architectural depth-of-field view of a modern research studio with an analyst reading in the foreground and two colleagues collaborating inside a glass room behind')}
                width="1080"
                height="1440"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>
              <span>RESEARCH &amp; INSTITUTIONAL DIALOGUE</span>
              <em>{t('独立研读与跨团队专业交流', 'Focused inquiry & candid dialogue')}</em>
            </figcaption>
          </figure>
        </div>
        <div className="contact-form-column">
          <ContactForm locale={locale}/>
          <div className="contact-protocol" aria-label={t('机构联络说明', 'Institutional correspondence notes')}>
            <div>
              <p className="contact-protocol-label">RESPONSE &amp; DISCRETION</p>
              <p className="contact-protocol-copy">
                {t(
                  '所有机构来函均由对应投研或投资者关系团队直接审阅，所提交资料仅用于内部沟通并严格保密。',
                  'All correspondence is reviewed directly by our research or investor relations team and treated in strict confidence.'
                )}
              </p>
            </div>
            <div>
              <p className="contact-protocol-label">OFFICIAL VERIFICATION</p>
              <p className="contact-protocol-copy">
                {t(
                  '恒峰资本不面向社会公众开展线上募资；任何正式沟通均以 hengfengcap.com 官方域名邮箱为准。',
                  'Hengfeng Capital does not solicit the general public online. Official communications originate solely from hengfengcap.com.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>;
}

