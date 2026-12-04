// Editorial adaptation of ewalpha.cn research and the founder's stated investment outlook.
// Personal research results are not presented as firm or fund performance.
const bilingual = (zh, en) => ({ zh, en });
const focus = (zh, en, chinese, english) => ({ zh, en, text: bilingual(chinese, english) });

export const researchPerspectives = {
  macro: {
    parent: 'strategies', category: 'GLOBAL MACRO / RATES & FX', related: 'quant',
    type: bilingual('研究框架', 'Research Framework'),
    topic: bilingual('全球宏观', 'Global Macro'),
    title: bilingual('宏观与汇率研究', 'Macro & FX Research'),
    subtitle: 'Macro & FX Research',
    summary: bilingual('连接科技投资周期、政策分歧与全球资本流动，研究长期变化如何进入资产价格。', 'Connecting the technology investment cycle, policy divergence and global capital flows to understand how structural change enters asset prices.'),
    intro: bilingual(
      '我们的宏观研究始于一个长期判断：人工智能与科技创新有望开启新一轮生产力扩张，并重新塑造资本需求、产业竞争与资产定价。围绕这一判断，我们研究中美政策路径、利率结构、美元流动性与跨境资本流动，识别长期变化与短期定价之间的距离。',
      'Our macro research begins with a long-term conviction: artificial intelligence and technological innovation could initiate a new phase of productivity growth, reshaping capital demand, industrial competition and asset pricing. We examine US and Chinese policy paths, rate structures, dollar liquidity and cross-border flows to understand the distance between structural change and near-term pricing.'
    ),
    thesis: bilingual('在周期中识别方向，在定价中寻找空间。', 'Read the cycle. Understand what the price leaves open.'),
    thesisBody: bilingual(
      '科技创新构成我们的长期研究方向，宏观研究用于评估相应的资本成本与投资环境。我们持续跟踪生产率、资本开支、企业盈利与融资条件，并将宏观判断转化为可观察的指标和明确的投资条件。',
      'Technological innovation informs our long-term research priorities. Macroeconomic analysis assesses the associated cost of capital and investment environment. We monitor productivity, capital expenditure, corporate earnings and financing conditions, translating macroeconomic judgments into observable indicators and explicit investment criteria.'
    ),
    focus: [
      focus('科技周期与资本形成', 'Technology & Capital Formation',
        '从算力、半导体、能源与数字基础设施，到企业软件和行业应用，我们追踪技术扩散如何改变投资需求、成本结构与利润分配。研究既关注资本开支的规模与节奏，也关注新增产能能否转化为利用率、现金流和可持续的资本回报。技术进步与资产回报之间，需要经过价格与商业模式的检验。',
        'From computing, semiconductors, energy and digital infrastructure to enterprise software and industry applications, we study how adoption changes investment demand, costs and the distribution of profits. Capital expenditure is assessed alongside utilization, cash generation and sustainable returns on capital. Prices and business models determine how technological progress translates into investment outcomes.'),
      focus('政策意图与市场预期', 'Policy Intent & Market Expectations',
        '资产价格反映的是预期及其变化。我们比较货币政策表达、实际操作与市场隐含路径，关注中美政策分歧、财政约束及资产负债表调整。研究的重点是识别共识中最脆弱的假设，以及哪些新证据足以改变利率、汇率和风险资产的定价。',
        'Asset prices reflect expectations and their revisions. We compare policy communication and implementation with market-implied paths, considering US–China divergence, fiscal constraints and balance-sheet adjustment. The central question is which consensus assumptions are most vulnerable, and what evidence could reprice rates, currencies and risk assets.'),
      focus('利率结构与真实持有成本', 'Rates & the Economics of Holding',
        '将收益率曲线、期限溢价、融资条件与持有期限放在同一框架内评估。名义利差只有在扣除资金、对冲与交易成本后，才具有可比较的投资含义。我们同时考察再融资压力、期限错配与利率变化对长期成长资产估值的影响。',
        'Yield curves, term premia, funding conditions and holding horizons are assessed together. Headline differentials become comparable investment propositions only after funding, hedging and transaction costs. We also examine refinancing pressure, maturity mismatch and the sensitivity of long-duration growth assets to changes in rates.'),
      focus('汇率、资金流与跨市场定价', 'Currencies, Flows & Relative Value',
        '汇率连接国内政策、全球资金与投资者资产负债表。我们结合即期与远期价格、在岸与离岸资金条件，以及跨币种对冲成本，判断价格变化来自利差、资本流动还是风险溢价重估。跨市场机会需要有经济依据，也需要可执行的持有与退出安排。',
        'Currencies connect domestic policy, global capital and investor balance sheets. Spot and forward prices, onshore and offshore funding, and cross-currency hedging costs help distinguish rate effects from capital flows and changes in risk premia. Relative-value opportunities require an economic rationale and workable holding and exit conditions.'),
      focus('穿越事件，识别结构变化', 'Events & Structural Change',
        '我们以长期产业演进为研究坐标，同时评估地缘冲突、贸易限制和政策事件的实际传导。判断重点在于：它们是否改变技术可获得性、供应链、能源成本、资本流动或企业现金流。情绪冲击与结构性变化需要分别定价；能够改变长期价值的证据，应及时进入研究与组合决策。',
        'Long-term industrial change anchors our research, while geopolitical conflict, trade restrictions and policy events are assessed through their transmission channels. We ask whether they alter access to technology, supply chains, energy costs, capital flows or corporate cash flows. Sentiment shocks and structural changes call for different assessments; evidence affecting long-term value must inform research and portfolio decisions.'),
      focus('从情景分析到资本配置', 'From Scenarios to Allocation',
        '围绕核心变量建立基准、上行与压力情景，明确各情景的触发条件及其对组合配置的影响。预期回报需要与不同情景下的潜在损失、流动性、融资需求及资产相关性共同评估。随着证据变化调整风险预算，使投资方向、持有期限与风险承受能力保持一致。',
        'Base, upside and stress scenarios are organized around key variables, with explicit triggers and portfolio implications. Expected returns are evaluated alongside potential losses across scenarios, liquidity, funding needs and asset correlations. Risk budgets respond to evidence so that the investment view, holding horizon and capacity to bear risk remain aligned.')
    ],
    perspectiveTitle: bilingual('保持方向，也保留修正的能力', 'Conviction with the Capacity to Reassess'),
    perspective: bilingual(
      '我们对技术进步的长期潜力持积极判断，同时要求每项投资成立于具体价格与约束之下。若生产率改善、商业化进度、资本回报或资金条件偏离原有假设，研究结论与风险预算都应重新评估。独立判断的价值，体现在能够长期坚持，也能够依据证据及时修正。',
      'We are constructive on the long-term potential of technological progress, while requiring every investment to make sense at a specific price and within explicit constraints. If productivity, commercialization, returns on capital or funding conditions diverge from the thesis, both the research view and risk budget require reassessment. Independent judgment combines persistence with the ability to revise a view when the evidence changes.'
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
