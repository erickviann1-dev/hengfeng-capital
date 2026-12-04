import { researchArticles } from './researchContent.js';
import { rmbEquityRepricing } from './rmb-equity-repricing.js';
import { founderPerspectives } from './founderPerspectives.js';
const topics = [
  { zh: '货币政策', en: 'MONETARY POLICY' },
  { zh: '汇率与定价', en: 'CURRENCIES & PRICING' },
  { zh: '汇率与定价', en: 'CURRENCIES & PRICING' },
  { zh: '利率与债券', en: 'RATES & FIXED INCOME' },
];
const slugs = ['policy-and-liquidity', 'carry-and-currency', 'rmb-outlook', 'duration-risk'];
const images = ['views-policy-liquidity.jpg', 'views-carry-currency.webp', 'views-rmb-outlook.webp', 'views-duration-risk.webp'];
const reviewHeadings = [
  { zh: '准备金管理与回购融资', en: 'Reserve Management and Repo Funding' },
  { zh: '汇率变动与套息回报', en: 'Currency Moves and Carry Returns' },
  { zh: '人民币走势与政策节奏', en: 'Renminbi Direction and the Pace of Adjustment' },
  { zh: '长端收益率与久期风险', en: 'Long-End Yields and Duration Risk' },
];
const reviewDisclosure = {
  zh: '选自2026年4月研究，回顾更新至2026年10月。所列观察为公开市场数据，观点可能随市场条件变化，不构成投资建议。',
  en: 'Selected from research written in April 2026, with review through October 2026. The observations are drawn from public market data. Views may change and do not constitute investment advice.',
};
const reviewViews = researchArticles.liquidity.judgmentRecord.items.map((item, i) => ({
  ...item, id: `view-${slugs[i]}`, slug: slugs[i], topic: topics[i], image: images[i],
  takeawayLabel: { zh: '当时的核心判断', en: 'Original Takeaway' },
  sections: [{
    title: reviewHeadings[i],
    paragraphs: {
      zh: [item.outcome.zh.replace(/^后续观察：/, '')],
      en: [item.outcome.en.replace(/^Subsequent observations: (.)/, (_, first) => first.toUpperCase())],
    },
  }],
  sources: item.sources.map(({ href, zh, en }) => ({ href, title: { zh, en } })),
  relatedResearch: 'liquidity',
  disclosure: reviewDisclosure,
}));

const aShareDawn = {
  id: 'view-a-share-dawn',
  slug: 'a-share-dawn',
  topic: { zh: 'A股市场', en: 'CHINA EQUITIES' },
  image: 'views-a-share-dawn.png',
  imageAlt: { zh: '晨光初现的上海城市天际线，象征市场由压力释放走向修复', en: 'First light over the Shanghai skyline, symbolising a market moving from pressure toward recovery' },
  title: { zh: '黎明前的黑暗', en: 'Darkness Before Dawn' },
  subtitle: { zh: '短期等待企稳，中期看好估值修复', en: 'Waiting for near-term stabilisation; constructive on a medium-term valuation recovery' },
  date: { zh: '2026年10月', en: 'October 2026' },
  detailDate: { zh: '2026年10月22日', en: 'October 22, 2026' },
  dateISO: '2026-10-22',
  view: {
    zh: '当前A股正处于由情绪与流动性出清向估值修复过渡的关键阶段。短期压力尚未完全消退，但风险溢价的重新定价，正在逐步提升市场的中期配置价值。',
    en: 'A-shares are at a transition point between sentiment and liquidity clearing and a potential valuation recovery. Near-term pressure has not fully passed, but repricing in the equity risk premium is gradually improving medium-term allocation value.',
  },
  sections: [
    {
      title: { zh: '短期调整更多源于流动性与情绪', en: 'Near-term weakness is driven more by liquidity and sentiment' },
      paragraphs: {
        zh: ['近期市场调整主要受到流动性收缩与风险偏好下降的共同影响，部分资金的被动减仓进一步放大了价格波动。与此同时，核心产业的中长期发展逻辑并未出现同等幅度的恶化。因此，当前调整更接近交易层面的风险释放，而非新一轮基本面下行周期已经形成。', '短期内仍不能排除市场继续下探，或通过快速波动集中释放抛压。但随着估值回落、风险溢价抬升，优质权益资产的中期吸引力正在逐步改善。'],
        en: ['Recent weakness has mainly reflected tighter liquidity and declining risk appetite, with forced deleveraging amplifying price moves. The medium-term logic of core industries has not deteriorated to the same extent. The adjustment therefore appears closer to a release of trading pressure than the start of a new fundamental downturn.', 'A further near-term decline or a sharper release of selling pressure remains possible. Yet lower valuations and a higher equity risk premium are gradually improving the medium-term appeal of quality equity assets.'],
      },
    },
    {
      title: { zh: '政策空间与流动性改善是修复的核心', en: 'Policy room and liquidity improvement are central to recovery' },
      paragraphs: {
        zh: ['未来市场更值得关注的，并非单一的降息幅度，而是人民币汇率、货币政策与市场流动性之间能否形成良性互动。债券市场已计入一定的宽松预期；若人民币保持相对稳定，甚至延续偏强运行，将有助于减轻政策宽松可能带来的资本流动压力，为后续货币政策提供更从容的操作空间。', '出口企业的结汇意愿同样重要。若外部贸易环境边际改善、企业结汇回升，人民币流动性有望获得进一步支持，并逐步传导至实体经济和金融市场。在这一组合下，市场可能从风险偏好收缩，转向由流动性改善推动的估值修复。'],
        en: ['The key variable is not the size of any single rate cut, but whether the renminbi, monetary policy and domestic market liquidity can reinforce one another. Bond markets already discount some easing. A relatively stable or firmer currency could ease capital-flow constraints and give policy makers greater room to act.', 'Exporter conversion of foreign-currency receipts also matters. If the external trade environment improves at the margin and conversion activity rises, renminbi liquidity could strengthen and feed through to the real economy and financial markets. That combination may allow the market to move from risk compression toward a liquidity-supported valuation recovery.'],
      },
    },
    {
      title: { zh: '持续反转仍需三重信号共振', en: 'A durable reversal still requires three signals to align' },
      paragraphs: {
        zh: ['中期具备修复潜力，并不等同于市场已经确认见底。低估值可以改善潜在回报，却不能单独决定反弹时点。更具持续性的上行，需要流动性改善、风险偏好回升与产业景气稳定形成共振。', '后续应重点跟踪成交活跃度与资金流向、人民币汇率、政策利率变化，以及核心行业的景气表现。这些变量能否同步改善，将决定修复是短期交易，还是更具持续性的趋势。'],
        en: ['Medium-term recovery potential does not mean the market has already confirmed a bottom. Low valuations improve prospective returns but do not determine timing on their own. A more durable advance requires better liquidity, recovering risk appetite and stable industry fundamentals to align.', 'Key indicators include turnover and fund flows, the renminbi, policy rates and the operating momentum of core industries. Whether these variables improve together will determine if a rebound is tactical or develops into a more durable trend.'],
      },
    },
    {
      title: { zh: '保持中期乐观，等待右侧确认', en: 'Maintain medium-term conviction while waiting for confirmation' },
      paragraphs: {
        zh: ['综合来看，我们对A股未来一段时间维持谨慎乐观。短期市场仍可能反复，并通过进一步释放风险完成筑底；中期则有望随着宽松预期兑现与流动性环境改善，进入新一轮估值修复。', '现阶段更重要的是保持仓位纪律与流动性储备，避免在趋势尚未企稳时过度进行左侧交易。待止跌信号、资金回流与风险偏好改善得到相互验证后，再逐步提高权益资产配置比例。'],
        en: ['We remain cautiously constructive on A-shares. The market may remain uneven in the near term and may need to release more risk before forming a base. Over the medium term, the delivery of policy easing and an improving liquidity environment could support a new phase of valuation recovery.', 'At this stage, position discipline and liquidity reserves matter more than aggressive early entry. Equity exposure can be increased gradually once price stabilisation, returning flows and an improvement in risk appetite begin to confirm one another.'],
      },
    },
  ],
  disclosure: {
    zh: '本文形成于2026年10月，反映当时的市场判断。市场环境与政策路径可能变化，本文仅供研究交流，不构成投资建议、收益承诺或任何证券交易依据。',
    en: 'Written in October 2026 and reflecting the market assessment at that time. Market conditions and policy paths may change. This material is for research discussion only and does not constitute investment advice, a return promise or a basis for any securities transaction.',
  },
};

const [
  liquidityGammaAiRisk,
  landToEquityAnchor,
  marginInflectionSemiCycles,
  dollarConfidencePathAnalysis,
] = founderPerspectives;

// View articles share the same template. Use view for the listing and default
// takeaway, with optional takeaway, introduction, sources and related research.
export const viewArticles = [
  liquidityGammaAiRisk,
  rmbEquityRepricing,
  landToEquityAnchor,
  marginInflectionSemiCycles,
  aShareDawn,
  dollarConfidencePathAnalysis,
  ...reviewViews,
];
export const viewPaths = Object.fromEntries(viewArticles.map(a => [a.id, `views/${a.slug}`]));
