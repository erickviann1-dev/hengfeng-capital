import { researchArticles, researchPaths } from './researchContent.js';
import { viewArticles, viewPaths } from './viewsContent.js';
export const pages = ['home', 'about', 'strategies', 'philosophy', 'views', 'responsibility', 'culture', 'contact'];
export const allPages = [...pages, 'open-roles', 'apply', ...Object.keys(viewPaths), 'legal', ...Object.keys(researchPaths)];
export const pageInfo = {
  home: { zh: '首页', en: 'Home' },
  about: { zh: '关于恒峰', en: 'About Hengfeng' },
  strategies: { zh: '投资策略', en: 'Investment Strategies' },
  philosophy: { zh: '投资理念', en: 'Investment Philosophy' },
  views: { zh: '研究观点', en: 'Insights' },
  ...Object.fromEntries(viewArticles.map(article => [article.id, article.title])),
  responsibility: { zh: '文化与人才', en: 'Culture & Careers' },
  culture: { zh: '文化与人才', en: 'Culture & Careers' },
  'open-roles': { zh: '开放岗位', en: 'Open Roles' },
  apply: { zh: '在线申请', en: 'Apply' },
  contact: { zh: '联系我们', en: 'Contact Us' },
  legal: { zh: '法律与合规声明', en: 'Legal & Regulatory Disclosures' },
  ...Object.fromEntries(Object.entries(researchArticles).map(([key, article]) => [key, article.title])),
};
export function route(locale, page = 'home') { if (typeof window !== 'undefined' && window.location.protocol === 'file:') return `./${locale}-${page}.html`; return `/${locale}/${page === 'home' ? '' : `${viewPaths[page] || researchPaths[page] || page}/`}`; }
export function getRoute(path) {
  const parts = path.replace(/\/+$/, '').split('/').filter(Boolean);
  const locale = parts[0] === 'en' ? 'en' : 'zh';
  const pathname = parts.slice(1).join('/');
  const paths = { ...researchPaths, ...viewPaths };
  const article = Object.keys(paths).find(key => paths[key] === pathname);
  return { locale, page: article || (allPages.includes(pathname) ? pathname : 'home') };
}
export const principles = [
  { id: 'exposure', zh: '风险为先', en: 'Risk First', description: { zh: '在评估潜在回报之前，先明确可能损失、风险来源及其在不同市场情景下的表现，避免依赖单一判断或单一市场路径。', en: 'Before assessing potential return, identify possible loss, sources of risk and how exposures may behave across market scenarios, avoiding reliance on a single view or market path.' } },
  { id: 'liquidity', zh: '审慎配置', en: 'Prudent Allocation', description: { zh: '将投资规模与持有期限、融资安排、交易深度及退出条件相匹配，使研究判断能够在真实市场约束下执行。', en: 'Align position size with holding horizon, funding arrangements, market depth and exit conditions so that a research view remains executable under real market constraints.' } },
  { id: 'review', zh: '持续跟踪', en: 'Ongoing Monitoring', description: { zh: '持续跟踪关键变量、组合风险敞口及投资假设的有效性；当事实、价格或市场结构发生变化时，及时重新审视原有判断。', en: 'Monitor key variables, portfolio risk exposures and the validity of investment assumptions, reassessing prior judgments as facts, prices or market structure change.' } },
];
export const strategies = [
  { id: 'fundamental-equity', zh: '基本面权益', en: 'Fundamental Equity', description: { zh: '结合公开资料、产业链交流与实地调研，分析企业竞争优势、行业格局与盈利质量，通过估值和现金流分析，识别市场预期与企业长期价值之间的差异。', en: 'We combine public information, industry discussions and site visits to assess competitive advantages, industry dynamics and earnings quality. Valuation and cash-flow analysis help identify differences between market expectations and long-term business value.' } },
  { id: 'equity-arbitrage', zh: '股权套利', en: 'Equity Arbitrage', description: { zh: '结合基本面分析与量化工具，研究相关证券之间的定价差异，并评估事件进展、对冲成本及流动性对相对价值机会的影响。', en: 'We combine fundamental analysis and quantitative tools to assess pricing differences between related securities, considering how events, hedging costs and liquidity affect relative-value opportunities.' } },
  { id: 'fixed-income', zh: '固定收益', en: 'Fixed Income', description: { zh: '以宏观研究为基础，分析利率、收益率曲线与债券定价，结合政策路径、融资条件和汇率变化，评估跨市场投资机会。', en: 'Grounded in macroeconomic research, we analyze rates, yield curves and bond pricing, assessing opportunities across markets in the context of policy paths, funding conditions and currency movements.' } },
  { id: 'infrastructure', zh: '基础设施', en: 'Infrastructure', description: { zh: '围绕数字基础设施、能源与公用事业，研究需求持续性、项目经济性及融资结构。结合对相关供应商的实地调研，评估建设与交付能力、资本开支和长期现金流。', en: 'Across digital infrastructure, energy and utilities, we study demand durability, project economics and financing structures. Site visits to relevant suppliers inform our assessment of construction and delivery capabilities, capital expenditure and long-term cash flows.' } },
  { id: 'quantitative', zh: '量化策略', en: 'Quantitative Strategies', description: { zh: '以数据和模型研究投资信号，通过样本外验证、交易成本分析与组合评估，检验策略在不同市场环境下的有效性和可实施性。', en: 'We use data and models to research investment signals, applying out-of-sample validation, trading-cost analysis and portfolio assessment to test effectiveness and implementability across market conditions.' } },
  { id: 'credit', zh: '信用', en: 'Credit', description: { zh: '围绕偿付能力与资本结构，分析企业现金流、债务条款和信用利差，在收益补偿、违约风险与回收价值之间作出审慎判断。', en: 'We analyze creditworthiness and capital structures through corporate cash flows, debt terms and credit spreads, weighing compensation for risk against default exposure and recovery value.' } },
];
export const researchPortfolio = Object.entries(researchArticles).map(([page, article]) => ({
  id: page, page, category: article.category, type: article.type, topic: article.topic, ...article.title,
  description: article.summary,
}));
// A personal research address is used only after the owner confirms it for this site.
export const researchEmail = null;
export const descriptions = {
  culture: { zh: '恒峰资本的文化与人才理念，面向全球宏观、量化研究与基本面投研人才开启长期对话。', en: 'Explore Hengfeng Capital’s research culture and career philosophy across Beijing, Hong Kong and New York.' },
  'open-roles': { zh: '浏览恒峰资本在北京、香港与纽约的开放岗位，涵盖全球宏观、量化研究、基本面与权益投资方向。', en: 'Explore open positions at Hengfeng Capital across Beijing, Hong Kong and New York in global macro, quantitative and fundamental research.' },
  apply: { zh: '恒峰资本独立人才申请通道，支持直接选择意向岗位与办公地点并保密提交个人简历（CV）。', en: 'Dedicated confidential application portal for Hengfeng Capital research and quantitative roles.' },
  views: { zh: '恒峰资本对政策周期、汇率与跨市场定价的独立观察。', en: 'Independent perspectives on policy cycles, currencies and cross-market pricing.' },
  ...Object.fromEntries(viewArticles.map(article => [article.id, article.view])),
  home: { zh: '恒峰资本官方网站。聚焦全球宏观、量化权益与跨资产研究，持续关注政策周期、资本流动、人民币资产与风险管理。', en: 'The official website of Hengfeng Capital, focused on global macro, quantitative equity and cross-asset research across policy cycles, capital flows and risk management.' },
  about: { zh: '恒峰资本聚焦全球宏观与量化权益研究，以政策周期、资本流动和市场结构为研究起点，将独立判断、组合约束与持续复核贯穿投资过程。', en: 'Hengfeng Capital focuses on global macro and quantitative equity research, connecting policy cycles, capital flows and market structure with independent judgment, portfolio constraints and ongoing review.' },
  strategies: { zh: '覆盖基本面权益、股权套利、固定收益、基础设施、量化策略与信用，以独立研究、组合构建和风险管理支持投资决策。', en: 'Fundamental equity, equity arbitrage, fixed income, infrastructure, quantitative strategies and credit, supported by independent research, portfolio construction and risk management.' },
  philosophy: { zh: '以长期视野研究 AI 与科技创新，通过独立研究、系统验证和投资纪律评估价值创造、资本配置与长期合作。', en: 'A long-term perspective on AI and technological innovation, supported by independent research, systematic validation and investment discipline.' },
  responsibility: { zh: '恒峰资本以使命与责任定义长期标准，将与价值创造相关的治理、环境与社会因素纳入研究、风险判断与持续复核。', en: 'Hengfeng Capital defines its long-term standards through purpose and stewardship, integrating material governance, environmental and social factors into research, risk judgment and ongoing review.' },
  contact: { zh: '恒峰资本机构合作与研究交流。', en: 'Institutional enquiries and research correspondence with Hengfeng Capital.' },
  legal: { zh: '恒峰资本法律与合规声明：涵盖非公开要约边界、合格投资者限定、风险提示、反仿冒防诈骗公告、AI 训练限制及隐私治理。', en: 'Hengfeng Capital legal and regulatory disclosures, including offering limitations, risk factors, brand impersonation notice, IP/AI restrictions and privacy governance.' },
  ...Object.fromEntries(Object.entries(researchArticles).map(([key, article]) => [key, article.intro])),
};
