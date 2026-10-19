export const researchPaths = {
  macro: 'research/global-macro',
  quant: 'research/quantitative-equity',
  liquidity: 'research/dollar-liquidity',
};

export const researchArticles = {
  macro: {
    parent: 'strategies', category: 'GLOBAL MACRO / RATES & FX', image: 'city-dusk.webp', related: 'quant',
    title: { zh: '宏观与汇率研究', en: 'Macro & FX Research' },
    subtitle: 'Macro & FX Research',
    thesis: { zh: ['在政策分歧中，', '辨识相对价值。'], en: ['Policy divergence.', 'Relative value.'] },
    intro: { zh: '研究中美货币政策、利率结构与汇率定价的联动，关注资金成本、对冲条件与政策约束对跨市场机会的影响。', en: 'Research into the interplay of US–China monetary policy, interest-rate structures and currency pricing, with a focus on the funding, hedging and policy conditions that shape cross-market opportunities.' },
    focus: [
      { zh: '利差与融资', en: 'Rates & Funding', text: { zh: '从利率曲线与融资条件观察跨币种收益结构，区分名义利差与实际持有成本。', en: 'Examine cross-currency return structures through interest-rate curves and funding conditions, distinguishing headline differentials from the cost of holding a position.' } },
      { zh: '汇率与对冲', en: 'Currencies & Hedging', text: { zh: '关注即期汇率、远期定价与对冲成本之间的联系，审视价格偏离在交易约束下的投资含义。', en: 'Assess the relationship between spot exchange rates, forward pricing and hedging costs, interpreting price dislocations in the context of implementation constraints.' } },
      { zh: '政策与流动性', en: 'Policy & Liquidity', text: { zh: '结合政策取向、在岸与离岸资金条件，研究资本流动与跨市场定价的边界。', en: 'Consider policy direction and onshore–offshore funding conditions when assessing capital flows and the boundaries of cross-market pricing.' } },
    ],
    perspective: { zh: '相对价值取决于收益结构能否经受融资、对冲与政策变化的共同检验。将成本、流动性与情景风险纳入同一判断，是研究转化为投资决策的前提。', en: 'Relative value depends on whether a return structure withstands changes in funding, hedging and policy. Costs, liquidity and scenario risks belong in the same assessment before research can inform an investment decision.' },
  },
  quant: {
    parent: 'strategies', category: 'SYSTEMATIC / EQUITY', image: 'deer-study.webp', related: 'macro',
    title: { zh: '量化权益研究', en: 'Quantitative Equity Research' },
    subtitle: 'Quantitative Equity Research',
    thesis: { zh: ['让研究逻辑，', '经受市场检验。'], en: ['Research conviction.', 'Market scrutiny.'] },
    intro: { zh: '聚焦权益市场的信号结构、市场状态与投资期限，以历史对照和持续验证审视研究结论，关注证据的稳定性与策略的适用边界。', en: 'A focus on equity signals, market regimes and investment horizons. Historical comparisons and continuing validation inform an assessment of the stability of evidence and the limits of a strategy.' },
    focus: [
      { zh: '市场状态', en: 'Market Regimes', text: { zh: '区分不同市场环境中的信号特征，关注趋势、波动与市场结构变化对研究结论的影响。', en: 'Distinguish signal characteristics across market environments, considering how trends, volatility and changes in market structure affect research conclusions.' } },
      { zh: '信号验证', en: 'Signal Validation', text: { zh: '结合样本外检验、随机对照与版本管理，持续检验信号的稳定性，减少对单一历史区间的依赖。', en: 'Use out-of-sample evaluation, randomized comparisons and version control to assess signal stability and reduce reliance on any single historical period.' } },
      { zh: '期限与执行', en: 'Horizon & Implementation', text: { zh: '将持有期限、交易成本与组合风险纳入评估，审视研究信号在实际执行条件下的有效性。', en: 'Evaluate holding periods, transaction costs and portfolio risk together, examining whether research signals remain meaningful under implementation constraints.' } },
    ],
    perspective: { zh: '量化研究的价值，在于区分可重复的信号与特定行情下的偶然表现。市场状态、持有期限与执行条件，共同决定历史证据如何进入投资判断。', en: 'The value of quantitative research lies in distinguishing repeatable signals from outcomes specific to a particular market episode. Regime, investment horizon and implementation conditions determine how historical evidence informs judgment.' },
  },
  liquidity: {
    parent: 'philosophy', category: 'MACRO PERSPECTIVE / RESEARCH SUMMARY', related: 'macro',
    title: { zh: '美元流动性与人民币资产', en: 'Dollar Liquidity & RMB Assets' },
    subtitle: 'Dollar Liquidity & RMB Assets',
    thesis: { zh: ['穿透政策表象，', '审视流动性传导。'], en: ['Beyond policy signals.', 'The liquidity transmission.'] },
    intro: { zh: '从美联储资产负债表、美元流动性与中国政策响应的联系出发，研究人民币资产定价的外部条件与潜在变化路径。', en: 'A research perspective on the links between the Federal Reserve balance sheet, dollar liquidity and China’s policy response, and their implications for the conditions surrounding RMB asset pricing.' },
    focus: [
      { zh: '资产负债表约束', en: 'Balance-Sheet Constraints', text: { zh: '关注货币政策取向与资产负债表调整之间的张力，审视美元流动性的供给条件。', en: 'Examine the tension between monetary-policy direction and balance-sheet adjustment, with attention to the conditions governing dollar liquidity.' } },
      { zh: '跨市场传导', en: 'Cross-Market Transmission', text: { zh: '将美元资金条件与中国政策响应结合，研究汇率、流动性和人民币资产定价之间的联系。', en: 'Consider dollar funding conditions alongside China’s policy response to study the relationship between currencies, liquidity and RMB asset pricing.' } },
      { zh: '路径与反证', en: 'Paths & Counter-Evidence', text: { zh: '重视政策路径的依赖性，设置不同情景，持续审视可能改变或推翻研究判断的条件。', en: 'Respect path dependence in policy, consider alternative scenarios and reassess the conditions that could alter or invalidate a research view.' } },
    ],
    perspective: { zh: '研究关注政策约束如何改变资产定价的条件。判断应随证据更新，潜在机会始终与流动性、执行条件及风险边界一并审视。', en: 'The research examines how policy constraints change the conditions of asset pricing. Views evolve with the evidence; potential opportunities are assessed alongside liquidity, implementation conditions and risk limits.' },
    citation: { title: 'Warsh’s Quantitative-Tightening Dilemma and the Structural Opportunity in RMB Assets', author: 'Erick Wei', year: '2026', url: 'https://ssrn.com/abstract=6645380' },
  },
};
