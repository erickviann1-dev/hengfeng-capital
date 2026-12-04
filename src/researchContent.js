import { researchPerspectives } from './investmentPerspective.js';

const reservePurchases = {
  href: 'https://www.newyorkfed.org/markets/opolicy/operating_policy_251210a',
  zh: '纽约联储 · 准备金管理购买操作',
  en: 'New York Fed · Reserve Management Purchases',
};
const treasuryYields = {
  href: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value=2026&type=daily_treasury_yield_curve',
  zh: '美国财政部 · 2026 年每日国债平价收益率',
  en: 'U.S. Treasury · 2026 Daily Treasury Par Yield Curve Rates',
};
const aprilFixing = {
  href: 'https://price.mofcom.gov.cn/article/yjzx/hyzx/hs/202604/64585.html',
  zh: '商务部转载交易中心公告 · 4 月 24 日中间价',
  en: 'China Ministry of Commerce · CFETS Fixing for 24 April',
};
const octoberFixing = {
  href: 'https://www.chinamoney.com.cn/chinese/ccprnoticecontent/index.html?searchDate=2026-10-22',
  zh: '中国外汇交易中心 · 10 月 22 日中间价',
  en: 'CFETS · Central Parity Announcement for 22 October',
};

export const researchPaths = {
  macro: 'research/global-macro',
  quant: 'research/quantitative-equity',
  liquidity: 'research/dollar-liquidity',
};

export const researchArticles = {
  macro: researchPerspectives.macro,
  quant: researchPerspectives.quant,
  liquidity: {
    parent: 'philosophy', category: 'MACRO PERSPECTIVE / MARKET RECORD', related: 'macro',
    type: { zh: '市场判断记录', en: 'Market Judgment Record' },
    topic: { zh: '宏观研究', en: 'Macro Research' },
    summary: { zh: '美联储资产负债表、美元资金条件与人民币资产定价。', en: 'The Federal Reserve balance sheet, dollar funding conditions and RMB asset pricing.' },
    title: { zh: '美元流动性与人民币资产', en: 'Dollar Liquidity & RMB Assets' },
    subtitle: 'Dollar Liquidity & RMB Assets',
    intro: { zh: '本文回顾 2026 年 4 月关于美元流动性与人民币资产的研究观点，重点跟踪美联储准备金管理、美债收益率曲线及人民币汇率中间价的变化，并结合后续公开数据评估相关判断。', en: 'This review revisits our April 2026 research on dollar liquidity and RMB assets. It tracks developments in Federal Reserve reserve management, the U.S. Treasury yield curve and the renminbi central parity rate, assessing our views against subsequently published data.' },
    focus: [
      { zh: '准备金管理是已知约束', en: 'Reserve Management Was an Existing Constraint', sources: [reservePurchases], text: { zh: '4 月的研究判断，快速缩表会受到银行准备金和回购市场流动性的约束。纽约联储在 2025 年 12 月已宣布通过短期国债购买维持充足准备金。这项政策在判断形成前已经公开，应作为分析起点。未来若能在准备金充足、回购融资平稳的条件下持续加速缩表，就需要重新评估这一约束的强度。', en: 'The April research identified bank reserves and repo liquidity as constraints on rapid balance-sheet runoff. In December 2025, the New York Fed had already announced purchases of short-dated Treasuries to maintain ample reserves. That policy was part of the starting information set. Sustained faster runoff alongside ample reserves and stable repo funding would warrant reassessing the strength of this constraint.' } },
      { zh: '长端收益率上升，曲线并未同步变陡', en: 'Long Yields Rose as the Curve Flattened', sources: [treasuryYields], text: { zh: '美国财政部的平价收益率显示，30 年期美债从 4 月 24 日的 4.91% 升至 10 月 1 日的 5.61%，10 月 30 日回落至 5.31%。同期 2 年期收益率从 3.78% 升至 4.78%，月底为 4.56%。4 月 24 日至 10 月 1 日，30 年与 2 年期利差由 113 个基点收窄至 83 个基点。长端收益率上行与久期风险判断一致，曲线变平和月底回落则显示，区间内的变化涉及多个期限，也无法仅凭这一组报价归因于缩表。', en: 'U.S. Treasury par yields show the 30-year rate rising from 4.91% on 24 April to 5.61% on 1 October, then easing to 5.31% on 30 October. The two-year rate moved from 3.78% to 4.78% and ended October at 4.56%. The 30-year minus two-year spread narrowed from 113 to 83 basis points between 24 April and 1 October. The rise in long yields was consistent with the duration-risk thesis. The flatter curve and late-October retracement show that the adjustment spanned maturities, and these quotes alone cannot identify runoff as the cause.' } },
      { zh: '人民币走强，套息结果仍需单独核算', en: 'The Renminbi Strengthened, but Carry Requires a Separate Calculation', sources: [aprilFixing, octoberFixing], text: { zh: '以相同的美元兑人民币中间价口径比较，4 月 24 日为 6.8674，10 月 22 日为 6.7195，美元对人民币下跌约 2.15%。这说明汇率足以影响未完全对冲的头寸。要判断套息能否覆盖汇兑变化，仍需同一持有期内的离岸融资成本、远期点差、实际对冲比例和债券价格变化。中间价用于衡量汇率方向，离岸交易盈亏需要用实际可成交价格核算。', en: 'On the same USD/CNY central parity basis, the fixing moved from 6.8674 on 24 April to 6.7195 on 22 October, a roughly 2.15% decline in the dollar against the renminbi. A move of this size can matter for an incompletely hedged position. Evaluating whether carry offset the currency move requires offshore funding costs, forward points, the hedge ratio and bond-price changes over the same holding period. The fixing measures currency direction, while offshore trade results require executable prices.' } },
    ],
    perspective: { zh: '这段历史提供了长端利率上行和人民币走强的方向性证据，快速缩表情景及套息策略盈亏仍缺少足够证据。后续可分别跟踪银行准备金与回购利率、收益率曲线，以及与持有期限匹配的离岸对冲成本。以上为公开市场观察，仅供研究交流。', en: 'The period provides directional evidence of higher long yields and a stronger renminbi. It leaves the rapid-runoff scenario and the profitability of any carry strategy unresolved. Follow-up research can track reserve balances and repo rates, the Treasury curve, and offshore hedging costs matched to the holding period. This review uses public market observations for research discussion.' },
    judgmentRecord: {
      title: { zh: '市场判断记录', en: 'A Record of Market Judgment' },
      intro: { zh: '以下判断形成于 2026 年 4 月 24 日，结合截至 10 月的公开数据复盘，并区分已观察到的变化和仍待验证的假设。', en: 'These views were formed on 24 April 2026 and reviewed against public data through October. The review distinguishes observed developments from hypotheses that remain untested.' },
      note: { zh: '市场观察更新至2026年10月。记录反映方向判断与研究复盘，不代表对价格、时点或未来收益的保证。', en: 'Market observations updated through October 2026. This record reflects directional judgment and research review; it is not a guarantee of price, timing or future returns.' },
      items: [
        {
          date: { zh: '2026年4月', en: 'APRIL 2026' },
          title: { zh: '缩表不会脱离流动性约束', en: 'Balance-sheet reduction would remain liquidity-constrained' },
          sources: [reservePurchases],
          view: { zh: '当时判断：激进缩表将受到美债承接、长端收益率、银行体系韧性与回购市场流动性的共同约束，政策更可能走向审慎、分阶段的调整。', en: 'View at the time: aggressive quantitative tightening would be constrained by Treasury absorption, long-term yields, banking-system resilience and repo-market liquidity, favouring a cautious and staged path.' },
          outcome: { zh: '后续观察：纽约联储在 2025 年 12 月已公布通过购买短期国债维持充足准备金的操作安排。该安排在 4 月判断之前已经公开，属于研究起点。快速缩表能否在准备金充足、回购融资平稳的条件下持续，仍有待观察。', en: 'Subsequent observations: in December 2025, the New York Fed announced purchases of short-dated Treasuries to maintain ample reserves. The arrangement predated the April view and belongs to its starting information set. Whether rapid runoff could persist alongside ample reserves and stable repo funding remains open.' },
        },
        {
          date: { zh: '2026年4月', en: 'APRIL 2026' },
          title: { zh: '表面利差不等于无风险套利', en: 'A headline spread was not a risk-free arbitrage' },
          sources: [aprilFixing, octoberFixing],
          view: { zh: '当时判断：离岸人民币融资与中短期美债之间的名义利差，需要结合实际持有期、对冲成本和汇率变动评估。人民币走强可能压低未充分对冲头寸的回报。', en: 'View at the time: the headline spread between offshore RMB funding and short- to intermediate-term Treasuries needs to be evaluated alongside the holding period, hedging costs and currency moves. A stronger renminbi could reduce the return of an incompletely hedged position.' },
          outcome: { zh: '后续观察：美元兑人民币中间价由 4 月 24 日的 6.8674 降至 10 月 22 日的 6.7195，降幅约 2.15%。这说明汇率变动值得计入评估。实际套息盈亏仍取决于同期离岸融资、远期对冲和债券价格。', en: 'Subsequent observations: the USD/CNY fixing fell about 2.15%, from 6.8674 on 24 April to 6.7195 on 22 October. This illustrates the relevance of currency movements. The result of a carry trade still depends on offshore funding, forward hedging and bond prices over the same period.' },
        },
        {
          date: { zh: '2026年4月', en: 'APRIL 2026' },
          title: { zh: '人民币升值更可能持续而受控', en: 'RMB appreciation was more likely to persist at a managed pace' },
          sources: [aprilFixing, octoberFixing],
          view: { zh: '当时判断：人民币对美元仍有持续升值压力，但路径会受到出口、就业与金融稳定目标管理，不会简单复制广场协议后日元的快速重估。', en: 'View at the time: appreciation pressure on the RMB would persist, but the path would be managed around exports, employment and financial stability rather than replicate the yen’s rapid post-Plaza revaluation.' },
          outcome: { zh: '后续观察：美元兑人民币中间价由 4 月 24 日的 6.8674 降至 10 月 22 日的 6.7195，期间人民币总体走强。两个观测点支持方向判断，对升值节奏与政策成因仍需结合完整序列和更多证据。', en: 'Subsequent observations: the USD/CNY fixing moved from 6.8674 on 24 April to 6.7195 on 22 October, consistent with a stronger renminbi over the period. These endpoints support the directional view. Assessing the pace and policy drivers requires the full time series and further evidence.' },
        },
        {
          date: { zh: '2026年4月', en: 'APRIL 2026' },
          title: { zh: '长久期美债的风险分布偏向下行', en: 'Long-duration Treasuries carried asymmetric downside risk' },
          sources: [treasuryYields],
          view: { zh: '当时判断：无论激进缩表带来供给与期限溢价压力，还是政策反转抬升通胀预期，20年以上美债都可能承受长端收益率上行带来的资本损失。', en: 'View at the time: whether aggressive tightening raised supply and term-premium pressure or a policy reversal lifted inflation expectations, Treasuries beyond 20 years were exposed to capital losses from higher long-end yields.' },
          outcome: { zh: '后续观察：美国 30 年期国债平价收益率由 4 月 24 日的 4.91% 升至 10 月 1 日的 5.61%，10 月 30 日回落至 5.31%。区间内的长端利率上行与久期风险判断一致，月底回落也说明观测日期会影响结论。', en: 'Subsequent observations: the 30-year U.S. Treasury par yield rose from 4.91% on 24 April to 5.61% on 1 October, then eased to 5.31% on 30 October. The rise was consistent with the duration-risk thesis, and the retracement illustrates how the observation date affects the assessment.' },
        },
      ],
    },
  },
};
