import React, { useEffect, useRef, useState } from 'react';
import { route } from './content';
import './macro-showcase.css';

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 32 16" aria-hidden="true">
      <path d="M0 8h29M23 2l6 6-6 6" />
    </svg>
  );
}

const MACRO_AXES = [
  {
    id: 'fiscal',
    roman: 'I',
    code: 'FISCAL DOMINANCE & SOVEREIGN CURVES',
    label: { zh: '财政主导与主权利率曲线', en: 'Fiscal Dominance & Sovereign Curves' },
    brief: { zh: '债务利息反馈 · RMP 与 QE 边界 · 久期不对称', en: 'Interest feedback · RMP vs. QE · Duration asymmetry' },
    thesis: {
      zh: '当主权债务跨过临界规模，货币政策便不再独立于财政利息与国债承接边界。',
      en: 'Once sovereign debt crosses scale, monetary policy ceases to operate independently of fiscal interest and Treasury absorption.',
    },
    body: {
      zh: '我们不把央行决策简化为单一通胀函数，而是同步核算滚债利息敏感度、国债拍卖承接压力与回购市场稳定约束——严格区分旨在维持准备金的短端技术性操作（RMP）与全面量化宽松（QE），审慎定价 20 年以上长久期债券的不对称下行风险。',
      en: 'Rather than reducing central bank policy to a single inflation rule, we track refinancing interest sensitivity, Treasury auction absorption and repo constraints—separating technical reserve-management purchases (RMP) from full QE and pricing asymmetric long-duration risk.',
    },
    metrics: {
      zh: [
        ['核心监测', '30Y / 2Y 期限利差 · 财政赤字与国债净发行节奏'],
        ['机制分野', '短端储备管理购债（RMP） vs 全面扩表（QE）'],
        ['组合映射', '规避无补偿久期暴露，按曲线形态动态配置'],
      ],
      en: [
        ['MONITORING', '30Y / 2Y term premia & Treasury net issuance'],
        ['DISTINCTION', 'Technical reserve purchases (RMP) vs. full QE'],
        ['PORTFOLIO', 'Avoid uncompensated duration; size by curve regime'],
      ],
    },
    relatedId: 'view-dollar-confidence-and-path-analysis',
    relatedLabel: { zh: '延伸阅读：财政主导与宏观证伪框架', en: 'Read: Fiscal Dominance & Falsifiable Macro' },
  },
  {
    id: 'funding',
    roman: 'II',
    code: 'DOLLAR FUNDING & LIQUIDITY PLUMBING',
    label: { zh: '美元货币市场与流动性边界', en: 'Dollar Funding & Liquidity Plumbing' },
    brief: { zh: 'EFFR / SOFR · ON RRP · 银行准备金 · TGA', en: 'EFFR / SOFR · ON RRP · Reserves · TGA' },
    thesis: {
      zh: '急跌时从不缺少宏大叙事；真正的流动性危机，永远先写在货币市场基准利率里。',
      en: 'Market sell-offs always breed sweeping narratives; true dollar funding stress always appears first in money-market plumbing.',
    },
    body: {
      zh: '判断美元体系是否发生实质性失衡，必须回到高频资金基准与准备金缓冲池的边际变化。通过日度追踪有效联邦基金利率在政策区间中的位置、SOFR 成交量脉冲、ON RRP 余额耗尽节奏与 TGA 发债抽水效应，在情绪恐慌与真实流动性穿刺之间划清边界。',
      en: 'Diagnosing genuine dollar funding stress requires daily telemetry across EFFR target-band positioning, SOFR volume spikes, ON RRP buffer depletion and TGA cash drains—separating sentiment shocks from structural liquidity squeezes.',
    },
    metrics: {
      zh: [
        ['高频锚点', 'EFFR 区间偏离 · SOFR 利差脉冲与成交量'],
        ['缓冲水位', '隔夜逆回购（ON RRP）与银行准备金安全余量'],
        ['抽水扰动', '财政部一般账户（TGA）发债节奏与商票利差'],
      ],
      en: [
        ['TELEMETRY', 'EFFR band drift, SOFR spikes & repo volume'],
        ['BUFFERS', 'ON RRP depletion & bank reserve adequacy'],
        ['DRAINS', 'Treasury General Account (TGA) & CP spreads'],
      ],
    },
    relatedId: 'view-liquidity-gamma-and-ai-risk',
    relatedLabel: { zh: '延伸阅读：流动性穿刺与美元货币市场检验', en: 'Read: Liquidity Spikes & US Funding Checks' },
  },
  {
    id: 'fx-anchor',
    roman: 'III',
    code: 'FX REGIMES & CORE ASSET ANCHORS',
    label: { zh: '汇率双机制与大型经济体资产锚', en: 'FX Regimes & Core Asset Anchors' },
    brief: { zh: '利差型 vs 信用型贬值 · 真实套息 · 股权财政切换', en: 'Rate vs. Confidence FX · Net Carry · Equity Anchor' },
    thesis: {
      zh: '名义利差不等于无风险套利；汇率重估既受短期利差牵引，更受国家资产锚迁徙支配。',
      en: 'Headline spreads are not risk-free carry; currencies reprice on both cyclical rate gaps and decade-long shifts in national asset anchors.',
    },
    body: {
      zh: '我们严格区分周期性的“利差驱动贬值”与结构性的“信用驱动贬值”，并在扣除离岸融资成本与远期掉期点差后核算真实套息回报；同时从国家资产负债表出发，追踪大型经济体从土地财政向股权财政转型过程中长久期负债与跨境资本的再配置路径。',
      en: 'We distinguish cyclical rate-driven FX moves from structural credibility repricing and measure carry net of offshore funding and forward swap points—while tracing how major economies shift from land-backed credit to equity-anchored capital markets.',
    },
    metrics: {
      zh: [
        ['双机制识别', '周期性美元利差波动 vs 主权信用溢价抬升'],
        ['可执行套息', '扣除离岸融资、远期点差与对冲比例后的净回报'],
        ['长周期主线', '保险/社保长久期负债与土地向股权财政转型'],
      ],
      en: [
        ['REGIMES', 'Cyclical rate differentials vs. credibility premia'],
        ['NET CARRY', 'Returns net of offshore funding & forward points'],
        ['SECULAR', 'Long-duration liabilities & equity-anchor shift'],
      ],
    },
    relatedId: 'view-land-to-equity-anchor',
    relatedLabel: { zh: '延伸阅读：从土地财政到股权财政的资产锚转型', en: 'Read: From Land Finance to Equity Finance' },
  },
  {
    id: 'microstructure',
    roman: 'IV',
    code: 'RISK PREMIA, MICROSTRUCTURE & FALSIFICATION',
    label: { zh: '风险溢价、交易结构与路径证伪', en: 'Risk Premia, Microstructure & Falsification' },
    brief: { zh: 'ERP 与利率角力 · 期权正伽马 · 事前证伪清单', en: 'ERP vs. Yields · Dealer Gamma · Falsification' },
    thesis: {
      zh: '基本面方向正确并不自动带来线性回报；定价节奏取决于风险溢价与微观交易结构的共振。',
      en: 'Fundamental conviction rarely delivers linear paths; timing is governed by equity risk premia and market microstructure.',
    },
    body: {
      zh: '我们将隐含股权风险溢价（ERP）与无风险利率的相对力量、期权做市商在正负伽马环境下的机械对冲流，以及产业链一线毛利边际验证纳入同一张组合决策表。每项宏观配置在建仓前即写明客观证伪条件，以情景加权与尾部对冲守护长期复利。',
      en: 'We unite implied equity risk premia (ERP), mechanical dealer gamma hedging flows and primary supply-chain margin checks inside one portfolio lens—binding every thesis to upfront falsification rules and scenario-weighted sizing.',
    },
    metrics: {
      zh: [
        ['估值张力', '隐含股权风险溢价（ERP）扩张 vs 无风险利率下行'],
        ['交易结构', '剥离期权正负伽马机械对冲流与真实方向性仓位'],
        ['一线核查', 'PPI、产业链毛利边际与 AI 资本开支三层风险分层'],
      ],
      en: [
        ['VALUATION', 'Implied ERP expansion vs. sovereign yield support'],
        ['FLOWS', 'Separating dealer gamma hedges from directional flows'],
        ['FIELD CHECKS', 'PPI, margin inflections & AI capex risk tiers'],
      ],
    },
    relatedId: 'view-margin-inflection-and-semi-cycles',
    relatedLabel: { zh: '延伸阅读：毛利边际、ERP 与产业周期定价节奏', en: 'Read: Margin Inflections & ERP Pricing' },
  },
];

/* Bespoke Living Sovereign Yield-Curve & Liquidity Contour Topography Canvas */
function MacroContourField({ activeIndex }) {
  const canvasRef = useRef(null);
  const modeRef = useRef(activeIndex);
  const smoothModeRef = useRef(activeIndex);

  useEffect(() => {
    modeRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = time => {
      smoothModeRef.current += (modeRef.current - smoothModeRef.current) * 0.05;
      const m = smoothModeRef.current;
      const t = time * 0.00032;

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural vertical coordinate hairlines (sovereign tenor grid)
      const cols = 10;
      ctx.lineWidth = 1;
      for (let i = 1; i < cols; i++) {
        const x = Math.round((width / cols) * i) + 0.5;
        ctx.strokeStyle = 'rgba(203, 181, 141, 0.045)';
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // 18 harmonic yield-curve & macro liquidity contour ribbons
      const curves = 18;
      const steps = 100;
      const freq1 = 2.5 + m * 0.52;
      const freq2 = 5.2 - m * 0.36;
      const tilt = (m - 1.5) * 0.095;

      for (let c = 0; c < curves; c++) {
        const ratio = c / (curves - 1);
        const baseY = height * (0.14 + ratio * 0.74);
        const isAccent = c === 4 || c === 8 || c === 11 || c === 14;
        const alpha = isAccent ? 0.44 : 0.09 + (1 - Math.abs(ratio - 0.5) * 1.35) * 0.14;

        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * width;
          const envelope = Math.sin(u * Math.PI);
          const wave1 = Math.sin(u * freq1 * Math.PI + t + ratio * 2.4 + m * 0.9) * (32 + ratio * 22);
          const wave2 = Math.cos(u * freq2 * Math.PI - t * 0.85 + ratio * 3.8) * (13 + (1 - ratio) * 10);
          const slope = (u - 0.5) * height * tilt * (0.4 + ratio * 0.6);
          const y = baseY + (wave1 + wave2) * (0.35 + 0.65 * envelope) + slope;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = isAccent
          ? `rgba(209, 185, 138, ${alpha.toFixed(3)})`
          : `rgba(226, 221, 211, ${Math.max(0.05, alpha).toFixed(3)})`;
        ctx.lineWidth = isAccent ? 1.35 : 0.85;
        ctx.stroke();

        // Subtle champagne-gold telemetry nodes along primary yield contours
        if (isAccent) {
          for (let k = 1; k <= 4; k++) {
            const u = k * 0.2 + ((t * 0.06 + c * 0.07) % 0.16);
            const x = u * width;
            const envelope = Math.sin(u * Math.PI);
            const wave1 = Math.sin(u * freq1 * Math.PI + t + ratio * 2.4 + m * 0.9) * (32 + ratio * 22);
            const wave2 = Math.cos(u * freq2 * Math.PI - t * 0.85 + ratio * 3.8) * (13 + (1 - ratio) * 10);
            const slope = (u - 0.5) * height * tilt * (0.4 + ratio * 0.6);
            const y = baseY + (wave1 + wave2) * (0.35 + 0.65 * envelope) + slope;
            ctx.fillStyle = 'rgba(224, 200, 152, 0.58)';
            ctx.beginPath();
            ctx.arc(x, y, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!reduced) rafId = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    if (reduced) {
      draw(0);
    } else {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className="mrs-contour-canvas" aria-hidden="true" />;
}

/* Flagship Global Macro Monograph Showcase for /research/global-macro/ */
export function MacroResearchShowcase({ locale }) {
  const t = (zh, en) => (locale === 'zh' ? zh : en);
  const [active, setActive] = useState(0);
  const isHoverCapable = () =>
    typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const current = MACRO_AXES[active] || MACRO_AXES[0];

  const macroPillars = [
    [
      'EVENT-DRIVEN PATHS',
      t('事件驱动路径，而非单点日历预测', 'Event-Driven Paths Over Point Forecasts'),
      t(
        '不赌央行在具体哪一天转向，而是预先构建相互竞争的宏观演进路径，为每条路径绑定可高频核查的先行指标与仓位切换条件。',
        'Rather than betting on calendar dates, we map competing macro paths and tie each to observable leading indicators and explicit portfolio triggers.'
      ),
    ],
    [
      'EX-ANTE FALSIFICATION',
      t('建仓前立下证伪清单', 'Falsification Defined Upfront'),
      t(
        '每项核心宏观判断形成之初即写明足以推翻假设的客观证据。当财政赤字、准备金或利差数据违背前提时，按纪律收缩或退出，绝不事后找借口。',
        'Every core macro thesis carries explicit falsification criteria at inception. When fiscal, reserve or funding data break the premise, risk is reduced systematically.'
      ),
    ],
    [
      'SCENARIO SIZING & TAIL HEDGES',
      t('情景加权仓位与“认知保险费”', 'Scenario Sizing & Tail-Risk Overlays'),
      t(
        '拒绝孤注一掷的单边满仓押注；依据市场深度、跨资产相关性与融资条件分配风险预算，将尾部对冲视为守护长期复利的必要成本。',
        'We avoid single-path all-in bets—allocating risk budgets by market depth, correlations and funding conditions, with explicit tail hedges against regime shifts.'
      ),
    ],
  ];

  return (
    <div className="mrs-editorial">
      {/* 1. Swiss Architectural Scale Strip — mirrors QuantResearchShowcase craft */}
      <section className="mrs-scale wrap" aria-label={t('全球宏观研究方法', 'Our global macro research approach')}>
        <dl className="mrs-scale-row">
          <div>
            <dt>MACRO PERSPECTIVE</dt>
            <dd>{t('宏观驱动', 'Macro Driven')}</dd>
            <p>{t('从政策与经济周期出发，形成投资判断。', 'Forming investment views through policy and economic cycles.')}</p>
          </div>
          <div>
            <dt>CROSS-MARKET LINKS</dt>
            <dd>{t('传导研究', 'Transmission')}</dd>
            <p>{t('研究财政、资金与汇率如何影响资产定价。', 'Tracing how fiscal policy, funding and currencies affect asset prices.')}</p>
          </div>
          <div>
            <dt>FUNDING CONDITIONS</dt>
            <dd>{t('流动性跟踪', 'Liquidity')}</dd>
            <p>{t('跟踪美元资金价格与供需变化。', 'Monitoring dollar funding costs and shifts in supply and demand.')}</p>
          </div>
          <div>
            <dt>PORTFOLIO RISK</dt>
            <dd>{t('风险纪律', 'Risk Discipline')}</dd>
            <p>{t('预设判断失效条件，按情景配置仓位。', 'Defining when a thesis no longer holds and sizing positions by scenario.')}</p>
          </div>
        </dl>
      </section>

      {/* 2. Full-Bleed Obsidian Living Yield-Curve Contour Stage */}
      <section className="mrs-stage" aria-labelledby="mrs-stage-title">
        <MacroContourField activeIndex={active} />
        <div className="mrs-stage-vignette" aria-hidden="true" />
        <div className="wrap mrs-stage-content">
          <header className="mrs-stage-head">
            <p className="mrs-kicker">MACRO TRANSMISSION ARCHITECTURE</p>
            <h2 id="mrs-stage-title">
              {t('从宏观硬约束出发，追踪真实流动性与定价传导。', 'From structural constraints to observable liquidity and asset pricing.')}
            </h2>
          </header>

          <div className="mrs-matrix">
            <nav className="mrs-tabs" aria-label={t('宏观传导四轴架构', 'Four macro transmission axes')}>
              {MACRO_AXES.map((axis, idx) => (
                <button
                  key={axis.id}
                  type="button"
                  className={`mrs-tab${active === idx ? ' is-active' : ''}`}
                  aria-expanded={active === idx}
                  onMouseEnter={() => { if (isHoverCapable()) setActive(idx); }}
                  onFocus={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                >
                  <span className="mrs-tab-roman">{axis.roman}</span>
                  <span className="mrs-tab-copy">
                    <strong>{axis.label[locale]}</strong>
                    <em>{axis.brief[locale]}</em>
                  </span>
                  <span className="mrs-tab-arrow" aria-hidden="true">→</span>
                </button>
              ))}
            </nav>

            <div className="mrs-panel" key={current.id}>
              <p className="mrs-kicker">{current.code}</p>
              <h3>{current.thesis[locale]}</h3>
              <p className="mrs-panel-body">{current.body[locale]}</p>

              <dl className="mrs-telemetry">
                {current.metrics[locale].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>

              <a className="mrs-panel-link" href={route(locale, current.relatedId)}>
                <span>{current.relatedLabel[locale]}</span>
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Confident Institutional Governance Standards — Pure Swiss Typography */}
      <section className="mrs-discipline wrap" aria-labelledby="mrs-discipline-title">
        <header className="mrs-discipline-head">
          <p className="mrs-kicker mrs-kicker--dark">FROM THESIS TO PORTFOLIO</p>
          <h2 id="mrs-discipline-title">
            {t('判断出错时依然能从容修正，才是宏观研究的护城河。', 'The moat in macro research is how cleanly a portfolio adapts when evidence shifts.')}
          </h2>
        </header>
        <div className="mrs-discipline-grid">
          {macroPillars.map(([en, title, body]) => (
            <article key={en}>
              <p className="mrs-kicker mrs-kicker--dark">{en}</p>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
