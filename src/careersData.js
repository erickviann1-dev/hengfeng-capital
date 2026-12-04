// Shared institutional open roles & hiring process definitions for CulturePage and ContactForm.

export const CAREER_ROLES = [
  {
    id: 'global-macro',
    department: 'macro',
    departmentLabel: { zh: '宏观与产业', en: 'Macro & Fundamental' },
    tracks: ['experienced', 'campus'],
    trackLabel: { zh: '全职 · 社招 / 校招', en: 'Full-Time · Experienced & New Grad' },
    locations: ['beijing', 'hongkong', 'newyork'],
    locationLabel: { zh: '北京 · 香港 · 纽约', en: 'Beijing · Hong Kong · New York' },
    title: { zh: '全球宏观与跨资产策略研究员', en: 'Global Macro & Cross-Asset Researcher' },
    summary: {
      zh: '追踪主要经济体财政与货币边界、美元流动性及跨境资本流动，形成事件驱动的路径分析与跨资产配置判断。',
      en: 'Analyze fiscal and monetary boundaries, dollar funding and cross-border flows through event-driven path analysis and cross-asset allocation views.',
    },
    work: {
      zh: [
        '搭建主要经济体利率、汇率、银行准备金与主权债定价追踪框架；',
        '拆解宏观政策分歧与股权风险溢价偏离，提出具备明确先行指标的跨市场假设；',
        '参与组合情景压力测试，为每项核心宏观判断维护事前证伪清单与事后复盘记录。',
      ],
      en: [
        'Build tracking frameworks across sovereign rates, FX, bank reserves and cross-market funding conditions;',
        'Decompose policy divergence and equity risk-premium dislocations into testable cross-asset theses;',
        'Contribute to portfolio stress scenarios while maintaining upfront falsification criteria and post-event reviews.',
      ],
    },
    lookingFor: {
      zh: [
        '经济学、金融学、数学或理工科背景，具备独立宏观框架与扎实的数据处理能力；',
        '善于剥离市场叙事噪音，习惯用可核查的货币市场与高频指标检验判断；',
        '具备智识谦逊，敢于质疑主流共识并在证据变化时果断修正观点。',
      ],
      en: [
        'Strong grounding in economics, finance or quantitative disciplines with independent analytical judgment;',
        'Habit of testing narratives against observable funding, rates and high-frequency macro data;',
        'Intellectual humility to challenge consensus and revise views promptly when facts change.',
      ],
    },
  },
  {
    id: 'industry-supply-chain',
    department: 'macro',
    departmentLabel: { zh: '宏观与产业', en: 'Macro & Fundamental' },
    tracks: ['experienced'],
    trackLabel: { zh: '全职 · 社招', en: 'Full-Time · Experienced' },
    locations: ['beijing', 'hongkong'],
    locationLabel: { zh: '北京 · 香港', en: 'Beijing · Hong Kong' },
    title: { zh: '科技与高端制造行业研究员（一线调研）', en: 'Technology & Industrial Supply-Chain Analyst' },
    summary: {
      zh: '深入半导体设备、算力基础设施与核心制造产业链一线，跟踪订单验证节奏、毛利边际变化与资本开支回报周期。',
      en: 'Conduct primary supply-chain research across semiconductor equipment, compute infrastructure and advanced manufacturing, tracking qualification milestones and margin inflections.',
    },
    work: {
      zh: [
        '独立开展企业走访、产业链上下游访谈与产线验证进度核查，形成区别于卖方共识的一手认知；',
        '建立细分行业供需、产能利用率与成本传导模型，识别毛利率边际拐点；',
        '结合宏观风险溢价与估值安全边际，评估基本面确定性与二级市场定价节奏的匹配度。',
      ],
      en: [
        'Lead on-site visits and supply-chain checks across equipment, component and infrastructure vendors;',
        'Model capacity utilization, cost pass-through and gross-margin inflections across industrial cycles;',
        'Bridge primary fundamental conviction with secondary-market valuation and risk-premium timing.',
      ],
    },
    lookingFor: {
      zh: [
        '2 年以上买方/核心卖方行业研究或相关科技产业一线经验，覆盖半导体、AI 基础设施或高端制造优先；',
        '不满足于桌面二手报告，具备极强的现场细节洞察力与交叉核验习惯；',
        '理解工业化库存与资本开支周期，能清晰区分长期产业趋势与短期交易波动。',
      ],
      en: [
        '2+ years in buy-side/sell-side research or operating roles in semiconductors, AI infrastructure or advanced manufacturing;',
        'Proven discipline in primary verification beyond desk-bound consensus reports;',
        'Clear grasp of capex timing, inventory cycles and secondary-market pricing dynamics.',
      ],
    },
  },
  {
    id: 'quant-equity',
    department: 'quant',
    departmentLabel: { zh: '量化研究', en: 'Quantitative Research' },
    tracks: ['experienced', 'campus'],
    trackLabel: { zh: '全职 · 社招 / 校招', en: 'Full-Time · Experienced & New Grad' },
    locations: ['beijing', 'hongkong', 'newyork'],
    locationLabel: { zh: '北京 · 香港 · 纽约', en: 'Beijing · Hong Kong · New York' },
    title: { zh: '量化权益研究员', en: 'Quantitative Equity Researcher' },
    summary: {
      zh: '从经济逻辑与市场微观结构出发构建跨周期权益信号，推动研究信号在真实流动性与交易成本约束下转化为组合表现。',
      en: 'Develop cross-cycle equity signals rooted in economic logic and market microstructure, validating performance under realistic liquidity and trading friction.',
    },
    work: {
      zh: [
        '基于时点可见（Point-in-Time）数据构建量价、基本面与事件驱动信号，严格排查前视与幸存者偏差；',
        '设计同日同池条件随机对照、跨市场状态分组与持有期衰减检验，剥离行业贝塔贡献；',
        '将信号研究与组合优化、换手约束、冲击成本及容量边界评估紧密结合。',
      ],
      en: [
        'Design point-in-time price-volume, fundamental and event signals free of look-ahead and survivorship bias;',
        'Run conditional same-day random controls, regime splits and horizon-decay tests to isolate true alpha;',
        'Integrate signal research directly with portfolio construction, turnover budgets and capacity limits.',
      ],
    },
    lookingFor: {
      zh: [
        '数学、统计、物理、计算机或金融工程等相关专业硕士及以上（优秀本科亦可）；',
        '对统计显著性、多重检验校正与反过拟合有极高洁癖，熟练掌握 Python / C++ 与大规模数据处理；',
        '兼具学术严谨度与买方务实感，关心真实交易条件下的净收益分布。',
      ],
      en: [
        'Strong academic foundation in mathematics, statistics, physics, computer science or quantitative finance;',
        'Uncompromising rigor on statistical significance, multiple testing and overfitting; fluent in Python or C++;',
        'Focused on realizable net return distributions under actual market friction.',
      ],
    },
  },
  {
    id: 'derivatives-microstructure',
    department: 'quant',
    departmentLabel: { zh: '量化研究', en: 'Quantitative Research' },
    tracks: ['experienced'],
    trackLabel: { zh: '全职 · 社招', en: 'Full-Time · Experienced' },
    locations: ['hongkong', 'newyork'],
    locationLabel: { zh: '香港 · 纽约', en: 'Hong Kong · New York' },
    title: { zh: '衍生品与市场微观结构研究员', en: 'Derivatives & Market Microstructure Researcher' },
    summary: {
      zh: '研究期权做市对冲流、跨市场相对价值与流动性穿刺机制，捕捉衍生品与现货之间的结构性定价偏差。',
      en: 'Study option-dealer hedging flows, cross-market relative value and liquidity dislocations across derivatives and underlying equities.',
    },
    work: {
      zh: [
        '建模期权正负伽马环境与做市商动态对冲对标的波动及流动性吸收的传导机制；',
        '测算在岸/离岸利率、汇率远期点差与跨市场套利头寸的真实融资及对冲成本；',
        '协助设计跨资产组合的尾部风险对冲结构，评估不同波动率状态下的保护性价比。',
      ],
      en: [
        'Model dealer gamma positioning and dynamic hedging impacts on index volatility and liquidity absorption;',
        'Quantify onshore/offshore funding, forward swap points and real hedging costs for relative-value trades;',
        'Design tail-risk hedge overlays calibrated to volatility regimes and carry trade-offs.',
      ],
    },
    lookingFor: {
      zh: [
        '深入理解期权定价、波动率曲面、随机微积分或高频订单簿微观结构；',
        '具备顶级做市商、多策略对冲基金或衍生品自营台研究/交易经验者优先；',
        '逻辑极度清晰，能够在极端市场波动下保持冷静拆解机制。',
      ],
      en: [
        'Deep command of option pricing, volatility surfaces, stochastic calculus or order-book microstructure;',
        'Prior experience at a leading market maker, multi-strategy fund or derivatives desk preferred;',
        'Calm analytical clarity under elevated cross-asset volatility.',
      ],
    },
  },
  {
    id: 'research-systems-engineer',
    department: 'engineering',
    departmentLabel: { zh: '基础设施工程', en: 'Research Engineering' },
    tracks: ['experienced', 'campus'],
    trackLabel: { zh: '全职 · 社招 / 校招', en: 'Full-Time · Experienced & New Grad' },
    locations: ['beijing', 'hongkong'],
    locationLabel: { zh: '北京 · 香港', en: 'Beijing · Hong Kong' },
    title: { zh: '投研数据与核心系统工程师', en: 'Quantitative Data & Core Systems Engineer' },
    summary: {
      zh: '构建支撑跨市场宏观与量化研究的高可靠数据底座、多源行情自动核验管线与可复现回测实验平台。',
      en: 'Architect reliable data pipelines, multi-vendor market-data reconciliation and reproducible research and risk platforms.',
    },
    work: {
      zh: [
        '设计并维护 Point-in-Time 时点数据仓库、版本指纹体系与多数据源收盘/复权自动稽核；',
        '优化大规模历史回测、条件随机路径模拟与因子计算引擎的吞吐效率与可复现性；',
        '搭建组合敞口、流动性深度与风险预算的实时监控基础设施。',
      ],
      en: [
        'Build point-in-time data infrastructure with immutable versioning and automated multi-vendor reconciliation;',
        'Optimize throughput and reproducibility for large-scale backtesting and Monte Carlo simulation engines;',
        'Develop real-time monitoring tools for portfolio exposures, market depth and risk budgets.',
      ],
    },
    lookingFor: {
      zh: [
        '扎实的计算机系统、数据结构与分布式/数据库功底，精通 Python / C++ / Rust / SQL 中至少两项；',
        '对数据一致性、零静默错误、代码简洁度与工程可审计性有极高标准；',
        '享受与研究员紧密并肩协作，把复杂研究构想沉淀为优雅稳定的生产工具。',
      ],
      en: [
        'Strong computer science and systems fundamentals with fluency in at least two of Python, C++, Rust or SQL;',
        'High bar for data consistency, zero silent failures and clean, auditable architecture;',
        'Enjoys partnering directly with researchers to turn complex ideas into dependable systems.',
      ],
    },
  },
  {
    id: 'research-intern',
    department: 'quant',
    departmentLabel: { zh: '宏观与产业 · 量化研究', en: 'Macro & Quantitative' },
    tracks: ['campus'],
    trackLabel: { zh: '实习生（常年开放）', en: 'Internship · Rolling' },
    locations: ['beijing', 'hongkong', 'newyork'],
    locationLabel: { zh: '北京 · 香港 · 纽约', en: 'Beijing · Hong Kong · New York' },
    title: { zh: '投研与量化研究实习生', en: 'Research & Quantitative Intern' },
    summary: {
      zh: '面向海内外顶尖高校在读本科、硕士及博士研究生，直接参与真实宏观、产业或量化核心课题，优秀者可直接获全职录用意向。',
      en: 'Open year-round to outstanding undergraduate, master’s and PhD students working directly on live macro, industry or quantitative research projects with full-time return offers.',
    },
    work: {
      zh: [
        '在资深研究员指导下独立负责一个完整可验证的研究子课题，涵盖数据清洗、假设建模与实证复盘；',
        '直接参与团队周度投研讨论，针对真实市场定价问题发表独立意见并接受追问；',
        '实习周期灵活（3 个月起），支持暑期及日常深度研究合作。',
      ],
      en: [
        'Own an end-to-end testable research project alongside senior researchers, from data audit to empirical review;',
        'Participate directly in weekly investment debates, defending independent views on live market questions;',
        'Flexible duration (3+ months) across summer and off-cycle research cohorts.',
      ],
    },
    lookingFor: {
      zh: [
        '强烈的求知欲、扎实的数理/经济/计算机基础，以及清晰的口头与书面逻辑表达能力；',
        '无需既有金融实习或华丽头衔——我们更看重您独立拆解复杂问题的思考深度；',
        '欢迎在提交时附上您独立完成的研究笔记、论文、竞赛项目或开源代码链接。',
      ],
      en: [
        'Genuine curiosity, rigorous quantitative, economic or engineering fundamentals, and crisp communication;',
        'No prior finance internship required—we care most about how you dissect unfamiliar problems;',
        'Independent research notes, papers, competition work or open-source repositories are warmly welcomed.',
      ],
    },
  },
];

export const HIRING_STEPS = [
  {
    step: '01',
    code: 'APPLICATION',
    title: { zh: '递交背景与思考', en: 'Share Your Work' },
    body: {
      zh: '无需传统求职信。除个人履历外，非常欢迎附上您独立完成的研究笔记、论文或开源项目；一份投递将自动纳入全部合适方向与城市的综合评估。',
      en: 'No formal cover letter required. Alongside your background, independent research notes, papers or code are welcome; a single submission is considered across all relevant roles and hubs.',
    },
  },
  {
    step: '02',
    code: 'INITIAL DIALOGUE',
    title: { zh: '投研与工程初谈', en: 'Research & Engineering Call' },
    body: {
      zh: '我们实行滚动审阅机制，通常在一周内由投研或工程团队成员直接与您对接，围绕您最自豪的一段研究或工程经历展开实质交流。',
      en: 'Applications are reviewed on a rolling basis. Within roughly a week, a member of our research or engineering team connects directly to walk through work you are proudest of.',
    },
  },
  {
    step: '03',
    code: 'PROBLEM SOLVING',
    title: { zh: '专业深度探讨', en: 'Collaborative Problem Solving' },
    body: {
      zh: '聚焦真实市场定价、概率与逻辑推演、数据边界核查或系统架构设计。我们不考死记硬背的金融术语，而是观察您拆解未知问题的思维过程。',
      en: 'Centered on real pricing logic, probability reasoning, data hygiene or systems architecture. Rather than testing memorized jargon, we explore how you reason through open problems.',
    },
  },
  {
    step: '04',
    code: 'MUTUAL ALIGNMENT',
    title: { zh: '双向契合与加入', en: 'Mutual Alignment' },
    body: {
      zh: '与核心团队坦诚沟通长期研究方向、协作节奏与彼此期待。顶级合作建立在双方对专业标准与长期目标的共同确认之上。',
      en: 'Candid conversations with senior team members around long-term research focus, collaboration style and shared expectations before making a mutual commitment.',
    },
  },
];
