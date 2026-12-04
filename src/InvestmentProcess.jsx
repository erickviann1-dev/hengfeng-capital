import React, { useState } from 'react';
import { route } from './content';
import { ResearchField } from './ResearchField';
import './investment-process.css';

export function InvestmentProcess({ locale }) {
  const zh = locale === 'zh';
  const [active, setActive] = useState(0);
  const t = (cn, en) => zh ? cn : en;
  const stages = [
    {
      id: 'research', title: t('研究与定价', 'Research & Valuation'), hint: t('收益来源、预期与估值', 'Return drivers, expectations and valuation'), mode: 1, page: 'macro',
      summary: t('结合企业披露、产业链交流与实地调研，研究企业经营、行业结构与宏观环境。将研究判断与市场隐含预期对照，明确支持或修正投资判断的依据。', 'We combine company disclosures, industry discussions and site visits to assess business performance, industry structure and macroeconomic conditions. Research conclusions are compared with market-implied expectations to identify evidence that supports or challenges an investment view.'),
      checks: [
        [t('实地与产业调研', 'Site visits & industry research'), t('走访芯片厂商及基础设施供应商，围绕技术路线、产能与交付能力、终端需求开展调研，将现场观察与公开披露、行业数据交叉核对。', 'Visit chip manufacturers and infrastructure suppliers to examine technology roadmaps, production and delivery capabilities, and end-market demand. Cross-check observations against public disclosures and industry data.')],
        [t('盈利与现金流', 'Earnings & cash flow'), t('区分盈利增长来自需求、价格、产品结构还是一次性因素，评估资本开支、营运资金需求与现金回收情况，检验经营表现的持续性。', 'Distinguish earnings growth driven by demand, pricing or product mix from one-off effects. Assess capital expenditure, working-capital needs and cash generation to evaluate the durability of operating performance.')],
        [t('宏观情景', 'Macro scenarios'), t('通过基准与压力情景，评估增长、通胀、政策路径及资金成本变化对企业盈利、估值和资产定价的影响。', 'Use base and stress scenarios to assess how changes in growth, inflation, policy paths and funding costs affect earnings, valuations and asset pricing.')],
        [t('预期与估值', 'Expectations & valuation'), t('对照市场预期，明确估值方法、核心假设与持有期限，分析潜在回报与下行风险，并识别可能改变结论的经营和市场条件。', 'Compare the research view with market expectations, specifying valuation methods, key assumptions and holding horizons. Assess potential returns and downside risks and identify business or market conditions that could change the conclusion.')],
      ],
      outcome: t('区分现场观察、受访方陈述与研究推断，记录信息来源、关键假设及待验证事项，为估值与资本配置提供可复核的依据。', 'Distinguish direct observations, interview statements and analytical inferences. Record sources, key assumptions and open questions to provide a reviewable basis for valuation and capital allocation.'),
    },
    {
      id: 'validation', title: t('量化与实施', 'Validation & Implementation'), hint: t('信号验证与交易条件', 'Signal robustness and trading conditions'), mode: 3, page: 'quant',
      summary: t('历史统计结果需要结合实际交易条件进行评估。我们审查数据质量、信号稳健性与交易执行成本，判断研究结果能否为组合提供有效依据。', 'Historical statistical results must be assessed against actual trading conditions. We review data quality, signal robustness and trading costs to determine whether research can provide a sound basis for portfolio decisions.'),
      checks: [
        [t('数据质量', 'Data quality'), t('核对数据口径、样本完整性与信息可得时间，检查缺失值、异常值及可能影响结论的偏差。', 'Check definitions, sample completeness and when information became available, including missing observations, outliers and potential sources of bias.')],
        [t('稳健性检验', 'Robustness'), t('通过样本外验证、不同市场阶段及替代基准的比较，评估信号的稳定性与适用边界。', 'Use out-of-sample validation, different market regimes and alternative benchmarks to assess stability and limits of applicability.')],
        [t('市场与执行', 'Market & execution'), t('将市场深度、流动性、价格冲击等指标与交易成本一并评估，检验信号在实际市场条件下的有效性与可实施性。', 'Assess market depth, liquidity and price impact alongside trading costs to evaluate signal effectiveness and implementability under real market conditions.')],
      ],
      outcome: t('明确哪些信号适合进入组合，以及相应的持有期限、交易条件与使用限制。', 'Determine which signals are suitable for a portfolio and define their holding horizons, trading conditions and practical limits.'),
    },
    {
      id: 'portfolio', title: t('组合与风险', 'Portfolio & Risk'), hint: t('仓位配置与风险预算', 'Position sizing, correlation and risk budgets'), mode: 2, page: 'strategies', anchor: '#risk-management',
      summary: t('单项机会需要接受整个组合的风险约束。我们同时评估预期回报、共同风险来源与资本占用，使仓位规模与实际承受能力相匹配。', 'Individual opportunities are assessed within portfolio-level risk constraints. Expected returns, common risk drivers and capital requirements inform positions consistent with the capacity to bear loss.'),
      checks: [
        [t('风险来源', 'Risk drivers'), t('识别共同因子、资产相关性与集中度，审视不同持仓是否依赖相同的市场假设。', 'Identify shared factors, correlations and concentrations and assess whether different positions depend on the same market assumptions.')],
        [t('资本与流动性', 'Capital & liquidity'), t('结合持有期限、融资与对冲安排、市场深度和退出条件，评估头寸的可承受规模。', 'Assess feasible position sizes against holding horizons, funding and hedging arrangements, market depth and exit conditions.')],
        [t('压力情景', 'Stress scenarios'), t('检验极端波动、相关性变化与流动性收缩对组合的影响，明确需要减仓或调整的条件。', 'Examine extreme volatility, correlation changes and liquidity contraction and define conditions for resizing or adjustment.')],
      ],
      outcome: t('明确仓位规模、风险预算与调整条件，使资本配置与组合的风险承受能力相匹配。', 'Define position sizes, risk budgets and adjustment conditions so that capital allocation is consistent with the portfolio’s capacity to bear risk.'),
    },
    {
      id: 'review', title: t('跟踪与复核', 'Monitoring & Review'), hint: t('事实跟踪与决策复核', 'Changing facts, reassessment and execution'), mode: 4, page: 'philosophy', anchor: '#investment-discipline',
      summary: t('用后续事实检验原有假设，区分短期波动与基本面变化。持续跟踪的重点，是明确何时保持耐心、何时重新评估或退出。', 'New facts test original assumptions. We distinguish short-term volatility from fundamental change to determine when to remain patient, reassess or exit.'),
      checks: [
        [t('关键变量', 'Key variables'), t('跟踪经营业绩、政策、资金条件与价格变化，并与投资时设定的核心假设逐项对照。', 'Track operating performance, policy, funding conditions and prices against the assumptions established at investment.')],
        [t('判断复核', 'Reassessment'), t('区分事实变化、模型偏差与市场扰动，记录支持继续持有或需要修正判断的依据。', 'Distinguish changed facts, model limitations and market disruption, documenting grounds for holding or revising a view.')],
        [t('执行与记录', 'Execution & records'), t('按既定条件复核仓位、对冲及退出安排，保留研究结论、调整原因与事后检验记录。', 'Review positions, hedges and exit plans against defined conditions and retain conclusions, reasons for changes and subsequent evaluations.')],
      ],
      outcome: t('依据最新证据复核持仓，记录决策依据与调整原因，使研究、执行和后续评估能够相互检验。', 'Review positions against current evidence and document decision rationales and reasons for changes so research, execution and subsequent assessment can be evaluated together.'),
    },
  ];
  const selected = stages[active];
  return <div className="investment-process" id="investment-process">
    <div className="strategy-capability-intro"><h2>{t('从研究到配置的决策过程', 'From Research to Allocation')}</h2><p>{t('每项机会都需要回答：价值来自哪里，证据是否可靠，组合能承受多少风险，以及什么变化需要采取行动。', 'Every opportunity must answer four questions: where value comes from, how reliable the evidence is, how much risk a portfolio can bear and what changes require action.')}</p></div>
    <div className="investment-process-layout">
      <nav className="investment-process-nav" aria-label={t('投资决策环节', 'Investment decision process')}>
        {stages.map((stage, index) => <button type="button" key={stage.id} id={`process-${stage.id}-button`} aria-expanded={index === active} aria-controls="investment-process-panel" onMouseEnter={() => { if (typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) setActive(index); }} onFocus={() => setActive(index)} onClick={() => setActive(index)}>
          <span className="process-nav-copy"><strong>{stage.title}</strong><span>{stage.hint}</span></span><svg className="process-nav-arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 16 16 4M5 4h11v11"/></svg>
        </button>)}
      </nav>
      <section className="investment-process-panel" id="investment-process-panel" aria-labelledby={`process-${selected.id}-button`}>
        <div className="process-panel-heading"><div><p className="process-panel-kicker">INVESTMENT PROCESS</p><h3>{selected.title}</h3></div><ResearchField mode={selected.mode}/></div>
        <p className="process-panel-summary">{selected.summary}</p>
        <dl className="process-checks">{selected.checks.map(([label, description]) => <div key={label}><dt>{label}</dt><dd>{description}</dd></div>)}</dl>
        <div className="process-outcome"><p>{t('决策用途', 'DECISION USE')}</p><p>{selected.outcome}</p></div>
        <a className="process-research-link" href={route(locale, selected.page) + (selected.anchor || '')}>{t('了解相关研究与方法', 'Explore related research and methods')}<span aria-hidden="true">→</span></a>
      </section>
    </div>
  </div>;
}
