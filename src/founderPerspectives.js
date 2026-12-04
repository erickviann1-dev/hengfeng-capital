// Institutional research perspectives distilled from Hengfeng Capital's internal macro,
// market-structure, and industrial-cycle research notes.
// Designed to complement (without overlapping) existing published views on RMB equity repricing,
// A-share stabilisation, and the April–October 2026 dollar liquidity review.

export const founderPerspectives = [
  {
    id: 'view-liquidity-gamma-and-ai-risk',
    slug: 'liquidity-gamma-and-ai-risk',
    topic: { zh: '市场结构', en: 'MARKET STRUCTURE' },
    image: 'views-liquidity-structure.jpg',
    imageAlt: {
      zh: '薄雾暮色中的香港中环与维多利亚港金融建筑群，呈现跨市场流动性与交易结构观察',
      en: 'Hong Kong Central and Victoria Harbour towers in slate twilight mist, reflecting cross-market liquidity and market structure',
    },
    title: {
      zh: '流动性穿刺、期权做市与AI资本开支的风险分层',
      en: 'Liquidity Spikes, Option Hedging and Risk Tiers in AI Capex',
    },
    subtitle: {
      zh: '从跨资产联动、正伽马环境到美元货币市场的实证观察',
      en: 'Cross-asset correlation, positive-gamma positioning and empirical US funding checks',
    },
    date: { zh: '2026年11月22日', en: '22 November 2026' },
    detailDate: { zh: '2026年11月22日', en: 'November 22, 2026' },
    dateISO: '2026-11-22',
    view: {
      zh: '跨资产高相关性、期权做市商对冲与AI资本开支的兑现错位，正在重塑全球资产的波动方式。与其追逐宏大叙事，不如回到货币市场利差与产业链利用率等可验证指标。',
      en: 'High cross-asset correlation, dealer option hedging and timing mismatches in AI capital expenditure are reshaping market volatility. Observable money-market spreads and capacity utilization matter more than sweeping narratives.',
    },
    takeaway: {
      zh: '近期全球风险资产的剧烈波动，核心来自跨资产相关性上升与快速现金化，而非单一事件驱动。在分析国内市场时，需要区分机构对冲持仓与主动方向判断；在评估AI投资周期时，应按基础设施、应用层与上游配套进行风险分层；在判断美国流动性时，应以EFFR、SOFR、银行准备金与TGA等公开指标为依据，而非情绪化推演。',
      en: 'Recent swings across global risk assets stem largely from elevated cross-asset correlation and rapid cash raising rather than a single trigger. Assessing markets requires separating dealer hedging flows from directional conviction, differentiating risk tiers across the AI value chain, and testing US funding stress against observable indicators such as EFFR, SOFR, bank reserves and the Treasury General Account.',
    },
    introduction: {
      zh: [
        '当不同市场、不同类别的资产在同一时间出现剧烈同向波动时，市场往往急于寻找一个能够解释一切的宏观故事。但从交易结构观察，很多看似混乱的价格波动，背后往往是跨资产关联度过高、资金快速现金化以及地缘与库存周期交织所触发的连锁反应。',
        '面对高波动环境，真正重要的工作是把三类容易混淆的问题拆分开来：交易结构带来的短期价格失真、产业资本开支周期中的真实风险分布，以及美元货币市场中可被数据检验的流动性边界。',
      ],
      en: [
        'When assets across regions and classes move sharply in the same direction, investors naturally reach for a single overarching story. Viewed through market structure, however, much of that turbulence reflects elevated cross-asset correlation, rapid cash raising and inventory dislocations feeding back into prices.',
        'In such environments, the analytical task is to separate three distinct layers: short-term price distortion driven by trading mechanics, the uneven distribution of risk inside the AI capital-expenditure cycle, and the measurable boundaries of US dollar money-market liquidity.',
      ],
    },
    sections: [
      {
        title: {
          zh: '交易约束、机构考核与情绪错杀',
          en: 'Institutional constraints, mandate pressure and indiscriminate selling',
        },
        paragraphs: {
          zh: [
            '在市场情绪极端悲观的阶段，优质资产往往与高风险资产一同承压。部分具备核心竞争力的科技成长企业，在价格快速回落后，其远期估值已接近个位数市盈率，甚至开始呈现出接近高股息资产的定价特征。当价格跌到这一区间时，市场讨论的往往已不再是企业长期竞争力，而是短期资金的抛售压力。',
            '国内市场的盘中分化同样暴露出机构交易约束的影响。部分机构既面临最低权益仓位的配置要求，又承受短期净值考核压力。当市场承压时，组合经理既不愿承担隔夜波动风险，又必须维持既定仓位比例，结果便表现为一端集中卖出、另一端被动买入的极端分化。',
            '**这种结构提醒我们，资本市场中最具破坏力的情绪往往是急躁。** 一旦被短期绩效压力驱使，投资行为就容易滑向追涨杀跌，或者出于侥幸心理，只寻找支持既有持仓的论据。对于规模化长期资金而言，收益的稳定性与回撤控制远比短期弹性更重要，这也是我们在内部投研管理中避免以单一短期净值指标制造急躁氛围的根本原因。',
          ],
          en: [
            'During bouts of acute pessimism, high-quality businesses frequently sell off alongside fragile balance sheets. Some competitive technology companies have traded down to single-digit forward earnings multiples, taking on valuation characteristics closer to mature dividend payers. At that point, price action says less about long-term competitiveness than about near-term forced selling.',
            'Intraday polarization in domestic equities also reflects institutional constraints. Funds bound by minimum equity allocation rules while facing short-term net-asset-value scrutiny often avoid overnight risk without breaching mandate floors, producing sharp rotation out of one corner of the market and forced buying in another.',
            '**This dynamic underscores why impatience is one of the costliest forces in capital markets.** Short-term performance pressure pushes investors toward chasing momentum or seeking confirmation for existing positions. For institutional capital, consistency and drawdown discipline matter far more than short-lived upside, which is why sound investment management avoids simplistic short-term performance targets.',
          ],
        },
      },
      {
        title: {
          zh: '正伽马环境下的期权做市：别把对冲持仓误读为方向押注',
          en: 'Positive-gamma option markets: separating hedging flows from directional bets',
        },
        paragraphs: {
          zh: [
            '观察国内衍生品市场时，一个常见的误区是直接依据公开的机构多空持仓数量来判断市场方向。有时可以看到，部分代客机构在市场阶段性高位持有大量多头头寸，而在低位持有大量空头头寸。如果将其简单理解为机构的主动方向性判断，极易产生误判。',
            '在存在做市商机制的期权市场中，做市商需要根据期权头寸的希腊字母敞口，对标的资产持续进行动态对冲；随后，跨市场、跨期限的套利资金会迅速抹平合约与一篮子成分股之间的价差。因此，账面上呈现的多空持仓，相当一部分对应的是中性对冲与套利头寸，而非裸露的方向性押注。',
            '**当市场处于正伽马环境时，做市商的动态对冲操作会倾向于高抛低吸，客观上吸收流动性、抑制价格波动，使指数在主要价格区间内呈现出区间震荡特征。** 理解这一微观机制，有助于在解读持仓数据和盘面波动时剥离噪音，不把机械对冲当成趋势信号。',
          ],
          en: [
            'A recurring mistake in reading domestic derivatives data is treating published institutional long and short positions as straightforward directional bets. Client-facing institutions sometimes hold large long positions near market highs and large short positions near lows. Taking those figures at face value as active conviction frequently leads to the wrong conclusion.',
            'Under a market-maker framework, dealers dynamically hedge option exposures in the underlying asset, while cross-market and calendar arbitrageurs close pricing gaps across contracts and equity baskets. Much of the visible positioning therefore reflects neutral hedging and arbitrage inventory rather than outright directional views.',
            '**In a positive-gamma regime, dynamic dealer hedging tends to sell into rallies and buy into dips, absorbing liquidity and dampening realized volatility into a range-bound pattern.** Understanding this microstructure helps separate mechanical flows from genuine trend signals.',
          ],
        },
      },
      {
        title: {
          zh: 'AI投资周期的风险分层：从黑天鹅到灰犀牛',
          en: 'Risk tiers in the AI investment cycle: from black swan to gray rhino',
        },
        paragraphs: {
          zh: [
            '围绕人工智能的大规模资本开支，市场正在经历从单边乐观向审慎评估的过渡。此前业内高层在外滩年会上公开提示，有必要提前储备政策工具，以防范人工智能投资不及预期可能引发的金融波动。当一项风险已被政策讨论纳入视野，它就不再是不可预知的黑天鹅，而更接近需要持续跟踪的灰犀牛。',
            '更重要的是，人工智能产业链内部的风险分布极不均匀。从风险特征来看，相关投资大致可以分为三个层级：第一类是算力与数据中心等重资产基础设施；第二类是面向终端的AI应用层；第三类是为整个AI产业提供支撑的上游基础环节，例如半导体制造装备、关键元器件与电力系统。**在这三类之中，上游基础支撑环节的商业确定性与抗风险能力往往相对更高。**',
            '近几年国内算力网络建设投入规模庞大，但截至年中公开引用的行业数据显示，部分算力设施的整体上架率约为71.4%，意味着仍有近三成资源尚未上架；部分区域性大型算力中心甚至出现上架率不足五成、实际利用率不足三成的情况。这里隐藏着两层现实约束：一是上游设备与能源成本变化向中下游传导，挤压算力运营方的毛利空间；二是巨额前期资本开支与下游商业化现金流回收之间的时间错位。如果扩产速度持续快于有效需求释放，个别主体的现金流承压就可能沿着融资链条形成信用风险。',
          ],
          en: [
            'Large-scale capital expenditure around artificial intelligence is moving from unquestioned enthusiasm toward closer scrutiny. Senior policy voices have explicitly raised the need to prepare policy tools in case shortfalls in AI investment returns trigger financial stress. Once a risk enters public policy preparation, it ceases to be an unforeseen black swan and becomes a visible gray rhino.',
            'Crucially, risk is not distributed evenly across the AI value chain. Investments broadly fall into three tiers: heavy-asset compute and data-center infrastructure, end-user AI applications, and enabling upstream industries such as semiconductors and power supply. **Among the three, the enabling upstream layer generally carries stronger commercial visibility and lower balance-sheet fragility.**',
            'Massive domestic compute build-outs over recent years illustrate the gap between capacity and monetization. Industry data cited at mid-year pointed to an average rack-mounting rate near 71.4%, leaving almost 30% of capacity unmounted, with certain regional supercomputing centers below 50% mounted and under 30% utilized. Two constraints follow: upstream equipment and energy costs can compress operator margins, and front-loaded capital expenditure can outrun commercial cash-flow realization. Where expansion runs well ahead of usable demand, cash-flow pressure can eventually transmit along credit channels.',
          ],
        },
      },
      {
        title: {
          zh: '检验美国流动性：回到货币市场指标，而非阴谋论',
          en: 'Testing US dollar liquidity: money-market data over speculation',
        },
        paragraphs: {
          zh: [
            '每当美股出现急跌，市场上总会流传美国宏观流动性已发生系统性断裂或存在人为操盘的猜测。这类解释大多是从已发生的价格结果倒推原因，缺乏可检验的机制。判断美元资金面是否真正失衡，必须回到货币市场的基准指标。',
            '从高频观测看，有效联邦基金利率（EFFR）整体维持平稳，未触及政策利率目标区间上沿，说明银行间隔夜拆借尚未失衡；有担保隔夜融资利率（SOFR）虽偶有脉冲式上行，但未形成持续走高的趋势；短期商业票据的信用利差也未出现失控扩张。**仅凭这些核心指标，目前尚不足以确认美国已发生系统性宏观流动性危机。**',
            '但这并不意味着可以掉以轻心。结构层面上，三个缓冲变量正在收紧：一是隔夜逆回购工具（ON RRP）余额已降至低位，过去吸收流动性波动的缓冲池显著缩小；二是银行准备金规模在3万亿美元附近徘徊，虽仍处于充足区间，但安全余量已不如从前；三是财政部一般账户（TGA）随着国债发行节奏变化，随时可能对短期融资市场形成阶段性抽水。因此，真正值得每日跟踪的是TGA余额变动、SOFR相对其他货币市场利率的利差，以及SOFR市场的融资成交规模。',
            '近期美国利率曲线也给出了值得玩味的分化：3个月与6个月国库券收益率回落幅度明显大于10年期与30年期长债。市场定价的重点或许并非全面转向宽松，而是针对潜在的储备管理购买操作（RMP）进行预期交易。需要明确区分的是，即便在政策偏紧的背景下，央行也可能通过克制规模的技术性购债来稳定短端回购利率、维护准备金充足，这与主动刺激资产价格的全面量化宽松（QE）有着本质区别。',
          ],
          en: [
            'Whenever US equities drop abruptly, narratives quickly emerge claiming that US macro liquidity has snapped or that prices are being engineered. Most of those claims reason backward from price moves without a testable mechanism. Diagnosing genuine funding stress requires checking core money-market indicators.',
            'High-frequency readings show the Effective Federal Funds Rate (EFFR) staying steady below the top of its target band, pointing to balanced interbank overnight funding. The Secured Overnight Financing Rate (SOFR) has seen brief spikes without establishing a sustained upward trend, and short-term commercial paper spreads remain contained. **On those core metrics, there is not yet conclusive evidence of a systemic US funding breakdown.**',
            'Structural buffers, however, have thinned. Overnight Reverse Repo (ON RRP) balances are largely depleted, shrinking the cushion that previously absorbed liquidity swings; bank reserves hover near $3 trillion—still ample, but with narrower headroom; and Treasury issuance rebuilding the Treasury General Account (TGA) can periodically drain short-term funding. Daily monitoring therefore focuses on TGA balances, SOFR spreads against policy rates, and repo financing volumes.',
            'Recent divergence along the US Treasury curve reinforces this reading: yields on 3- and 6-month T-bills have declined noticeably faster than 10- and 30-year yields. Rather than pricing broad monetary easing, the front end appears to reflect expectations for technical Reserve Management Purchases (RMP) to stabilize repo markets if reserve pressures build. Technical purchases aimed at preventing short-rate dislocation are fundamentally different from full-scale quantitative easing designed to stimulate asset prices.',
          ],
        },
      },
      {
        title: {
          zh: '把投资与投机分开，不被单一海外波动牵着走',
          en: 'Separating investment from speculation across markets',
        },
        paragraphs: {
          zh: [
            '还有一个在跨市场观察中反复出现的思维惯性：只要隔夜美股大幅回调，国内权益资产就必然跟随下挫。然而从历史统计回测来看，中国权益市场与美国权益市场之间的相关性并不稳定，部分阶段甚至呈现微弱负相关，整体缺乏显著的线性传导。把海外单日涨跌当作国内资产定价的唯一锚点，本质上是对本土核心资产的内在估值缺少独立坐标。',
            '在复杂的高波动周期里，保持清晰的边界尤为重要。投资是基于基本面、估值与安全边际的长期配置；投机则是基于资金结构、赔率与交易条件的博弈。两者本身各有纪律，最危险的做法是用产业宏大叙事去为短线追涨杀跌寻找借口。',
            '在控制风险时，当价格在关键区域遭遇资金拒绝，无需等到所有负面数据出齐才着手调整敞口；而在市场恐慌释放后寻找长期配置机会时，也需要依靠独立估值与数据验证，而不是等所有市场参与者重新达成乐观共识。',
          ],
          en: [
            'Another persistent reflex is assuming that an overnight drop in US stocks must automatically dictate the next session in Chinese equities. Historical correlations between the two markets are statistically unstable and have even turned modestly negative over several regimes. Treating a single overseas session as the primary pricing anchor reflects a lack of independent valuation grounding at home.',
            'In volatile regimes, clarity of purpose matters. Investing rests on fundamentals, valuation and margin of safety; tactical trading rests on flows, payoff asymmetry and exit discipline. Each follows its own rules. The most costly error is borrowing long-term industry narratives to justify short-term momentum chasing.',
            'Risk reduction should not wait for universal confirmation once price action fails at key levels; equally, deploying capital into dislocated value requires independent valuation work and data verification well before consensus turns comfortable again.',
          ],
        },
      },
    ],
    disclosure: {
      zh: '本文整理自2026年11月研究观察，所涉行业统计及货币市场指标均来源于公开信息。观点仅用于专业研究交流，不构成任何投资建议或收益承诺。',
      en: 'Adapted from November 2026 research notes using publicly available industry and money-market data. For professional research discussion only; does not constitute investment advice or a promise of returns.',
    },
  },

  {
    id: 'view-land-to-equity-anchor',
    slug: 'land-to-equity-anchor',
    topic: { zh: '结构转型', en: 'STRUCTURAL TRANSITION' },
    image: 'mountains.webp',
    imageAlt: {
      zh: '群山连绵的远景轮廓，象征大型经济体核心资产体系的长期转型',
      en: 'Distant mountain ridges symbolising the long-term evolution of a major economy\'s core asset anchor',
    },
    title: {
      zh: '从土地财政到股权财政：大型经济体核心资产锚的长期转型',
      en: 'From Land Finance to Equity Finance: Rebuilding a Major Economy\'s Core Asset Anchor',
    },
    subtitle: {
      zh: '为什么保险、社保、地方化债与资本市场定位本质上是同一个问题',
      en: 'Why insurance liabilities, local debt resolution and capital-market development are part of one balance-sheet transition',
    },
    date: { zh: '2026年11月9日', en: '9 November 2026' },
    detailDate: { zh: '2026年11月9日', en: 'November 9, 2026' },
    dateISO: '2026-11-09',
    view: {
      zh: '大型经济体无法单纯依靠海外配置支撑国内长期负债。当地产进入存量调整，理解地方化债、保险预定利率下调与资本市场改革，需要回到核心资产锚的更替。',
      en: 'A large economy cannot rely solely on overseas portfolios to back domestic long-term liabilities. As property shifts to stock adjustment, local debt, falling insurance yields and capital-market reform point to one core asset-anchor transition.',
    },
    takeaway: {
      zh: '任何大型经济体的财政稳定、保险给付、养老金保值与社会财富积累，都需要一个体量足够庞大、能够持续创造真实价值的本土核心资产锚。过去二三十年，房地产与土地体系承担了这一角色并支撑了城市基础设施建设；随着房地产转向存量时代，金融体系正面临向股权财政与普惠大资管转型的长期命题。',
      en: 'Fiscal durability, insurance payouts, pension funding and household wealth accumulation in any major economy require a scalable domestic asset anchor capable of compounding real value. For decades, land and real estate filled that role while financing public infrastructure; as property enters a stock-adjustment phase, the financial system faces a multi-year transition toward equity-anchored finance and broad institutional asset management.',
    },
    introduction: {
      zh: [
        '讨论中国经济结构转型时，市场常常把房地产调整、地方债务化解、保险产品预定利率下调以及资本市场制度建设当作彼此独立的议题。但如果从国家资产负债表和长期资金配置的角度审视，这四条线索实际上指向同一个底层问题：一个大型经济体，究竟依靠什么资产来承载持续性的社会财富增长与长期负债？',
        '如果我们反向思考——假设过去几年房地产价格依然维持每年温和上涨，那么推动经济与金融结构转型的迫切性显然不会如此突出。正因为原有的核心资产载体进入了存量周期，重建新的资产锚才成为跨越十年的系统性课题。',
      ],
      en: [
        'Discussions of China\'s economic transition often treat property adjustment, local government debt resolution, declining insurance guarantee rates and capital-market reform as separate topics. Viewed through the national balance sheet and long-term capital allocation, however, all four converge on a single question: what domestic asset base can compound real value at sufficient scale to support long-term social and financial liabilities?',
        'Put differently, had residential real estate continued appreciating steadily over the past several years, the urgency of restructuring the financial anchor would have been far less acute. It is precisely because the legacy asset carrier has entered a stock phase that building a new core anchor has become a decade-defining transition.',
      ],
    },
    sections: [
      {
        title: {
          zh: '保险、养老与财政：为什么长期负债离不开持续增值的资产端',
          en: 'Insurance, pensions and public finance: why long liabilities require compounding assets',
        },
        paragraphs: {
          zh: [
            '保险行业近几年的变化提供了一个极为直观的切片。2020年之前，市场上曾普遍存在预定利率达到4.025%的长期年金产品；此后随着利率中枢下移，预定利率先后调整至3.5%、3%乃至更低水平。这一调整背后并非简单的行业监管变化，而是长期资产负债匹配的硬约束。',
            '保险公司收取保费后，必须通过跨越数十年的资产配置来覆盖未来的给付承诺。如果资产端长期无法产生足够稳健的真实回报，负债端的刚性承诺便难以为继。同样的算术法则适用于社保基金、企业年金以及各类长期社会保障体系。',
            '**换言之，核心资产的长期回报能力，决定了整个金融体系能否在低波动下履行跨期承诺。** 当无风险利率下行成为中期现实，长期资金对能够产生可持续现金流与股息增长的权益及实物资产的需求，便不再是可选项，而是资产负债表的必然要求。',
          ],
          en: [
            'Recent shifts in the insurance sector offer a clear window into this constraint. Prior to 2020, long-term annuity products routinely carried assumed pricing rates of 4.025%. As yields declined, those ceilings stepped down to 3.5%, 3% and lower. This reflects the hard arithmetic of long-duration asset-liability management rather than a passing regulatory choice.',
            'Insurers collect premiums today against payouts due decades later. When the asset side struggles to generate sufficient real return, rigid liability promises cannot be sustained. The exact same balance-sheet math governs social security funds, pensions and public welfare commitments.',
            '**In short, the compounding capacity of core assets determines whether a financial system can honor its intertemporal obligations.** In a lower risk-free rate environment, long-term pools of capital inevitably need exposure to assets that generate durable cash flows and growing distributions.',
          ],
        },
      },
      {
        title: {
          zh: '房地产曾扮演的历史角色，以及存量时代化债的本质',
          en: 'The historical role of real estate and the true nature of local debt resolution',
        },
        paragraphs: {
          zh: [
            '过去二三十年，房地产在中国经济中承担的远不只是居民居住和财富储蓄功能。它通过土地出让收入、抵押品扩张、银行信贷和地方融资平台，深度嵌入了城市化进程。地铁网络、高铁干线、机场港口、市政管网与通信基础设施的快速成型，都曾直接或间接依托于这套以土地和地产为信用核心的融资循环。',
            '即便没有直接持有房产的居民，也在日常出行、物流效率与公共服务改善中享受了这一资产扩张周期的外部红利。也正因如此，当房地产市场由增量扩张转向存量调整后，影响迅速超出了行业本身。',
            '**理解地方化债，不能只盯着债务余额和展期期限，更要看背后支撑偿债能力的核心资产是否发生了结构变化。** 当土地资产不再单边升值，原有的“土地抵押—融资建设—升值滚续”模式失去动能。如果缺乏能够持续创造税源与投资回报的新资产体系，化债就不只是短期流动性周转问题，而是漫长的资产负债表修复过程。',
          ],
          en: [
            'Over the past two to three decades, real estate served a role far broader than housing or household savings. Through land-transfer revenues, collateral expansion, bank credit and local financing vehicles, it anchored China\'s urbanization. Subways, high-speed rail, municipal utilities and telecommunications infrastructure were all financed directly or indirectly through that land-backed credit cycle.',
            'Even households without property ownership benefited indirectly from the resulting leap in public infrastructure and connectivity. Precisely because real estate sat at the center of that credit architecture, its transition from expansion to stock adjustment reverberated well beyond property developers.',
            '**Local debt resolution therefore cannot be assessed solely through maturities and refinancing terms; it hinges on what replaces land as the income-generating asset base.** Once land stops appreciating steadily, the legacy collateral cycle loses momentum. Without a new asset base capable of generating durable fiscal and financial returns, debt resolution becomes a prolonged balance-sheet adjustment rather than a short-term liquidity bridge.',
          ],
        },
      },
      {
        title: {
          zh: '为什么大型经济体无法照搬小型主权财富基金模式',
          en: 'Why major economies cannot rely on the small-nation sovereign fund model',
        },
        paragraphs: {
          zh: [
            '在国际比较中，部分人口仅数百万、人均资源或资本积累丰厚的国家，可以通过主权财富基金将绝大部分长期资金配置在全球股市与海外主权债券上，借助全球资产回报来支撑本国财政与高福利体系。对于体量相对有限的经济体而言，这是一种行之有效的路径。',
            '但拥有十余亿人口和完整工业体系的大型经济体面临完全不同的约束。海外多元化配置固然有其分散风险的价值，却不可能承载整个国家的长期养老、保险与居民财富基盘。大型经济体必须在内部培育出体量足够大、流动性和深度足够好、且与本土产业升级直接挂钩的核心资产池。',
            '从这一视角观察美国资本市场，其长期呈现“牛长熊短”的特征，除了企业盈利与创新能力之外，同样与资产结构密不可分：美国的养老金体系、共同基金、保险机构与居民金融资产高度集中于资本市场，使得权益资产承担了核心社会财富管理器的职能。这并非说政策可以决定股市涨跌，而是资本市场在国家金融架构中的定位决定了制度建设的长期方向。',
          ],
          en: [
            'Small, wealthy nations with populations of a few million can fund welfare systems by deploying sovereign wealth funds predominantly into overseas equities and foreign government bonds. For economies of that scale, global markets can easily absorb their capital and supply steady external returns.',
            'A major economy with more than a billion people and a full industrial base faces a fundamentally different constraint. Overseas diversification adds resilience, but global markets cannot absorb the entirety of its domestic pension, insurance and household wealth base. A large economy must cultivate a deep, liquid domestic asset pool anchored directly to local corporate value creation.',
            'Seen through this lens, the historical pattern of longer bull markets and shorter drawdowns in US equities reflects not only corporate profitability, but also institutional structure: pensions, mutual funds, insurers and household savings are deeply linked to capital markets. Markets still obey earnings, rates and cycles, yet the systemic role of equities shapes long-term institutional design.',
          ],
        },
      },
      {
        title: {
          zh: '走向股权财政、普惠大资管与银行—资本市场的长期分工',
          en: 'Toward equity-anchored finance, broad asset management and a clearer financial division of labor',
        },
        paragraphs: {
          zh: [
            '正是在这一背景下，从“土地财政”向“股权财政”的过渡才具备了清晰的历史逻辑。它的核心含义并不是简单期待某一类资产单边上涨，而是让具备持续研发能力、全球竞争力和稳定现金流的企业股权，逐步成为承载居民财富、机构长期资金与财政分红收益的重要载体。',
            '与之相伴的，是金融体系内部的清晰分工：**商业银行体系更适合服务成熟产业与大型基础设施的间接融资需求，而资本市场则承担为技术创新、产业升级与高不确定性成长企业定价的职责。** 与此同时，居民消费正从实物商品向服务消费迁移，并伴随着制造业升级带来的“消费平权”——过去高溢价的产品体验正在以更合理的成本普及，推动经济重心转向效率与品牌价值。',
            '面向未来，无论是银行理财、公募与私募基金，还是保险与养老金机构，都将围绕“普惠大资管”的方向发展：通过专业化、纪律化的资产管理机制，让更广泛的长期资金有序分享实体产业升级与优质企业成长的复利。这一转型不会一蹴而就，但它已经构成了理解未来十年中国金融体系变化和权益资产定价的重要坐标。',
          ],
          en: [
            'This is the structural logic behind the shift from land finance to equity-anchored finance. The objective is not to engineer one-way price rallies, but to allow shares in productive, globally competitive, cash-generative businesses to serve as a durable carrier for household wealth, institutional portfolios and long-term fiscal dividends.',
            'Alongside this shift comes a clearer functional division within finance: **commercial banks remain best suited to funding mature industries and public infrastructure, while capital markets take primary responsibility for pricing technological innovation and emerging industrial leaders.** At the same time, domestic demand is shifting gradually from goods toward services, reinforced by industrial upgrading that brings higher-quality products and experiences to broader segments of consumers at accessible prices.',
            'Looking ahead, wealth managers, funds, insurers and pension institutions are converging around broad institutional asset management—channeling long-horizon capital into productive corporate growth with professional risk governance. This transition will unfold over years rather than quarters, yet it forms the essential foundation for understanding how China\'s financial architecture and equity valuations evolve over the coming decade.',
          ],
        },
      },
    ],
    disclosure: {
      zh: '本文基于2026年11月宏观与金融结构专题研究整理，探讨长期制度与资产结构演进，仅供研究交流，不构成任何投资建议或产品推介。',
      en: 'Prepared from November 2026 structural macro research examining long-term financial architecture and asset allocation. For research discussion only; does not constitute investment advice or a product solicitation.',
    },
  },

  {
    id: 'view-margin-inflection-and-semi-cycles',
    slug: 'margin-inflection-and-semi-cycles',
    topic: { zh: '产业周期', en: 'INDUSTRY & CYCLES' },
    image: 'views-semi-supply-chain.jpg',
    imageAlt: {
      zh: '晨光中的现代精密研发建筑与金属格栅立面，象征产业链实地调研与周期定价研究',
      en: 'Contemporary precision engineering and research architecture in morning light, symbolising supply-chain field research and cyclical pricing discipline',
    },
    title: {
      zh: '毛利边际、实地调研与产业周期的定价节奏',
      en: 'Margin Inflections, Field Research and the Pricing Rhythm of Industrial Cycles',
    },
    subtitle: {
      zh: '为什么基本面确定性不等于立刻上涨，以及如何拆解ERP与半导体设备周期',
      en: 'Why fundamental certainty rarely translates into immediate price moves—from gross-margin turns to domestic semiconductor equipment',
    },
    date: { zh: '2026年10月22日', en: '22 October 2026' },
    detailDate: { zh: '2026年10月22日', en: 'October 22, 2026' },
    dateISO: '2026-10-22',
    view: {
      zh: '一级市场看远期规模，二级市场看毛利率的边际变化。结合PPI周期、国产半导体前道设备一线调研与股权风险溢价拆解，解析产业确定性与股价节奏之间的落差。',
      en: 'Primary markets price long-term scale; secondary markets price marginal shifts in gross margins. Using PPI cycles, field research in semiconductor front-end equipment and ERP decomposition, we examine why fundamental conviction and stock timing often diverge.',
    },
    takeaway: {
      zh: '理解工业化与产业升级背景下的权益定价，需要区分“产业长期空间”与“二级市场定价锚”。毛利率的边际拐点往往决定了估值切换的速度；而即便通过产业链实地调研确认了国产半导体前道设备的订单与验证节奏，在宏观股权风险溢价（ERP）持续扩张的阶段，股价依然可能滞后于基本面兑现。',
      en: 'Pricing industrial cycles requires separating long-term addressable markets from what secondary markets actually reward. Marginal turns in gross margin frequently dictate valuation re-ratings; yet even when field research confirms resilient order momentum in domestic semiconductor equipment, expanding equity risk premia can delay price recognition well beyond fundamental inflection.',
    },
    introduction: {
      zh: [
        '深入研究产业基本面的投资者，常常会遇到一个令人困惑的现象：某些行业的长期空间清晰可见，龙头企业的订单和交付也在稳步推进，但二级市场的股价却长时间按兵不动，甚至在阶段性承压时随大盘一同回落；而另一些行业刚刚出现价格或成本的微弱改善，估值却在短时间内剧烈重估。',
        '要解释这种落差，必须同时看清两套并行的力量：在行业层面，二级市场对盈利弹性的敏感度远高于对远期规模的敏感度；在宏观层面，股权风险溢价（ERP）的扩张幅度，往往在阶段内压倒了无风险利率下行带来的估值支撑。',
      ],
      en: [
        'Fundamental researchers regularly encounter a familiar puzzle: an industry\'s multi-year trajectory appears clear and leading companies are steadily booking orders, yet their shares languish or decline alongside the broader tape. Meanwhile, another sector sees a modest turn in product pricing and re-rates sharply within weeks.',
        'Explaining that disconnect requires tracking two forces at once. At the sector level, secondary markets respond far more forcefully to marginal profitability changes than to distant market size. At the macro level, an expanding equity risk premium (ERP) can temporarily overwhelm the valuation support of falling bond yields.',
      ],
    },
    sections: [
      {
        title: {
          zh: '一级市场看规模，二级市场看毛利率的边际变化',
          en: 'Primary markets price scale; secondary markets price marginal gross margins',
        },
        paragraphs: {
          zh: [
            '在产业研究与证券定价之间，存在一条经常被忽略的分界线：一级市场投资更看重企业未来能做多大的市场空间与收入体量，而二级市场交易的核心锚点，往往是企业毛利率的边际变化方向。',
            '回顾中国工业化进程中的数轮典型周期——无论是光伏、新能源车产业链，还是存储芯片与周期制造品——一旦进入明显的库存周期，资本市场都会将盈利边际的变化成倍放大。这也是我们在宏观跟踪中高度重视工业生产者出厂价格（PPI）的原因：它几乎是连接中上游价格、企业毛利预期与库存切换的基础变量。',
            '**在产品提价或成本回落、毛利率趋势向上的阶段，市场愿意为景气弹性赋予极高的估值溢价；但只要高频价格或周度数据透露出毛利边际走弱的信号，资金的定价逻辑就会迅速反转。** 类似规律同样适用于新兴的AI应用赛道——当市场处于扩张叙事时，高速增长是唯一焦点；一旦市场转向审视投入产出比与竞争加剧，同一组基本面数据也会被重新解读。看清这一规律，才能避免在毛利率趋势恶化的左侧过早“接飞刀”。',
          ],
          en: [
            'A crucial dividing line separates private industry analysis from public equity pricing: primary markets focus heavily on addressable market size and eventual revenue scale, whereas secondary markets anchor relentlessly on the marginal direction of gross margins.',
            'Across China\'s major industrial cycles—photovoltaics, electric-vehicle supply chains, memory chips and cyclical manufacturing—inventory swings routinely amplify profit sensitivity in share prices. That is why the Producer Price Index (PPI) remains a foundational macro barometer linking upstream pricing, corporate margin expectations and restocking cycles.',
            '**When prices firm or input costs ease and margins inflect upward, public markets readily pay premium multiples for earnings momentum. The moment high-frequency pricing hints that margin expansion is stalling, valuation regimes can reverse abruptly.** The same dynamic applies to emerging AI applications: narratives celebrate top-line adoption during expansions, then pivot quickly to unit economics and competition when sentiment cools. Recognizing this rhythm helps avoid stepping too early into sectors whose margin trends are still deteriorating.',
          ],
        },
      },
      {
        title: {
          zh: '走出办公室：国产半导体前道设备的差异化周期',
          en: 'Beyond sell-side consensus: the distinct cycle of domestic semiconductor equipment',
        },
        paragraphs: {
          zh: [
            '真正具备决策价值的基本面认知，很难仅仅来自坐在办公室里阅读二手研报。深入制造现场、观察设备组装与验证进度、跟踪上下游零部件供应链变化，往往能看到公开财务数据尚未体现的细节。',
            '以国产半导体前道量测与前道缺陷检测设备为例，通过一线产业链跟踪可以发现，四季度行业基本面呈现加速趋势。部分核心设备厂商已将年度订单预期上修约8%至15%；此前三季度部分企业环比增速不及预期，更多源于特定关键零部件的阶段性交付制约，订单与收入确认相应向四季度及次年一季度递延，而非终端需求走弱。随着新一轮国产设备验证导入节点临近及多地晶圆制造项目陆续推进招标，这一轮设备导入与放量周期具备延续至2027年的产业基础。',
            '**尤为关键的是，市场常习惯将国产半导体设备与海外存储芯片价格周期简单画等号，但两者的底层需求驱动并不相同。** 海外设备巨头的资本开支周期高度受全球存储价格与海外晶圆厂扩产计划影响；而国内前道设备的需求核心，更多来自供应链自主化、产线验证替代与本土晶圆厂建设的刚性进程。这意味着，即便海外存储周期出现波动，国产设备产业链的订单韧性仍可能走出相对独立的节奏。',
          ],
          en: [
            'Decision-useful industry insight rarely comes solely from reading consensus reports at a desk. Visiting manufacturing facilities, tracking tool qualification milestones and checking component bottlenecks directly often reveals operational shifts well before they appear in quarterly financials.',
            'Domestic front-end semiconductor metrology and defect-inspection equipment offers a clear case in point. Field tracking indicates accelerating fundamentals into the fourth quarter, with select toolmakers lifting full-year order expectations by roughly 8% to 15%. Softer sequential prints in the third quarter largely reflected temporary component supply constraints that shifted revenue recognition into Q4 and early next year rather than softening end demand. With new qualification milestones approaching and domestic fab tenders progressing across multiple hubs, the equipment localization and ramp cycle carries multi-year visibility extending toward 2027.',
            '**Importantly, markets often lump domestic toolmakers together with overseas memory-price cycles, overlooking a structural difference in demand drivers.** Global equipment spending tracks memory pricing and international fab capex closely; domestic front-end demand is anchored primarily by supply-chain localization, tool qualification and domestic fab expansion. As a result, domestic order resilience does not move in lockstep with offshore memory pricing.',
          ],
        },
      },
      {
        title: {
          zh: '为什么产业确定性不等于立刻上涨：ERP与无风险利率的角力',
          en: 'Why fundamental certainty does not guarantee immediate gains: ERP versus bond yields',
        },
        paragraphs: {
          zh: [
            '即便通过产业链跟踪确认了高确定性的业绩释放路径，投资实践中仍需尊重一条冷酷的经验：**产业基本面的确定性，并不等同于股价立刻兑现上涨。** 回顾过去两年的多次产业跟踪，许多企业在收入迈上新台阶前，股价依然经历了漫长的盘整与回撤，直到宏观风险出清、右侧趋势确立后，资金才开始集中定价。',
            '观察过去五个月的宏观定价数据，可以清晰看到背后的估值压制来自何处。以沪深300隐含股权风险溢价（ERP）为例：6月时ERP一度处于5.1%至5.2%的偏低区间；7月至8月逐步回升至5.5%至5.7%；9月以来加速上行，至10月下旬一度升至约6.05%的高位。',
            '值得注意的是，在这五个月里，国内无风险利率实际上处于持续下行通道，30年期国债价格不断走强。然而，**无风险利率下降带来的估值支撑，仅能抵消一小部分风险溢价扩张带来的贴现率抬升。** 与此同时，三季度汇率长端及一年期远期掉期点持续处于较深负值区间，加上经济增长阶段性依赖政府债与财政端发力、居民端消费与投资体感仍待修复，使得市场整体在春季复工数据验证之前，对风险资产保持了更高的贴现要求。',
          ],
          en: [
            'Even when supply-chain checks confirm a solid earnings trajectory, market practice teaches a sobering rule: **fundamental certainty does not translate into immediate share-price appreciation.** Repeated episodes show companies progressing steadily toward major revenue milestones while their shares consolidate or pull back, only re-rating once macro uncertainty clears and trend confirmation draws capital back in.',
            'Macro pricing data over the past five months shows where that valuation headwind came from. The implied equity risk premium (ERP) on the CSI 300 hovered near 5.1% to 5.2% in June, rose to 5.5%–5.7% across July and August, accelerated in September and reached roughly 6.05% by late October.',
            'Crucially, domestic risk-free yields moved lower throughout that same stretch, with 30-year government bond prices climbing steadily. Yet **the valuation lift from falling bond yields offset only a fraction of the drag from rising risk premia.** Alongside deeply negative third-quarter FX forward swap points and growth leaning heavily on fiscal issuance while household demand lagged, investors demanded a wider discount rate pending firmer post-holiday activity data early next year.',
          ],
        },
      },
      {
        title: {
          zh: '把产业研究纳入组合纪律：分阶段参与，尊重市场节奏',
          en: 'Integrating industry conviction with portfolio discipline',
        },
        paragraphs: {
          zh: [
            '综合毛利周期与宏观风险溢价两层视角，面对高景气的细分产业，我们更倾向于阶段性、分步骤参与，而不是因为看好长期产业趋势就忽视系统性波动与交易结构。市场绝大多数时候都不是直线运行的，往往要经历上涨、消化、回撤与再确认的反复过程。',
            '这也要求投研工作做到两个“不混淆”：第一，不因股价短期回撤而轻易否定经过实地验证的长期产业趋势，而是重新核查订单、毛利率与验证进度是否真的发生恶化；第二，不因产业逻辑足够动人而放弃仓位控制与流动性纪律，更不在高风险阶段盲目放大杠杆。',
            '历史上不乏对长期基本面判断精准、却因忽视阶段性风险与仓位尺度而承受惨重回撤的教训。敬畏周期节奏，让深入的产业链研究与克制的风险管理相互配合，才能在波动中真正守住长期复利。',
          ],
          en: [
            'Combining margin-cycle tracking with macro risk-premium discipline favors staged participation in strong sectors rather than assuming a constructive industry trend guarantees linear returns. Markets rarely move in straight lines; they advance, consolidate, shake out crowded positioning and reconfirm.',
            'That calls for two clear boundaries. First, short-term share-price pullbacks should not cause researchers to discard field-verified industry theses—instead, they should prompt fresh checks on orders, margins and qualification milestones. Second, compelling industry stories never justify abandoning position limits, liquidity discipline or leverage restraint.',
            'Market history is full of sound long-term theses undone by mistimed sizing during macro drawdowns. Pairing ground-level supply-chain research with disciplined risk management is what allows long-term industrial insight to compound through cycles.',
          ],
        },
      },
    ],
    disclosure: {
      zh: '本文整理自2026年10月产业与宏观定价研究笔记，所涉行业观察与市场指标反映当时研究判断，不构成对任何特定行业或个股的投资建议。',
      en: 'Adapted from October 2026 industrial and macro pricing research notes reflecting assessments at the time of writing. Does not constitute investment advice regarding any specific sector or security.',
    },
  },

  {
    id: 'view-dollar-confidence-and-path-analysis',
    slug: 'dollar-confidence-and-path-analysis',
    topic: { zh: '货币政策', en: 'MONETARY POLICY' },
    image: 'views-fiscal-dollar-framework.jpg',
    imageAlt: {
      zh: '午后斜阳下的古典石材柱廊建筑立面，象征财政约束、美元信用与全球货币框架研究',
      en: 'Neoclassical limestone colonnade in low afternoon light, symbolising research into fiscal constraints, dollar credibility and global monetary frameworks',
    },
    title: {
      zh: '财政主导、美元的两种贬值与宏观证伪框架',
      en: 'Fiscal Dominance, Two Types of Dollar Depreciation and Falsifiable Macro Research',
    },
    subtitle: {
      zh: '为什么宏大预测容易失灵，而路径分析与证伪清单才是跨资产研究的核心',
      en: 'Why point forecasts fail—and how event-driven path analysis and explicit falsification anchor cross-asset research',
    },
    date: { zh: '2026年5月18日', en: '18 May 2026' },
    detailDate: { zh: '2026年5月18日', en: 'May 18, 2026' },
    dateISO: '2026-05-18',
    view: {
      zh: '财政赤字与利息支出正在收窄货币政策的自由度，而区分“利差型贬值”与“信用型贬值”是评估美元与人民币资产的关键。更重要的是，宏观研究必须事先写明证伪条件。',
      en: 'Fiscal deficits and interest burdens are narrowing monetary freedom, while distinguishing rate-driven from confidence-driven dollar weakness is vital for global allocation. Above all, macro research must define its falsification triggers in advance.',
    },
    takeaway: {
      zh: '宏观研究的价值不在于“预测准确”，而在于框架可证伪、假设可追踪、调整可溯源。面对美国财政主导约束、美元双重性质的贬值路径以及人民币国际化的渐进现实，我们采用事件驱动的路径分析而非时间点预测，并通过情景加权与尾部对冲将宏观判断转化为可控的组合敞口。',
      en: 'The value of macro research lies not in claiming forecast accuracy, but in building frameworks that can be falsified, assumptions that can be tracked and adjustments that can be traced. Across US fiscal dominance, the dual nature of dollar depreciation and gradual RMB internationalization, we rely on event-driven path analysis, scenario-weighted sizing and explicit tail hedges.',
    },
    introduction: {
      zh: [
        '在高度复杂的全球货币体系中，最容易吸引眼球的往往是斩钉截铁的单边预言：某个月份必然降息、某个货币必然崩盘、某种资产必然迎来历史性重估。但在真实投资管理中，这类点状时间预测往往脆弱不堪——一旦政策节奏或外部冲击稍有偏离，整个持仓逻辑便瞬间失效。',
        '我们在研究美元信用、美国财政约束与人民币资产长期重估的过程中，逐步沉淀出一套更克制的宏观研究范式：先厘清不可回避的宏观硬约束，再区分驱动价格变化的不同性质，最后在建仓之前就明确写出足以推翻核心假设的证伪清单。',
      ],
      en: [
        'In global currency and rates markets, bold point forecasts attract the most attention—predicting the exact month of a policy pivot, the collapse of a reserve currency or an imminent historic repricing. In actual portfolio management, however, time-stamped predictions are notoriously fragile; a modest shift in policy sequencing can invalidate an entire position.',
        'Through our work on dollar credibility, US fiscal constraints and long-term RMB asset repricing, we have refined a more disciplined research approach: identify structural constraints first, distinguish the nature of the forces moving prices, and write down explicit falsification conditions before deploying capital.',
      ],
    },
    sections: [
      {
        title: {
          zh: '财政主导：当债务利息成为货币政策的硬约束',
          en: 'Fiscal dominance: when debt service narrows monetary freedom',
        },
        paragraphs: {
          zh: [
            '理解当下美国货币政策的真实边界，绕不开萨金特与华莱士在1981年提出的“财政主导”（Fiscal Dominance）框架。当主权债务规模与赤字融资需求达到特定临界点时，中央银行在名义上虽保持独立，其实际操作空间却不可避免地受到财政可持续性与国债市场承接能力的制约。',
            '从2026年的基准数据看，美国联邦债务规模已接近39万亿美元，财年预算赤字约1.9万亿美元（占GDP比重约5.8%），年度净利息支出突破1万亿美元，美联储资产负债表仍处于约6.7万亿美元的高位。在这一体量下，国债收益率每整体上行100个基点，经由滚动再融资传导，每年就可能额外增加约800亿至1000亿美元的联邦利息负担。',
            '**这意味着，利率与缩表路径不再只是对抗通胀的单一工具，而是同时牵动财政利息反馈、国债拍卖承接、区域银行持有至到期（HTM）资产账面压力以及货币市场稳定性的多目标约束问题。** 忽视这一财政反馈机制，就容易高估货币政策在单边紧缩方向上的耐受度。',
          ],
          en: [
            'Assessing the practical limits of US monetary policy begins with the framework of fiscal dominance outlined by Sargent and Wallace in 1981. Once sovereign debt stocks and ongoing deficits reach sufficient scale, a central bank may remain formally independent while its room for maneuver becomes tightly constrained by fiscal sustainability and Treasury market absorption.',
            'The 2026 baseline illustrates the scale of that constraint: US federal debt stands near $39 trillion, the fiscal deficit runs around $1.9 trillion (roughly 5.8% of GDP), annual net interest outlays exceed $1 trillion, and the Federal Reserve\'s balance sheet remains near $6.7 trillion. At this debt stock, every sustained 100-basis-point increase in borrowing costs eventually feeds roughly $80 billion to $100 billion of additional annual interest expense into the federal budget.',
            '**As a result, interest rates and balance-sheet runoff are no longer simple anti-inflation levers; they sit at the intersection of fiscal interest feedback, Treasury auction absorption, regional bank held-to-maturity bond stress and repo-market stability.** Ignoring that feedback loop leads investors to overestimate how far unilateral tightening can proceed.',
          ],
        },
      },
      {
        title: {
          zh: '区分美元的两种贬值：利差驱动与信用驱动',
          en: 'Two fundamentally different kinds of dollar depreciation',
        },
        paragraphs: {
          zh: [
            '讨论美元走弱对全球资产的影响时，市场经常将其混为一谈。实际上，美元贬值存在两种截然不同的性质，其对美国经济、全球资本流动与非美资产的含义完全不同。',
            '第一种是**汇率与利差驱动型贬值**（Currency-Driven Depreciation）：当其他主要经济体增长改善、利差收敛或大宗商品周期走强带动非美货币升值时，美元相对走弱。这类贬值在一定程度上可以改善美国出口竞争力，虽然会伴随一定的输入性通胀权衡，但不会动摇美元的全球融资与储备基石，对全球资产配置的再平衡影响也相对温和。',
            '第二种则是**信用与信心驱动型贬值**（Confidence-Driven Depreciation）：如果美元走弱源于国际资本对美国财政纪律、政策可预测性或制度公信力的担忧，情形就会截然不同。由于美国长期存在庞大的经常账户逆差，必须持续依赖海外资本流入进行融资；一旦海外资本要求更高的风险补偿，美国的融资成本将显著抬升，同时触发全球主权与机构资本在边际上寻找替代性的价值储藏资产。',
            '**正是在这第二种情形中，全球资产配置才可能出现真正的结构性再平衡窗口。** 辨析当前市场定价究竟属于周期性的利差波动，还是结构性的信用溢价抬升，是跨币种资产配置的核心功课。',
          ],
          en: [
            'Commentators frequently treat dollar weakness as a single phenomenon. In reality, two distinct mechanisms can weaken the dollar, carrying very different consequences for US financing costs and global asset allocation.',
            'The first is **currency-driven depreciation**, where stronger growth, narrowing rate differentials or favorable commodity terms lift peer currencies against the dollar. That form of adjustment can improve US export competitiveness—at the cost of some domestic inflation trade-off—without challenging the dollar\'s funding status, resulting in only modest shifts in global portfolios.',
            'The second is **confidence-driven depreciation**, triggered when global investors question US fiscal discipline, policy predictability or institutional integrity. Because the United States runs a persistent current-account deficit that must be financed by foreign capital inflows, any erosion in confidence raises the return foreign investors demand to hold US assets, increasing US funding costs and encouraging marginal diversification into alternative stores of value.',
            '**It is only under this second mechanism that a durable structural window opens for non-dollar assets.** Distinguishing cyclical rate-differential moves from a rising credibility premium is central to cross-currency macro allocation.',
          ],
        },
      },
      {
        title: {
          zh: '直面现实基线：人民币国际化的制度前提与边际进展',
          en: 'Respecting the baseline: institutional prerequisites for RMB internationalization',
        },
        paragraphs: {
          zh: [
            '保持客观的研究态度，意味着既要看到结构性趋势，也要诚实面对现实约束。从公开统计基线看，人民币在全球SWIFT支付结算中的份额仍处于2%至3.5%区间，与美元47%至59%的主导地位之间存在巨大差距。在可预见的未来，美元仍将保持全球主要储备与贸易计价货币的地位。',
            '限制人民币在全球储备中快速扩张的核心约束同样清晰：资本账户尚未完全自由兑换、海外机构对信息透明度与政策干预边界仍存审慎考量。历史上，即便围绕主权投资者的国际治理共识（如圣地亚哥原则）尚且难以形成强约束，一种货币要赢得跨周期的全球制度信任，更不可能一蹴而就。',
            '但资产价格是由边际变化决定的。**尽管基数尚小，中国完备的制造业供应链与持续推进的金融基础设施开放，正在为外资配置提供新的制度条件。** 例如，2026年4月监管层面发布相关公告，正式向合格境外机构投资者（QFII/RQFII）开放境内国债期货交易。对于大型海外固定收益与主权机构而言，具备在岸利率对冲工具，是从“机会型短线交易”转向“基准配置型长期持有”的关键一步。',
          ],
          en: [
            'Objective macro research recognizes structural opportunities while staying grounded in starting baselines. By SWIFT global payment metrics, the renminbi accounts for roughly 2% to 3.5% of international transactions compared with 47% to 59% for the US dollar. The dollar is likely to remain the dominant global reserve and invoicing currency for the foreseeable future.',
            'The constraints on rapid RMB reserve expansion are equally clear: incomplete capital-account convertibility, alongside international investors\' continuing focus on corporate transparency and the boundaries of policy intervention. Building cross-cycle institutional trust takes sustained delivery rather than declarations.',
            'Yet market prices are set at the margin. **Starting from a modest base, China\'s deep industrial supply chain and incremental financial-market opening are gradually widening the institutional toolkit.** A concrete milestone arrived in April 2026 when regulators opened onshore Chinese government bond futures to QFII and RQFII participants. For global fixed-income and sovereign allocators, reliable onshore duration-hedging tools are a prerequisite for shifting from tactical trading toward strategic allocation.',
          ],
        },
      },
      {
        title: {
          zh: '路径分析、证伪清单与组合构建的边界约束',
          en: 'Path analysis, falsification lists and portfolio constraints',
        },
        paragraphs: {
          zh: [
            '基于以上复杂性，恒峰资本在宏观研究中坚持以**事件驱动的路径分析**取代单点时间预测。我们不赌某个政策在具体哪一天发生，而是预先梳理出数条相互竞争的演进路径，并为每一条路径绑定可观察的先行指标与触发条件。',
            '更重要的是，每一项核心宏观判断在形成之初，都必须附带一份清晰的**证伪清单**：例如，如果美国能够在长端利率平稳、财政赤字实质性收窄且货币市场毫无波澜的前提下持续推进紧缩，或者如果非美经济体基本面与开放进程逆转，那么原有关于财政主导与非美资产配置窗口的假设就必须被主动下调权重乃至推翻。',
            '落实到组合层面，这种框架对应三条硬性纪律：第一，采用**情景加权仓位**而非孤注一掷的单边满仓押注；第二，将尾部风险对冲视为必要的“认知保险费”，以防范低概率但高冲击的宏观转折；第三，仓位再平衡由预先设定的客观指标驱动，而非由盘面涨跌的情绪驱动。**真正经得起周期检验的，从来不是押中某一次拐点的运气，而是判断出错时依然能够从容修正的系统。**',
          ],
          en: [
            'Given these moving parts, Hengfeng Capital anchors macro research in **event-driven path analysis** rather than point-in-time forecasting. Instead of betting on an exact calendar date for a policy turn, we map competing macro paths and assign observable leading indicators and trigger conditions to each.',
            'Equally important, every core macro thesis is paired at inception with an explicit **falsification list**. If fiscal deficits narrowed materially and balance-sheet tightening proceeded smoothly alongside calm long-end yields and untroubled repo markets—or if domestic growth and market-opening momentum reversed—the fiscal-dominance and cross-border allocation thesis would have to be scaled back or retired.',
            'Translated into portfolio construction, this framework enforces three hard rules: **scenario-weighted sizing** rather than all-in single bets; treating tail-risk hedges as an explicit cognitive insurance premium against low-probability regime shifts; and rebalancing on pre-defined objective indicators rather than price-driven emotion. **What endures across cycles is not the luck of calling one turning point, but a discipline built to adapt when evidence changes.**',
          ],
        },
      },
    ],
    disclosure: {
      zh: '本文整合自2026年春季宏观框架研究笔记，涉及美国财政、货币市场及跨市场开放等公开统计数据与制度进展。仅供机构与专业人士研究交流，不构成任何投资建议。',
      en: 'Synthesised from spring 2026 macro framework research notes incorporating public US fiscal, money-market and regulatory data. Intended for institutional and professional research discussion only; does not constitute investment advice.',
    },
  },
];
