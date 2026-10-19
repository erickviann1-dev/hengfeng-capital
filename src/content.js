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
  { id: 'global', zh: '全球视野', en: 'Global Perspective', description: { zh: '关注全球经济周期、政策变化及资本市场动态，在更广阔的背景中理解市场。', en: 'Study global economic cycles, policy developments and capital markets to understand each market in a broader context.' } },
  { id: 'research', zh: '深度研究', en: 'Research Driven', description: { zh: '结合宏观分析、数据研究及系统性投资方法，以研究深化认知，以证据检验判断。', en: 'Bring together macro analysis, data research and systematic methods. Deepen understanding through research and test judgments against evidence.' } },
  { id: 'discipline', zh: '纪律投资', en: 'Disciplined Investing', description: { zh: '强调策略执行、风险意识和长期投资纪律，在变化中保持一致的决策标准。', en: 'Emphasize consistent execution, risk awareness and long-term investment discipline through changing market conditions.' } },
];
export const strategies = [
  { id: 'global-macro', zh: '全球宏观策略', en: 'Global Macro', description: { zh: '从经济增长、通胀、流动性与政策等维度研究全球经济周期。将不同市场的变化置于相互联系的宏观背景中，形成可持续跟踪和检验的研究判断。', en: 'Examine global economic cycles through growth, inflation, liquidity and policy. Consider changes across markets within a connected macroeconomic context, developing research judgments that can be monitored and tested over time.' }, tags: { zh: ['经济周期', '政策与流动性', '跨市场研究'], en: ['Economic cycles', 'Policy & liquidity', 'Cross-market research'] } },
  { id: 'quantitative', zh: '量化投资策略', en: 'Quantitative Strategies', description: { zh: '重视数据质量、研究假设与方法的一致性。通过系统性分析与审慎验证，研究市场行为与风险特征，关注方法在不同市场环境中的适应性与局限。', en: 'Focus on data quality and consistency between hypotheses and methods. Use systematic analysis and careful validation to study market behavior and risk characteristics, while considering the adaptability and limitations of each method.' }, tags: { zh: ['数据研究', '系统性分析', '持续验证'], en: ['Data research', 'Systematic analysis', 'Ongoing validation'] } },
  { id: 'risk-management', zh: '风险管理体系', en: 'Risk Management', description: { zh: '将风险意识纳入研究、决策与复盘的全过程。关注不确定性、相关性变化与情景假设，强调风险识别和持续审视，不将任何模型或历史经验视为对未来结果的保证。', en: 'Embed risk awareness in research, decisions and review. Consider uncertainty, changing correlations and alternative scenarios. Emphasize ongoing risk identification and assessment, recognizing that models and historical experience cannot guarantee future outcomes.' }, tags: { zh: ['风险识别', '情景分析', '动态审视'], en: ['Risk identification', 'Scenario analysis', 'Continuous review'] } },
];
export const framework = [
  { zh: '观察周期', en: 'Observe', description: { zh: '关注全球经济、政策与市场环境，提出值得研究的问题。', en: 'Monitor economic, policy and market conditions to identify questions worth examining.' } },
  { zh: '研究验证', en: 'Research', description: { zh: '结合宏观逻辑与数据证据，审视假设及其适用边界。', en: 'Combine macro reasoning and data to examine assumptions and their limits.' } },
  { zh: '审慎决策', en: 'Evaluate', description: { zh: '纳入风险与情景分析，以一致的标准评估投资判断。', en: 'Incorporate risk and scenario analysis, applying consistent decision criteria.' } },
  { zh: '持续复盘', en: 'Review', description: { zh: '跟踪环境变化，反思研究结论，持续修正与完善。', en: 'Track changing conditions, revisit conclusions and refine the research process.' } },
];
export const descriptions = {
  home: { zh: '恒峰资本：以全球视野关注经济周期与市场变化，重视系统性研究、投资纪律与风险管理。', en: 'Hengfeng Capital: a global perspective on economic cycles, with an emphasis on systematic research, investment discipline and risk awareness.' },
  about: { zh: '了解恒峰资本的机构定位、研究理念与长期视角。正式机构及团队信息待公司确认。', en: 'Explore Hengfeng Capital’s positioning, research perspective and long-term approach. Formal company and team information is subject to confirmation.' },
  strategies: { zh: '了解全球宏观、量化研究及风险管理的拟展示研究框架。具体业务及可披露范围以公司确认为准。', en: 'Explore proposed research frameworks in global macro, quantitative methods and risk management. Business scope and disclosures remain subject to company confirmation.' },
  philosophy: { zh: '以宏观研究与数据分析深化认知，以风险意识和投资纪律应对变化。', en: 'Develop understanding through macro research and data analysis, with risk awareness and investment discipline through change.' },
  contact: { zh: '恒峰资本正式对外联系渠道。官方邮箱、办公地址与机构合作联系方式将在确认后公布。', en: 'Official contact information for Hengfeng Capital. Email, office address and institutional contact details will be published following confirmation.' },
};
