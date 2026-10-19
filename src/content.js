export const pages = ['home', 'about', 'strategies', 'philosophy', 'contact'];
export const pageInfo = {
  home: { zh: '首页', en: 'Home' },
  about: { zh: '关于我们', en: 'About Us' },
  strategies: { zh: '投资策略', en: 'Investment Strategies' },
  philosophy: { zh: '投资理念', en: 'Investment Philosophy' },
  contact: { zh: '联系我们', en: 'Contact Us' },
};
export function route(locale, page = 'home') { return `/${locale}/${page === 'home' ? '' : `${page}/`}`; }
export function getRoute(path) {
  const parts = path.replace(/\/+$/, '').split('/').filter(Boolean);
  const locale = parts[0] === 'en' ? 'en' : 'zh';
  return { locale, page: pages.includes(parts[1]) ? parts[1] : 'home' };
}
export const principles = [
  { id: 'global', zh: '全球视野', en: 'Global Perspective', description: { zh: '立足全球市场，关注政策周期、资本流动与资产定价。', en: 'A global view of policy cycles, capital flows and asset pricing.' } },
  { id: 'research', zh: '深度研究', en: 'Research Driven', description: { zh: '结合宏观判断与量化证据，持续检验投资逻辑。', en: 'Macroeconomic judgment and quantitative evidence, subject to ongoing scrutiny.' } },
  { id: 'discipline', zh: '纪律投资', en: 'Disciplined Investing', description: { zh: '坚持风险约束与执行纪律，保持长期视角。', en: 'Risk constraints, consistent execution and a long-term perspective.' } },
];
export const strategies = [
  { id: 'global-macro', zh: '全球宏观策略', en: 'Global Macro', description: { zh: '围绕中美利率、汇率定价与政策分歧展开研究，关注融资成本、对冲约束与跨市场相对价值。', en: 'Research across US–China rates, currency pricing and policy divergence, with a focus on funding costs, hedging constraints and cross-market relative value.' }, tags: { zh: ['利率与汇率', '政策分歧', '相对价值'], en: ['Rates & FX', 'Policy divergence', 'Relative value'] }, researchUrl: 'https://ewalpha.cn/usdcny-tracker/' },
  { id: 'quantitative', zh: '量化投资策略', en: 'Quantitative Strategies', description: { zh: '以系统化方法研究权益市场，结合市场状态、信号验证与持有期分析，持续检验投资逻辑的稳健性。', en: 'Systematic equity research spanning market regimes, signal validation and investment horizons, with an emphasis on robustness across changing conditions.' }, tags: { zh: ['量化权益', '市场状态', '稳健性检验'], en: ['Quantitative equity', 'Market regimes', 'Robustness'] }, researchUrl: 'https://ewalpha.cn/bean-model/' },
  { id: 'risk-management', zh: '风险管理体系', en: 'Risk Management', description: { zh: '重视流动性、风险暴露与执行成本，将情景分析、持续复盘和投资纪律贯穿于决策之中。', en: 'Liquidity, risk exposure and implementation costs inform decisions, supported by scenario analysis, ongoing review and investment discipline.' }, tags: { zh: ['风险暴露', '流动性', '执行纪律'], en: ['Risk exposure', 'Liquidity', 'Execution discipline'] } },
];
export const researchPortfolio = [
  { id: 'rates-fx', category: 'MACRO / FX', zh: '中美利率与汇率研究', en: 'US–China Rates & FX', description: { zh: '利差结构、融资约束与政策分歧。', en: 'Rate differentials, funding constraints and policy divergence.' }, credit: 'Erick Wei · Independent Research', url: 'https://ewalpha.cn/usdcny-tracker/' },
  { id: 'equity', category: 'SYSTEMATIC / EQUITY', zh: '量化权益研究', en: 'Quantitative Equity Research', description: { zh: '市场状态、信号验证与投资期限。', en: 'Market regimes, signal validation and investment horizons.' }, credit: 'Erick Wei · Bean Model', url: 'https://ewalpha.cn/bean-model/' },
  { id: 'liquidity', category: 'WORKING PAPER / 2026', zh: 'Warsh 的量化紧缩困境与人民币资产的结构性机会', en: "Warsh’s Quantitative-Tightening Dilemma and the Structural Opportunity in RMB Assets", description: { zh: '美联储资产负债表、美元流动性与人民币资产。', en: 'The Federal Reserve balance sheet, dollar liquidity and RMB assets.' }, credit: 'Erick Wei · SSRN Working Paper', url: 'https://ssrn.com/abstract=6645380' },
];
// A personal research address is used only after the owner confirms it for this site.
export const researchEmail = null;
export const descriptions = {
  home: { zh: '恒峰资本：以全球视野关注经济周期与市场变化，重视系统性研究、投资纪律与风险管理。', en: 'Hengfeng Capital: a global perspective on economic cycles, with an emphasis on systematic research, investment discipline and risk awareness.' },
  about: { zh: '恒峰资本关注全球宏观与量化投资，以独立研究形成判断，以风险约束与投资纪律保持长期方向。', en: 'Hengfeng Capital focuses on global macro and quantitative investment, grounded in independent research, risk awareness and long-term discipline.' },
  strategies: { zh: '恒峰资本的研究方向：全球宏观、量化权益与风险管理。', en: 'Hengfeng Capital’s research focus: global macro, quantitative equity and risk management.' },
  philosophy: { zh: '独立研究、审慎判断、长期纪律。浏览恒峰资本的投资理念与精选研究。', en: 'Independent research, considered judgment and enduring discipline. Investment philosophy and selected research at Hengfeng Capital.' },
  contact: { zh: '恒峰资本机构合作与研究交流。', en: 'Institutional enquiries and research correspondence with Hengfeng Capital.' },
};
