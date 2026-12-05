// Editorial adaptation of ewalpha.cn research and the founder's stated investment outlook.
// Personal research results are not presented as firm or fund performance.
const bilingual = (zh, en) => ({ zh, en });
const focus = (zh, en, chinese, english) => ({ zh, en, text: bilingual(chinese, english) });

export const researchPerspectives = {
  macro: {
    parent: 'strategies', category: 'GLOBAL MACRO / RATES & FX', related: 'quant',
    type: bilingual('核心研究框架', 'Core Research Framework'),
    topic: bilingual('全球宏观', 'Global Macro'),
    title: bilingual('全球宏观与跨资产研究', 'Global Macro & Cross-Asset Research'),
    subtitle: 'Global Macro & Cross-Asset Research',
    summary: bilingual('以财政约束、美元流动性与跨市场定价传导为主轴，通过事件驱动的路径分析与事前证伪纪律指导跨资产配置。', 'Anchored in fiscal constraints, dollar funding liquidity and cross-market transmission—translating event-driven path analysis and upfront falsification into disciplined cross-asset allocation.'),
    intro: bilingual(
      '全球宏观是恒峰资本研究与资产配置的主导力量。我们不追逐单点时间预测，而是从财政主导约束、美元货币市场流动性、双机制汇率演变与亚洲实体产业周期出发，厘清市场正在定价的前提，并通过事件驱动的路径分析与事前证伪清单指导跨资产配置。',
      'Global macro is the primary driver of research and allocation at Hengfeng Capital. Rather than chasing point-in-time forecasts, we work from fiscal dominance, dollar money-market liquidity, dual-regime currency dynamics and Asian industrial cycles—clarifying what markets are pricing through event-driven path analysis and explicit falsification.'
    ),
    thesis: bilingual('不预测单一路径，先厘清不可回避的宏观硬约束。', 'Do not forecast a single path—identify the hard macro constraints first.'),
    thesisBody: bilingual(
      '宏观研究的价值不在于“猜中某一次拐点”，而在于框架可证伪、假设可追踪、组合在出错时依然能够从容修正。我们将高频货币市场指标、跨资产风险溢价与一线产业调研置于同一套风控尺度之下，以情景加权仓位和尾部对冲把研究转化为经得起周期检验的回报。',
      'The value of macro research lies not in calling a single turning point, but in building frameworks that can be falsified, assumptions that can be tracked and portfolios that adapt cleanly when evidence shifts. By combining money-market telemetry, cross-asset risk premia and primary industry verification under one risk standard, we translate research into scenario-weighted positions and disciplined tail hedges.'
    ),
    focus: [
      focus('财政主导与主权利率曲线', 'Fiscal Dominance & Sovereign Yield Curves',
        '当主要经济体主权债务与年度净利息支出达到临界体量，利率与缩表路径便不再是单纯的抗通胀杠杆，而同时受制于滚动再融资利息反馈、国债拍卖承接、银行持有至到期（HTM）账面压力与货币市场稳定。我们严格区分用于维稳短端回购的技术性储备管理操作（RMP）与全面量化宽松（QE），重点评估 20 年以上长久期主权债在不对称风险分布下的资本损益。',
        'Once sovereign debt stocks and net interest outlays reach critical scale, rates and balance-sheet runoff cease to be pure anti-inflation levers—they interact directly with refinancing interest feedback, Treasury auction absorption, bank held-to-maturity stress and repo stability. We separate technical Reserve Management Purchases (RMP) aimed at money-market stability from full-scale QE, focusing closely on asymmetric downside risk in 20Y+ duration.'),
      focus('美元货币市场与高频流动性校验', 'Dollar Funding & High-Frequency Liquidity Checks',
        '面对风险资产急跌，市场极易从价格结果倒推“流动性断裂”的情绪叙事。恒峰坚持回到可检验的货币市场基准：每日追踪有效联邦基金利率（EFFR）在目标区间内的位置、有担保隔夜融资利率（SOFR）利差与成交量、隔夜逆回购（ON RRP）缓冲池消耗、银行准备金安全余量以及财政部一般账户（TGA）发债抽水节奏，用硬数据界定真实资金压力边界。',
        'Abrupt market drawdowns routinely trigger backward-reasoned narratives of systemic liquidity collapse. Hengfeng tests funding stress against observable money-market benchmarks daily: EFFR within its policy band, SOFR spreads and repo volumes, ON RRP buffer depletion, bank reserve headroom and Treasury General Account (TGA) liquidity drains.'),
      focus('美元的两种贬值与真实对冲套息', 'Two Regimes of Dollar Depreciation & Real Hedged Carry',
        '美元走弱存在两种本质迥异的机制：周期性的“利差与汇率驱动型贬值”通常不会动摇美元融资地位；唯有源于财政纪律、政策可预测性或制度信任侵蚀的“信用驱动型贬值”，才会触发全球主权与机构资本的结构性再平衡。在跨币种配置中，我们坚持按实际持有期核算离岸融资成本、远期掉期点差与汇兑风险，不把表面名义利差误当无风险套利。',
        'Dollar weakness falls into two fundamentally different regimes: cyclical currency-driven depreciation rarely disrupts dollar funding dominance, whereas confidence-driven depreciation rooted in fiscal or institutional concerns can open genuine structural windows for non-dollar assets. Across currencies, we measure executable carry net of offshore funding, forward swap points and hedging costs rather than headline spreads.'),
      focus('大型经济体核心资产锚的结构性更替', 'Structural Re-Anchoring of Major-Economy Balance Sheets',
        '拥有庞大人口与完整工业体系的大型经济体，无法照搬小型主权基金依赖海外配置的模式来覆盖国内长期保险、养老与财政负债。当地产进入存量调整周期，理解地方化债、保险预定利率下调、在岸国债期货等对冲工具开放与资本市场改革，本质上是跟踪“从土地财政向股权财政切换”这一跨十年核心资产锚的演进坐标。',
        'Major economies with deep industrial bases cannot rely solely on overseas sovereign portfolios to back domestic pension, insurance and fiscal liabilities. As real estate transitions into stock adjustment, local debt resolution, falling insurance guarantees, onshore duration-hedging access and capital-market reform converge around one multi-year shift from land-backed credit toward equity-anchored finance.'),
      focus('股权风险溢价、期权做市与产业毛利边际', 'Equity Risk Premia, Dealer Gamma & Industrial Margins',
        '即便产业一线调研确认了设备订单与验证进度，二级市场定价仍受制于宏观股权风险溢价（ERP）与交易微观结构。我们在宏观层面拆解 ERP 扩张与无风险利率下行的相对角力，在交易层面识别期权正伽马环境下做市商的机械对冲流（避免误读为方向押注），在产业层面结合 PPI 与一线调研区分 AI 基础设施、应用层与上游设备/电力等不同风险层级。',
        'Even field-verified order momentum rarely re-rates immediately when expanding equity risk premia (ERP) overwhelm falling bond yields. We decompose macro ERP trends, strip out mechanical positive-gamma option-dealer hedging from directional conviction, and pair PPI with field supply-chain checks to stratify risk across AI compute infrastructure, applications and enabling upstream layers.'),
      focus('事件驱动路径、事前证伪与组合落地', 'Event-Driven Paths, Falsification & Portfolio Implementation',
        '每一项核心宏观假设在建仓前都必须完成三项硬约束：一是以多条竞争演进路径取代单点时间预测；二是事前写明足以推翻核心判断的客观证伪清单；三是以情景加权仓位、市场流动性深度约束与尾部风险对冲（“认知保险费”）落地组合敞口，确保所有再平衡由客观指标而非盘面情绪驱动。',
        'Every core macro position must pass three upfront rules: map competing event-driven paths instead of calendar bets; document explicit objective falsification triggers prior to entry; and deploy capital through scenario-weighted sizing, liquidity-matched risk budgets and tail-risk overlays so rebalancing responds to evidence rather than price emotion.')
    ],
    perspectiveTitle: bilingual('敬畏周期，以可修正的系统穿越波动', 'Respecting Cycles Through Adaptable Discipline'),
    perspective: bilingual(
      '宏观世界不存在永不失效的单一模型。当财政轨迹、储备余量、风险溢价或产业链一线验证出现与原假设背离的客观证据时，及时下调权重甚至推翻既有判断，与识别定价偏差同等重要。真正能够长期复利的，是在不确定性中始终保持边界清醒的决策体系。',
      'No single macro thesis holds forever. When fiscal trajectories, reserve buffers, risk premia or field supply-chain data diverge from starting premises, scaling back or retiring a view matters just as much as identifying an opportunity. Durable compounding rests on a decision architecture designed to stay disciplined under uncertainty.'
    )
  },
  quant: {
    parent: 'strategies', category: 'SYSTEMATIC / EQUITY', related: 'macro',
    type: bilingual('研究框架', 'Research Framework'),
    topic: bilingual('量化权益', 'Quantitative Equity'),
    title: bilingual('量化权益研究', 'Quantitative Equity Research'),
    subtitle: 'Quantitative Equity Research',
    summary: bilingual('以科技产业为重要研究方向，将信号质量、持有期限与组合约束纳入同一验证体系。', 'Studying technology-led change through a unified assessment of signal quality, holding horizons and portfolio constraints.'),
    intro: bilingual(
      '我们将科技与 AI 视为重要的长期研究方向，以系统化方法研究产业变化如何转化为权益市场中的价格与收益结构。研究连接产业逻辑、市场行为和统计证据，关注机会出现的条件、信号持续的时间，以及扣除成本后能否形成可实现的组合价值。',
      'Technology and AI are important long-term research priorities. We apply systematic methods to study how industrial change translates into equity prices and return patterns. Our research connects industry economics, market behavior and statistical evidence, examining when opportunities emerge, how long signals persist and whether they can create realizable portfolio value after costs.'
    ),
    thesis: bilingual('让长期洞察，经得起系统验证。', 'Long-term insight, tested systematically.'),
    thesisBody: bilingual(
      '对科技进步的信心，需要与对信号、估值和持有方式的严格要求并存。我们关注能够被重复检验的投资依据，并以市场状态、样本外表现和组合结果持续审视研究质量。对于值得投入时间的机会，耐心本身也是投资方法的一部分。',
      'Conviction in technological progress must coexist with demanding standards for signals, valuation and implementation. We seek evidence that can be tested repeatedly and assess research quality across market regimes, out-of-sample observations and portfolio outcomes. For opportunities that warrant time, patience is part of the investment method.'
    ),
    focus: [
      focus('科技主线与经济含义', 'Technology & Economic Rationale',
        '围绕 AI、半导体、计算基础设施及技术应用形成研究问题，分析需求扩张、盈利变化与市场行为之间的联系。每个信号都需要回答其经济来源、可能持续的原因，以及在哪些条件下会衰减。行业成长、估值扩张与个股特征应被分别识别。',
        'AI, semiconductors, computing infrastructure and technology applications inform research questions about demand, earnings and market behavior. Every signal should have an economic source, a reason for possible persistence and identifiable decay conditions. Industry growth, valuation expansion and security-specific effects are examined separately.'),
      focus('数据质量与研究可复现性', 'Data Quality & Reproducibility',
        '验证从数据开始。研究需要检查时间口径、样本覆盖、复权方式、缺失记录和信息可得时点，降低未来信息泄漏与幸存者偏差的影响。固定研究规则、保留版本与失败结果，使结论可以追溯到数据、假设和当时可获得的证据。',
        'Validation begins with data: timestamps, universe coverage, corporate-action adjustments, missing observations and point-in-time availability. These checks address look-ahead and survivorship bias. Fixed research rules, version records and retained failed experiments make conclusions traceable to data, assumptions and the evidence available at the time.'),
      focus('区分产业收益与信号贡献', 'Industry Exposure & Signal Contribution',
        '科技股上涨并不自动证明模型有效。通过同类股票池、随机样本和市场基准进行比较，研究信号能否改善收益分布质量、单位风险回报或组合分散度。我们同时审视结论对参数设定、样本选择与交易执行成本的敏感性，避免将特定市场环境的有利影响误认为可持续的研究优势。',
        'Rising technology stocks do not, by themselves, validate a model. Peer universes, randomized samples and market benchmarks help test whether a signal improves return-distribution quality, risk-adjusted outcomes or portfolio diversification. Sensitivity to parameter choices, sample selection and trading costs is examined so a favorable market episode is not mistaken for a durable research advantage.'),
      focus('持有期限与收益评估', 'Holding Horizons & Return Assessment',
        '信号与持有期限需要共同设计。我们比较同一组信号在不同观察窗口中的收益分布、回撤路径、资本占用与样本完备度，辨析不同持有期限和趋势风险敞口的差异。对尚未完成观察的样本单独标识，使时间带来的信息增量得到准确呈现。',
        'Signals and holding horizons must be considered together. The same signal cohort is compared across observation windows for return distributions, drawdown paths, capital use and sample completeness. This distinguishes among holding horizons and forms of trend exposure. Incomplete observations are identified separately so the information gained over time is represented accurately.'),
      focus('市场状态与前向检验', 'Market Regimes & Forward Validation',
        '信号有效性取决于所处环境。我们关注趋势、波动、流动性和风格轮动，结合样本外验证与前向监测判断历史关系是否延续。当证据减弱或市场结构变化时，研究应预先界定何时收缩风险预算、暂停纳入或重构研究假设。',
        'Signal effectiveness depends on the environment. Trends, volatility, liquidity and style rotation inform out-of-sample validation and forward monitoring of historical relationships. When evidence weakens or market structure changes, research should define in advance when to reduce risk budgets, suspend inclusion or reformulate the research hypothesis.'),
      focus('从研究信号到组合质量', 'From Signals to Portfolio Quality',
        '组合评估将相关性、行业集中度、交易频率约束、策略容量、交易执行成本与风险敞口置于同一框架。单个信号的统计结果，需要结合资本约束和实际交易条件，才能判断其投资价值。我们以收益来源的可解释性、风险预算的适配度与研究流程的可持续性，衡量系统化研究的投资价值。',
        'Portfolio assessment places correlation, sector concentration, trading-frequency constraints, strategy capacity, trading costs and risk exposures within one framework. A signal’s statistics become decision-relevant only under real capital constraints and implementation conditions. We assess systematic research through the interpretability of return drivers, alignment with risk budgets and sustainability of the research process.')
    ],
    perspectiveTitle: bilingual('对方向有信念，对证据有要求', 'Conviction in Direction. Discipline in Evidence.'),
    perspective: bilingual(
      '长期看好科技，并不意味着所有科技资产在任何价格都值得持有。我们要求产业判断、系统证据和估值条件相互支持，并持续检验持有逻辑。模型的研究结果需要经过样本外、前向跟踪及成本检验，才能用于评估组合中的实际作用。',
      'A constructive long-term view on technology does not make every technology asset attractive at every price. Industry judgment, systematic evidence and valuation must support one another, with the holding thesis reviewed continuously. Out-of-sample observations, forward monitoring and cost analysis are necessary to assess a model’s practical role in a portfolio.'
    )
  }
};

export const investmentConvictions = [
  ['structural-change', '把视野放在时代的主线', 'Focus on Structural Change',
    '我们相信，AI 正处于从技术突破走向广泛产业应用的早期阶段，有望改变知识工作的成本、企业组织方式与资本回报结构。研究从计算基础设施延伸到软件与行业应用，持续追问：谁创造价值、谁获得利润，以及当前价格已经反映了多少未来。',
    'We believe AI is in an early phase of moving from technical breakthroughs to broad industrial adoption, with the potential to reshape the cost of knowledge work, business organization and returns on capital. Our research spans computing infrastructure, software and industry applications, asking who creates value, who captures profits and how much of that future is already priced.'],
  ['independent-research', '以独立研究建立信念', 'Build Conviction through Research',
    '判断应建立在能够被质疑和检验的依据之上。宏观研究理解政策与资本环境，产业分析识别商业价值，量化方法检验市场证据。我们重视不同方法之间的相互验证，也保留对共识提出异议的空间。深度研究使耐心有依据，使行动有分寸。',
    'Judgment should rest on evidence that can be challenged and tested. Macro research examines policy and capital conditions, industry analysis identifies business value, and quantitative methods test market evidence. We value corroboration across methods and the freedom to question consensus. Research gives patience a foundation and action a sense of proportion.'],
  ['risk-awareness', '区分短期扰动与长期风险', 'Distinguish Short-Term Disruption from Lasting Risk',
    '市场对突发事件的反应，未必意味着长期价值发生变化。我们关注地缘冲突、贸易限制与政策调整是否改变供应链、市场准入、能源成本及企业现金流，并据此重新评估投资判断。对于未改变基本面的短期波动，保持耐心；对于改变核心假设的事实，及时调整研究结论与组合风险敞口。',
    'Market reactions to sudden events do not necessarily signal a change in long-term value. We assess whether geopolitical conflict, trade restrictions and policy shifts alter supply chains, market access, energy costs or corporate cash flows. We remain patient through volatility that leaves fundamentals intact, and revise research conclusions and portfolio exposures when facts change core assumptions.'],
  ['investment-discipline', '让价格与时间共同参与决策', 'Align Price, Time & Discipline',
    '长期投资判断需要合适的买入价格、持有期限与风险预算。我们区分产业进步、企业盈利和市场估值，以实际现金流与资本回报检验增长预期。建仓、增减持与退出均应有清晰依据，使组合能够承受持有期间的波动，并在核心假设不再成立时及时调整。',
    'A long-term investment view requires an appropriate entry price, holding horizon and risk budget. We distinguish industrial progress, business earnings and market valuation, testing optimism against cash generation and returns on capital. Entry, resizing and exit decisions need explicit grounds so a portfolio can withstand waiting and respond when a thesis fails.'],
  ['long-term-partnership', '与理解长期价值的人同行', 'Partner with a Shared Long-term Perspective',
    '我们珍视建立在专业理解、独立思考与时间共识之上的合作。共同的研究标准、清晰的风险边界与坦诚沟通，使合作能够跨越市场情绪与短期分歧。恒峰希望吸引愿意深入理解方法、尊重投资纪律，并共同面对长期问题的伙伴。',
    'We value partnerships grounded in professional understanding, independent thinking and a shared time horizon. Common research standards, clear risk boundaries and candid communication help a relationship endure changing sentiment and near-term disagreement. We seek partners who engage deeply with the method, respect investment discipline and share a commitment to long-term questions.']
];
