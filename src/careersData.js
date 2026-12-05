// Institutional open roles & hiring process definitions for CulturePage and ContactForm.
// City matrix:
// - Beijing: Quantitative Researcher (Full-Time), Quantitative Research Intern (Intern)
// - New York (US): Global Macro Researcher (Full-Time), Quantitative Researcher (Full-Time)
// - Hong Kong: Global Macro Researcher (Full-Time), Fundamental Research Analyst (Full-Time),
//              Equity Investment Analyst (Full-Time), Quantitative Research Intern (Intern)

export const CAREER_ROLES = [
  {
    id: 'quant-researcher',
    department: 'quant',
    departmentLabel: { zh: '量化研究', en: 'Quantitative Research' },
    tracks: ['fulltime'],
    trackLabel: { zh: '全职', en: 'Full-Time' },
    locations: ['beijing', 'newyork'],
    locationLabel: { zh: '北京 · 纽约（美国）', en: 'Beijing · New York' },
    title: { zh: '量化研究员', en: 'Quantitative Researcher' },
    summary: {
      zh: '运用统计建模、计量方法与现代机器学习技术，在大规模金融市场及多维数据中发掘结构性 Alpha 信号，并与组合及工程团队协作推动策略实盘落地。',
      en: 'Apply statistical modeling, econometrics and modern machine learning to large-scale market datasets to develop systematic alpha strategies and translate research into production portfolios.',
    },
    work: {
      zh: [
        '运用统计建模、机器学习与现代计量方法，对大规模金融市场及多维数据集进行深度挖掘，独立构思并迭代具备稳定超额收益的系统化交易策略；',
        '构建并完善严谨的实证研究与回测框架，系统排查前视偏差、幸存者偏差、内生性与多重检验问题，全面评估信号的预测力、稳健性与样本外泛化能力；',
        '深入研究市场微观结构、交易冲击成本与容量边界，与组合管理及核心工程团队紧密协作，将研究成果转化为高可靠性的生产级配置与执行模型；',
        '持续跟踪实盘策略表现、收益归因与风险因子敞口，结合市场状态演变推进模型迭代及新数据维度的探索。',
      ],
      en: [
        'Formulate research hypotheses and apply statistical modeling, econometrics and machine learning to large-scale market datasets to develop systematic trading strategies;',
        'Design and maintain rigorous empirical and backtesting frameworks—addressing look-ahead bias, survivorship bias, endogeneity and multiple testing to evaluate out-of-sample robustness;',
        'Model market microstructure, transaction costs and capacity limits, partnering closely with portfolio management and engineering teams to deploy research into production;',
        'Monitor live strategy performance, return attribution and factor exposures, iterating models as market regimes evolve.',
      ],
    },
    lookingFor: {
      zh: [
        '数学、统计学、物理学、计算机科学、运筹学或金融工程等相关专业硕士或博士学位（学术表现尤为突出的本科毕业生亦可）；',
        '扎实的概率论、数理统计、优化理论或现代机器学习功底，对数据偏差、过拟合控制与严谨实证评估有极高标准；',
        '精通 Python 或 C++，具备在大规模数据集上进行高效数值计算、建模及编写清晰可维护代码的能力（熟悉 SQL / PyTorch / Linux 环境者优先）；',
        '具备顶级量化对冲基金、自营交易机构或买方系统化投研经验者优先；具备清晰的逻辑沟通能力、高度自驱力与团队协作精神。',
      ],
      en: [
        'Master’s or PhD (or exceptional Bachelor’s degree) in Mathematics, Statistics, Physics, Computer Science, Operations Research or Quantitative Finance;',
        'Deep command of probability, statistics, optimization or modern machine learning, with uncompromising rigor on data hygiene and overfitting control;',
        'Fluency in Python or C++ with proven ability to prototype and scale quantitative research across large datasets (SQL, PyTorch or Linux experience preferred);',
        'Prior experience at a leading quantitative hedge fund or proprietary trading firm preferred; strong communication, ownership and collaborative judgment.',
      ],
    },
  },
  {
    id: 'quant-intern',
    department: 'quant',
    departmentLabel: { zh: '量化研究', en: 'Quantitative Research' },
    tracks: ['intern'],
    trackLabel: { zh: '实习生', en: 'Internship' },
    locations: ['beijing', 'hongkong'],
    locationLabel: { zh: '北京 · 香港', en: 'Beijing · Hong Kong' },
    title: { zh: '量化研究实习生', en: 'Quantitative Research Intern' },
    summary: {
      zh: '面向海内外顶尖高校理工科在读本科、硕士及博士研究生，直接参与核心量化研究与实证课题，优秀者可直接获得全职录用评估机会。',
      en: 'Open to exceptional undergraduate, master’s and PhD students in quantitative disciplines to work directly on live systematic research projects with full-time return offer consideration.',
    },
    work: {
      zh: [
        '在资深量化研究员的一对一指导下，完整承担一个贴近真实投研场景的独立研究课题，覆盖数据清洗、特征构建、统计检验与策略原型验证；',
        '运用 Python / C++ 对大规模历史行情、盘口微观结构或基本面数据集开展实证分析，评估信号在真实交易摩擦与换手约束下的净收益特征；',
        '参与量化研究团队日常研讨与模型评审，清晰呈现实验设计、边界假设与统计结果，并基于同行反馈持续改进模型；',
        '系统了解买方机构从信号构思、样本外检验到组合风控的完整量化投研全流程。',
      ],
      en: [
        'Own a self-contained quantitative research project alongside senior researchers, spanning data auditing, feature engineering, statistical testing and strategy prototyping;',
        'Analyze large-scale price, order-book or fundamental datasets in Python or C++, evaluating net signal performance under realistic trading costs and turnover constraints;',
        'Participate in team research reviews, presenting experimental design, assumptions and empirical evidence clearly for direct peer critique;',
        'Gain hands-on exposure to institutional alpha generation, out-of-sample validation and portfolio risk construction.',
      ],
    },
    lookingFor: {
      zh: [
        '海内外顶尖高校数学、统计学、物理学、计算机科学、电子工程或金融工程等理工科专业在读高年级本科生、硕士或博士研究生，学业成绩优异；',
        '具备扎实的概率论、数理统计、线性代数或机器学习基础，能够熟练使用 Python（或 C++）进行数据分析与算法实现；',
        '在数学/信息学竞赛、ACM-ICPC、顶会学术发表或买方量化实习中取得优异成绩者优先，不强制要求金融专业背景；',
        '对金融市场定量规律怀有强烈好奇心，具备优秀的逻辑表达与独立解决复杂问题的能力，可保证连续 3 个月及以上实习周期。',
      ],
      en: [
        'Currently pursuing an undergraduate, master’s or PhD degree in Mathematics, Statistics, Physics, Computer Science, EE or Quantitative Finance with an outstanding academic record;',
        'Strong foundation in probability, statistics, linear algebra or machine learning, with hands-on proficiency in Python (or C++);',
        'Distinguished competition, publication or prior quantitative research experience is a plus; prior finance coursework is not required;',
        'Curiosity for empirical market problems, crisp analytical communication and availability for a continuous 12+ week internship.',
      ],
    },
  },
  {
    id: 'global-macro',
    department: 'macro',
    departmentLabel: { zh: '全球宏观', en: 'Global Macro' },
    tracks: ['fulltime'],
    trackLabel: { zh: '全职', en: 'Full-Time' },
    locations: ['hongkong', 'newyork'],
    locationLabel: { zh: '香港 · 纽约（美国）', en: 'Hong Kong · New York' },
    title: { zh: '全球宏观研究员', en: 'Global Macro Researcher' },
    summary: {
      zh: '开展自上而下的全球宏观经济、货币财政政策与跨资产专题研究，覆盖利率、外汇与跨市场相对价值，提出可落地的方向性及对冲交易策略。',
      en: 'Conduct top-down macroeconomic, central bank policy and cross-asset research across rates, FX and relative value to formulate actionable directional and hedged trade ideas.',
    },
    work: {
      zh: [
        '围绕全球主要经济体经济增长、通胀结构、财政边界、央行货币政策及跨境资金流动开展深度研究，构建前瞻性的宏观分析框架；',
        '结合自上而下的宏观判断与跨市场相对价值分析，覆盖主权利率、外汇、信用、大宗商品及股指衍生品，提出具备清晰风险收益非对称性的交易策略；',
        '运用定量与计量工具（Python / SQL / 宏观数据库）开发高频经济追踪指标、政策定价隐含预期模型及多情景组合压力测试工具；',
        '持续监测关键宏观数据发布、央行政策沟通与全球流动性变化，向投资经理与投研团队提供及时、可执行的仓位及动态风控建议。',
      ],
      en: [
        'Analyze global macroeconomic trends, fiscal dynamics, central bank policy paths and cross-border capital flows to formulate core macro themes;',
        'Combine top-down macro frameworks with relative-value analysis across sovereign rates, FX, commodities and index derivatives to generate asymmetric trade ideas;',
        'Build quantitative monitoring tools, market-implied policy models and scenario stress analyses using Python, SQL and institutional macro datasets;',
        'Track real-time economic releases, policy shifts and global funding liquidity to support portfolio managers in dynamic risk and position management.',
      ],
    },
    lookingFor: {
      zh: [
        '海内外知名高校经济学、金融学、统计学、数学或理工科本科及以上学历，具备扎实的学术训练与独立宏观视野；',
        '2 至 6 年以上买方宏观对冲基金、顶级投行宏观策略研究或固收外汇（FICC）自营交易台相关工作经验；',
        '具备出色的数据处理与定量分析能力，熟练运用 Python 及 Bloomberg、Macrobond 等专业终端进行宏观建模与实证检验；',
        '对市场定价预期差与风险收益非对称性具备敏锐直觉，能够在高不确定性环境下保持冷静判断、清晰表达并恪守严格合规标准。',
      ],
      en: [
        'Bachelor’s or advanced degree in Economics, Finance, Statistics, Mathematics or a quantitative discipline with strong academic credentials;',
        '2–6+ years of experience in global macro hedge funds, leading sell-side macro strategy or FICC trading/research desks;',
        'Strong quantitative and data-analysis skills, proficient in Python and institutional tools such as Bloomberg or Macrobond;',
        'Sharp intuition for risk/reward asymmetry, comfort navigating uncertainty, clear communication under velocity and unwavering ethical standards.',
      ],
    },
  },
  {
    id: 'fundamental-analyst',
    department: 'fundamental',
    departmentLabel: { zh: '基本面研究', en: 'Fundamental Research' },
    tracks: ['fulltime'],
    trackLabel: { zh: '全职', en: 'Full-Time' },
    locations: ['hongkong'],
    locationLabel: { zh: '香港', en: 'Hong Kong' },
    title: { zh: '基本面研究分析师', en: 'Fundamental Research Analyst' },
    summary: {
      zh: '对重点行业及上市公司开展深度自下而上的基本面调研与精细化财务建模，发掘市场一致预期之外的高确信度多空投资机会。',
      en: 'Conduct exhaustive bottom-up fundamental research, primary channel checks and detailed financial modeling to generate high-conviction long/short recommendations.',
    },
    work: {
      zh: [
        '对重点覆盖行业与上市公司开展深度的自下而上基本面研究，系统拆解商业模式、产业竞争格局、资本回报率及核心盈利驱动变量；',
        '搭建并动态维护精细化三表财务模型、盈利预测与估值分析（DCF、相对估值及多情景敏感性测算），精准捕捉核心基本面拐点与预期差；',
        '开展扎实的产业链调研与渠道核查，与公司管理层、上下游合作伙伴、行业专家及核心卖方保持深度交流，形成区别于市场共识的一手判断；',
        '密切跟踪覆盖标的财报季业绩、关键经营指标（KPI）及重大催化事件，直接向投资经理输出可落地的投资建议并协同管理组合下行风险。',
      ],
      en: [
        'Perform exhaustive bottom-up fundamental research on covered sectors and public companies, dissecting unit economics, competitive moats and capital-return drivers;',
        'Build and maintain dynamic three-statement financial models, earnings forecasts and valuation analyses (DCF, multiples and scenario sensitivities) to identify key inflections;',
        'Execute disciplined primary channel checks and maintain active dialogue with management teams, supply-chain contacts, industry specialists and sell-side analysts;',
        'Monitor earnings releases, KPIs and catalysts across covered names to deliver actionable recommendations and assist portfolio managers with risk management.',
      ],
    },
    lookingFor: {
      zh: [
        '海内外知名高校金融、经济学、会计、商业分析或理工科本科及以上学历，具备突出的学术背景与研究深度；',
        '2 至 5 年以上买方投资机构、顶级投行投资银行部（IBD）、核心卖方行业研究或一线私募股权（PE）相关工作经验；',
        '精通财务报表分析、会计准则及 Excel 精细化建模，熟练使用 Bloomberg、FactSet 或 Capital IQ 等机构级研究工具；',
        '对市场共识保持审慎怀疑与独立判断，具备出色的书面与口头表达能力，能够在高标准、快节奏的投研环境中持续产出高质量研究并严格遵守合规要求。',
      ],
      en: [
        'Bachelor’s or advanced degree in Finance, Economics, Accounting, Engineering or a related discipline with a strong academic track record;',
        '2–5+ years of relevant experience in buy-side investing, investment banking, top-tier equity research or private equity;',
        'Exceptional command of accounting principles, financial statement analysis and Excel modeling, with fluency in Bloomberg, FactSet or Capital IQ;',
        'Skepticism of consensus, strong written and verbal pitching skills, resilience under high standards and uncompromising commitment to ethics and compliance.',
      ],
    },
  },
  {
    id: 'equity-analyst',
    department: 'equity',
    departmentLabel: { zh: '权益投资', en: 'Equities' },
    tracks: ['fulltime'],
    trackLabel: { zh: '全职', en: 'Full-Time' },
    locations: ['hongkong'],
    locationLabel: { zh: '香港', en: 'Hong Kong' },
    title: { zh: '权益投资研究员', en: 'Equity Investment Analyst' },
    summary: {
      zh: '立足香港面向亚太及全球权益市场，结合宏观周期与个股盈利趋势发掘高风险调整后回报的股票投资机会，深度参与组合构建与仓位决策。',
      en: 'Cover Asia-Pacific and global equity markets from Hong Kong, combining cycle awareness with company-level conviction to generate risk-adjusted equity ideas and support portfolio construction.',
    },
    work: {
      zh: [
        '围绕港股、美股及亚太重点权益市场开展跨行业比较与核心标的深度研究，发掘具备显著风险调整后回报空间的多头及多空投资机会；',
        '独立撰写机构级投资备忘录（Investment Memo），清晰界定核心投资逻辑、估值安全边际、盈利催化剂、潜在下行风险与退出触发条件；',
        '持续跟踪行业资本开支周期、盈利一致预期修正与跨市场资金配置动向，在投研讨论中直接向投资决策层进行策略路演并接受多维度质询；',
        '协同组合与风控团队评估持仓流动性、行业相关性及风格因子暴露，从组合维度持续优化权益资产的收益风险比。',
      ],
      en: [
        'Analyze equity opportunities across Hong Kong, US and broader Asia-Pacific markets, integrating sector comparisons with bottom-up earnings conviction;',
        'Author institutional-grade investment memos detailing core thesis, valuation margin of safety, key catalysts, downside scenarios and exit criteria;',
        'Track industry capex cycles, earnings-revision momentum and cross-border positioning, pitching actionable ideas directly to investment decision-makers;',
        'Partner with portfolio and risk teams to evaluate liquidity, sector correlations and style exposures to optimize portfolio-level risk-adjusted returns.',
      ],
    },
    lookingFor: {
      zh: [
        '海内外知名高校金融、经济学、财务或理工科相关专业本科及以上学历，持有 CFA 资格或具备顶尖买方/卖方权益研究履历者优先；',
        '3 年以上公开市场权益投资研究、对冲基金或头部资产管理机构股票分析经验，熟悉科技、高端制造、消费或金融等核心板块；',
        '具备扎实的估值定价功底与组合管理视角，深刻理解仓位尺度、风险预算与市场流动性对真实投资业绩的影响；',
        '具备高度的智识诚实与抗压能力，勇于面对市场检验并依据客观证据果断修正判断，兼具独立思考深度与高效团队协作意识。',
      ],
      en: [
        'Bachelor’s or advanced degree in Finance, Economics or a quantitative/business field; CFA designation or top buy-side/sell-side track record preferred;',
        '3+ years of public-market equity investing or research experience at a hedge fund or premier asset manager across technology, industrials, consumer or financials;',
        'Strong valuation judgment paired with portfolio awareness—understanding sizing, risk budgeting and liquidity constraints;',
        'Intellectual honesty to revise views promptly as evidence changes, strong composure under market volatility and collaborative rigor.',
      ],
    },
  },
];

export const HIRING_STEPS = [
  {
    step: '01',
    code: 'APPLICATION',
    title: { zh: '在线申请与履历审阅', en: 'Application & Review' },
    body: {
      zh: '选择意向岗位与工作地点，提交教育背景与个人简历（CV）。每一份申请均由对应方向的投研团队直接审阅。',
      en: 'Select your target role and location and submit your academic background and CV. Every application is reviewed directly by our research team.',
    },
  },
  {
    step: '02',
    code: 'INITIAL DIALOGUE',
    title: { zh: '投研团队初面', en: 'Research Team Screen' },
    body: {
      zh: '所有申请均由对应方向投研团队滚动审阅；对于背景高度契合的候选人，我们将直接邀请您围绕代表性研究经历、建模项目或市场观点展开初面沟通。',
      en: 'Applications are reviewed on a rolling basis directly by our research teams. Candidates whose backgrounds align strongly with our needs will be invited to discuss their key research or analytical work.',
    },
  },
  {
    step: '03',
    code: 'TECHNICAL & CASE',
    title: { zh: '专业能力与案例深度面谈', en: 'Technical & Case Interviews' },
    body: {
      zh: '聚焦真实的统计建模、宏观定价、财务拆解或投资逻辑推演，全面考察您的分析深度、定量素养与面对不确定性时的决策框架。',
      en: 'Focused on real statistical modeling, macro pricing, financial analysis or investment reasoning—evaluating depth of rigor and decision frameworks under uncertainty.',
    },
  },
  {
    step: '04',
    code: 'FINAL ALIGNMENT',
    title: { zh: '终面与录用沟通', en: 'Final Round & Offer' },
    body: {
      zh: '与核心投研负责人坦诚交流长期研究定位、团队协作方式与发展空间，在双方对专业标准与长期目标充分一致后发出正式录用意向。',
      en: 'Candid conversations with senior investment leadership around long-term research focus, team culture and mutual alignment prior to extending a formal offer.',
    },
  },
];
