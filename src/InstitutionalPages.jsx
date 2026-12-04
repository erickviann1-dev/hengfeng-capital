import React from 'react';
import { pageInfo, route, strategies, principles, researchPortfolio } from './content';
import { ContactForm } from './ContactForm';
import { InvestmentPrinciples } from './InvestmentPrinciples';
import { GlobalResearchMap } from './GlobalResearchMap';
import { StrategyPlatform } from './StrategyPlatform';

import { ResponsibilityCulture } from './ResponsibilityCulture';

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
  const focus = [
    [t('一体化研究系统', 'Integrated Research System'), t('将全球宏观、量化研究与组合工程置于同一决策框架。宏观研究识别驱动市场的关键变量，量化方法检验研究假设，组合研究将判断转化为可执行的风险预算。', 'Global macro, quantitative research and portfolio engineering operate within one decision framework. Macro research identifies the variables driving markets, quantitative methods test research hypotheses, and portfolio research translates judgment into executable risk budgets.')],
    [t('数据与技术基础设施', 'Data & Technology Infrastructure'), t('通过结构化数据、可复现实验、跨样本检验、情景分析与持续监测，建立可迭代的研究工作流。技术不替代判断；它提高判断的速度、一致性与可审计性。', 'Structured data, reproducible experiments, cross-sample testing, scenario analysis and continuous monitoring form an iterative research workflow. Technology does not replace judgment; it improves its speed, consistency and auditability.')],
    [t('组合构建与风险控制', 'Portfolio Construction & Risk'), t('每项投资判断均评估预期回报、因子风险敞口、资产相关性、流动性、策略容量、融资条件与交易执行成本，并通过压力情景和预设调整条件控制组合风险。', 'Every investment view is assessed against expected return, factor risk exposures, asset correlations, liquidity, strategy capacity, funding conditions and trading costs. Stress scenarios and predefined adjustment conditions guide portfolio risk controls.')],
    [t('高标准伙伴关系', 'Selective Partnerships'), t('我们重视理解方法、尊重纪律并以长期成果衡量合作的伙伴。合作建立在共同标准、透明沟通与清晰边界之上，使资本、研究与决策长期保持一致。', 'We value partners who understand the process, respect discipline and measure the relationship over the long term. Shared standards, transparent communication and clear boundaries keep capital, research and decisions aligned.')],
  ];
  return <>
    <PageTitle locale={locale} page="about" subtitle="About Hengfeng Capital" description={t('恒峰资本是一家专注于全球宏观与量化权益研究的投资管理机构。我们研究经济周期、政策变化与资本流动对资产定价的影响，系统检验投资假设，并将研究判断落实到组合构建与风险管理。', 'Hengfeng Capital is an investment management firm focused on global macro and quantitative equity research. We study how economic cycles, policy and capital flows shape asset prices, test investment hypotheses systematically, and carry those insights into portfolio construction and risk management.')}/>
    <section className="section about-introduction"><div className="wrap">
      <div className="editorial-grid institutional-intro"><div><p className="section-kicker eyebrow gold">THE FIRM</p><h2 className="section-title">{t('全球视野下的投资管理', 'A Global Perspective on Investing')}</h2></div>
        <div className="editorial-body"><p>{t('我们关注经济周期、政策框架、资金条件与资产定价之间的联系。宏观研究帮助理解市场正在反映什么，量化分析检验研究结论在不同样本、市场环境和投资期限下是否稳健。', 'We study the links between economic cycles, policy frameworks, funding conditions and asset pricing. Macro research helps explain what markets are pricing; quantitative analysis tests whether research conclusions remain robust across samples, market regimes and investment horizons.')}</p><p>{t('研究结论只有能够落实到组合配置，才具有投资价值。我们同时审视预期回报、损失路径、流动性、融资与对冲成本，并事先明确可能改变判断的条件。', 'A research conclusion becomes investable when it can inform portfolio allocation. We consider expected return, loss paths, liquidity, funding and hedging costs, and define in advance the conditions that could change the view.')}</p><p>{t('我们不把模型输出或宏观叙事视为最终答案。持续监测、研究假设与修订记录、决策归因及事后检验，帮助我们审视判断质量，使研究、组合构建与执行始终遵循一致的纪律。', 'We do not treat model output or a macro narrative as a final answer. Ongoing monitoring, records of research assumptions and revisions, decision attribution and ex-post validation help assess judgment quality and keep research, portfolio construction and execution under a common discipline.')}</p></div>
      </div>
      <figure className="phase-about-image"><img src="/assets/culture-workplace-v3.webp" alt={t("安静的建筑空间", "A quiet architectural space")} loading="lazy"/></figure><GlobalResearchMap locale={locale}/>
    </div></section>
    <section className="section about-research-team" id="research-team" aria-labelledby="research-team-title">
      <div className="wrap">
        <header className="team-introduction">
          <div>
            <p className="section-kicker eyebrow">{t('研究团队', 'OUR TEAMS')}<span aria-hidden="true">/</span>{t('OUR TEAMS', 'HENGFENG CAPITAL')}</p>
            <h2 id="research-team-title">{t(<><span>汇聚专业判断，</span><span>形成系统投资能力。</span></>, <><span>Independent expertise.</span><span>Integrated conviction.</span></>)}</h2>
          </div>
          <p className="team-overview">{t(
            '恒峰资本汇聚具有全球顶尖院校教育背景的研究人才。全球宏观与量化团队各有专长，将对经济周期、政策与资本流动的深入分析，与数据和模型验证相结合，以独立研究支持组合构建与风险管理。',
            'Hengfeng Capital brings together researchers educated at leading universities worldwide. Our global macro and quantitative teams combine complementary expertise: in-depth analysis of economic cycles, policy and capital flows, alongside rigorous testing with data and models. Independent research informs portfolio construction and risk management.'
          )}</p>
        </header>
        <div className="team-disciplines">
          <article className="team-discipline">
            <p className="team-label">GLOBAL MACRO</p>
            <h3>{t('全球宏观团队', 'Global Macro Team')}</h3>
            <p className="team-thesis">{t('理解周期演变，研判跨资产定价。', 'Understanding cycles. Interpreting cross-asset pricing.')}</p>
            <p className="team-description">{t(
              '围绕增长、通胀、政策与资本流动，研究主要经济体之间的相互作用，识别市场预期与基本面变化之间的偏差，并评估其对资产配置与组合风险的影响。',
              'We study the interaction of growth, inflation, policy and capital flows across major economies, identifying gaps between market expectations and changing fundamentals and assessing their implications for asset allocation and portfolio risk.'
            )}</p>
            <ul className="team-focus" aria-label={t('宏观研究重点', 'Macro research focus')}>
              {[t('经济周期', 'Economic cycles'), t('政策与流动性', 'Policy & liquidity'), t('跨资产定价', 'Cross-asset pricing')].map(item => <li key={item}>{item}</li>)}
            </ul>
            <Link href={route(locale, 'liquidity')}>{t('相关研究', 'Explore our research')}</Link>
          </article>
          <article className="team-discipline">
            <p className="team-label">QUANTITATIVE RESEARCH</p>
            <h3>{t('量化研究团队', 'Quantitative Research Team')}</h3>
            <p className="team-thesis">{t('以严谨验证，推进系统化投资。', 'Rigorous validation. Systematic investing.')}</p>
            <p className="team-description">{t(
              '从经济逻辑出发，将投资假设转化为可复现、可检验的研究。通过样本外验证、交易成本分析与组合评估，考察信号的有效性、稳定性及实际应用条件。',
              'We translate economically grounded investment hypotheses into reproducible, testable research. Out-of-sample validation, trading-cost analysis and portfolio assessment examine the effectiveness, stability and practical application of investment signals.'
            )}</p>
            <ul className="team-focus" aria-label={t('量化研究重点', 'Quantitative research focus')}>
              {[t('权益信号', 'Equity signals'), t('样本外验证', 'Out-of-sample validation'), t('组合评估', 'Portfolio assessment')].map(item => <li key={item}>{item}</li>)}
            </ul>
            <Link href={route(locale, 'quant')}>{t('研究框架', 'Explore our framework')}</Link>
          </article>
        </div>
        <div className="team-shared">
          <div className="team-shared-heading">
            <p className="team-label">PORTFOLIO CONSTRUCTION &amp; RISK</p>
            <h3>{t('组合构建与风险管理', 'Portfolio Construction & Risk Management')}</h3>
          </div>
          <div>
            <p className="team-shared-thesis">{t('让研究判断落实于资本配置。', 'Translating research into capital allocation.')}</p>
            <p className="team-description">{t(
              '宏观与量化团队共同评估投资机会，结合研究依据的可靠程度、资产相关性与流动性约束确定仓位及风险预算，并通过情景分析与持续复核调整组合。',
              'Our macro and quantitative teams jointly assess investment opportunities, weighing the reliability of research findings, asset correlations and liquidity constraints when setting position sizes and risk budgets. Scenario analysis and ongoing review inform portfolio adjustments.'
            )}</p>
            <Link href={route(locale, 'strategies') + '#risk-management'}>{t('组合评估方法', 'Our portfolio assessment process')}</Link>
          </div>
        </div>
      </div>
    </section>
    <section className="section institutional-positioning" aria-labelledby="institutional-edge-title"><div className="wrap">
      <div className="institutional-positioning-intro"><p className="section-kicker eyebrow">INSTITUTIONAL EDGE</p><h2 className="section-title" id="institutional-edge-title">{t('为复杂市场建立可持续的决策优势', 'A Durable Decision Advantage for Complex Markets')}</h2><p>{t('真正稀缺的不是观点，而是把观点转化为可验证、可执行并可持续迭代的决策能力。恒峰资本将研究、技术与风险纪律连接成一套完整系统，在信息噪声中识别关键变量，在市场变化中保持判断质量。', 'The scarce resource is not an opinion, but the ability to turn insight into decisions that are testable, executable and continuously refined. Hengfeng Capital connects research, technology and risk discipline in one system designed to identify critical variables amid noise and preserve decision quality as markets change.')}</p></div>
      <div className="institutional-focus">{focus.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      <div className="institutional-positioning-close"><p className="section-kicker eyebrow">{t('合作原则', 'PARTNERSHIP PRINCIPLES')}</p><p className="institutional-positioning-statement">{t('合作始于对研究标准、风险边界与长期目标的共同理解。', 'Our partnerships begin with a shared understanding of research standards, risk limits and long-term objectives.')}</p></div>
    </div></section>
    <Next locale={locale} page="strategies"/>
  </>;
}

const coreCapabilities = [
  {
    id: 'global-macro',
    title: { zh: '全球宏观', en: 'Global Macro' },
    description: {
      zh: '从增长、通胀与政策分歧出发，跟踪美元流动性和跨境资本流动，分析这些变化如何反映在利率、汇率和权益定价中。',
      en: 'We study growth, inflation and policy divergence, then trace how dollar liquidity and cross-border flows are reflected in rates, currencies and equity valuations.',
    },
    researchPage: 'liquidity',
    link: { zh: '案例：美元流动性与人民币资产', en: 'Case study: Dollar liquidity and RMB assets' },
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
    <section className="philosophy-outlook"><div className="wrap"><p className="section-kicker eyebrow">OUR LONG-TERM CONVICTION</p><h2>{t('看见时代的方向，守住判断的尺度。', 'A View of the Future. A Discipline for the Present.')}</h2><div className="philosophy-outlook-body"><p>{t('我们对未来的积极判断，来自对技术进步与生产力的长期关注。AI 的意义，在于它可能重塑知识、计算与决策的成本，并通过基础设施、企业应用和产业升级，改变价值创造的方式。我们相信，这一进程仍处于早期，值得以跨周期的视野持续研究。', 'Our constructive outlook is rooted in a long-standing interest in technological progress and productivity. AI could reshape the economics of knowledge, computation and decision-making, changing how value is created through infrastructure, enterprise adoption and industrial upgrading. We believe this process is still early and warrants research across market cycles.')}</p><p>{t('每个技术时代都会经历预期扩张、资本投入与商业兑现之间的错位。我们的工作，是识别能够把技术优势转化为持续现金流的环节，评估市场为这些前景支付的价格，并让持有期限与证据积累的速度相匹配。长期信念，最终要落实在每一次资本配置的质量上。', 'Every technology cycle involves gaps between expectations, capital investment and commercial delivery. Our work is to identify where technical advantages can become durable cash flows, assess the price markets attach to that potential and align holding horizons with the pace at which evidence emerges. Long-term conviction must be expressed through the quality of each allocation decision.')}</p></div></div></section>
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
          <p>{t('欢迎研究交流、机构合作与长期人才对话。请先选择联络事由。', 'For research, institutional partnerships and long-term career conversations, please select an enquiry topic.')}</p>
        </div>
        <ContactForm locale={locale}/>
      </div>
    </section>
  </div>;
}

