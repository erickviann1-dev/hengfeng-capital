import React, { useEffect, useRef, useState } from 'react';
import './quant-showcase.css';

const ARCHITECTURE_PILLARS = [
  {
    id: 'data',
    index: 'I',
    label: { zh: '数据与时点完整性', en: 'Point-in-Time Data Integrity' },
    brief: { zh: '只读冻结 · 多源核对 · 真实日历', en: 'Read-only freeze · Multi-vendor audit' },
    title: { zh: '从原始数据开始杜绝前视与幸存者偏差', en: 'Eliminating look-ahead and survivorship bias at the data layer' },
    body: {
      zh: '所有基准证券池与底层行情实施只读隔离与版本指纹留存，通过双数据源收盘价交叉核验与真实交易日历对齐，按公告处理停牌顺延而不构造可交易价格。任何衍生特征严格限定使用信号当日及此前可见信息。',
      en: 'Source universes and raw market data remain read-only with cryptographic version hashes. Dual-vendor closing prices are reconciled on actual trading calendars, with confirmed suspensions carried forward rather than fabricated. Every feature strictly uses information observable on or before the signal date.',
    },
    spec: {
      zh: '工程基准：2,000 只跨行业基准池双源收盘价核验误差 ≤ ¥0.011；全市场宽度重建覆盖 5,600+ 标的（含历史退市样本）。',
      en: 'Engineering standard: dual-vendor close reconciliation within CNY 0.011 across 2,000 classified securities; breadth reconstruction spanning 5,600+ issues including delistings.',
    },
  },
  {
    id: 'signals',
    index: 'II',
    label: { zh: '经济逻辑与微观结构', en: 'Economic Signals & Microstructure' },
    brief: { zh: '产业定价 · 量价结构 · 贝塔剥离', en: 'Pricing logic · Microstructure · Beta separation' },
    title: { zh: '区分行业贝塔与可重复的独立信号贡献', en: 'Separating sector beta from repeatable independent signal contribution' },
    body: {
      zh: '量化信号必须源自清晰的经济与交易行为机制，而非对历史噪声的黑箱拟合。研究体系将行业景气敞口、风格波动与个股微观结构分层拆解，通过同日同池对照检验信号是否真正改善收益分布质量。',
      en: 'Signals must originate in clear economic and market-microstructure mechanisms rather than black-box noise fitting. Sector momentum, style exposures and security-specific behavior are decomposed separately to verify whether a signal genuinely improves return distributions.',
    },
    spec: {
      zh: '检验口径：放弃全历史混抽参照，以同日、同池、同冷却规则构建 10,000 条条件随机路径并施加多重检验校正。',
      en: 'Validation protocol: 10,000 conditional random paths preserving exact signal dates, trade counts and cooldown windows, paired with multiple-testing adjustment.',
    },
  },
  {
    id: 'decouple',
    index: 'III',
    label: { zh: '入场、持有与退出解耦', en: 'Decoupled Entry, Horizon & Exit' },
    brief: { zh: '次日开盘 · 持有期凸性 · 独立退出', en: 'Next-open execution · Horizon convexity' },
    title: { zh: '把“买在什么位置”与“如何管理持仓风险”彻底分开验证', en: 'Evaluating entry quality, holding horizon and exit discipline independently' },
    body: {
      zh: '信号日收盘确认、次日开盘执行，并按时间先后施加冷却机制。我们把买入位置研究、固定持有期参照与动态风控退出彻底解耦，确保任何退出实验都不会倒推改写已冻结的买入基准规则。',
      en: 'Signals confirm at close for next-open entry under chronological cooldowns. Entry location, fixed-horizon benchmarks and dynamic risk exits are tested independently so exit experiments never retroactively alter frozen entry baselines.',
    },
    spec: {
      zh: '纪律边界：同一入场样本下分离评估收益扩张、持仓回撤与资金占用率，拒绝按单一事后均值倒推“最优参数”。',
      en: 'Boundary rule: return expansion, path drawdown and capital utilization are evaluated jointly on identical entries rather than optimizing ex-post means.',
    },
  },
  {
    id: 'friction',
    index: 'IV',
    label: { zh: '交易摩擦与组合约束', en: 'Friction & Portfolio Constraints' },
    brief: { zh: '真实滑点 · 容量门槛 · 持仓上限', en: 'Slippage · Capacity limits · Position caps' },
    title: { zh: '所有研究结论必须在真实交易成本与流动性约束下成立', en: 'Every research conclusion must hold under real trading friction and capacity limits' },
    body: {
      zh: '单笔信号统计不等于可执行组合。我们在组合级压力测试中显式计入双边手续费、冲击滑点、成交额门槛、涨跌停可成交性与单笔容量约束，检验策略在真实资金尺度下的有效边界。',
      en: 'Single-signal statistics do not equal an investable portfolio. Portfolio stress tests explicitly incorporate two-way commissions, slippage, turnover liquidity floors, limit-move execution rules and position caps to establish true capacity boundaries.',
    },
    spec: {
      zh: '研究治理：完整留存所有未通过显著性检验或样本外误差扩大的候选实验档案，防止事后挑选制造虚假稳健。',
      en: 'Research governance: all candidate hypotheses failing statistical significance or out-of-sample error checks are archived permanently to guard against selection bias.',
    },
  },
];

/* Subtle Two Sigma-inspired mathematical dot-matrix lattice canvas */
function MatrixField({ activeIndex }) {
  const canvasRef = useRef(null);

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
      ctx.clearRect(0, 0, width, height);
      const spacing = 28;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const phase = time * 0.00045;
      const modeShift = activeIndex * 1.15;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * spacing;
          const y = r * spacing;
          const nx = c / Math.max(cols, 1);
          const ny = r / Math.max(rows, 1);
          const wave =
            Math.sin(nx * 5.2 + phase + modeShift) *
            Math.cos(ny * 3.8 - phase * 0.7 + modeShift * 0.5);
          const intensity = (wave + 1) * 0.5;
          const alpha = 0.05 + intensity * 0.22;
          const radius = 0.8 + intensity * 1.15;
          const gold = intensity > 0.68;
          ctx.fillStyle = gold
            ? `rgba(201, 169, 110, ${(alpha * 1.35).toFixed(3)})`
            : `rgba(220, 216, 206, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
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
  }, [activeIndex]);

  return <canvas ref={canvasRef} className="qrs-matrix-canvas" aria-hidden="true" />;
}

export function QuantResearchShowcase({ locale }) {
  const zh = locale === 'zh';
  const t = (c, e) => (zh ? c : e);
  const [activePillar, setActivePillar] = useState(0);

  const isHoverCapable = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const pillar = ARCHITECTURE_PILLARS[activePillar];

  const standards = [
    [
      t('区分行情状态与真实超额', 'Regime Separation Over Headline Averages'),
      t(
        '量化策略表现天然受市场状态、股票池口径与到期分母影响。我们将强势窗口、跨周期历史与弱市阶段分别计量，拒绝把特定周期的局部表现拼接为单一长期胜率。',
        'Systematic performance is inherently regime- and denominator-dependent. We measure favorable windows, full-cycle history and adverse environments separately rather than blending distinct regimes into one headline hit rate.'
      ),
    ],
    [
      t('严格时点隔离与到期评价', 'Point-in-Time Isolation & Matured Evaluation'),
      t(
        '从冻结规则、时间冷却到完整到期评价，研究流程始终保持单向因果顺序。仅以完整到期样本作为统计分母，不以未成熟持仓或事后最优参数回写既定基准。',
        'From rule freeze and chronological cooldowns to full-horizon evaluation, causal direction is never violated. Only fully matured observations enter denominators, and ex-post parameters never overwrite frozen baselines.'
      ),
    ],
    [
      t('负向实证与反过拟合纪律', 'Negative Evidence as Institutional Capital'),
      t(
        '凡经同日随机对照、置信区间或样本外误差检验未达标的候选因子与组合改进，均按纪律封存归档。明确界定哪些方法无效，与识别有效规律同样决定长期复利质量。',
        'Candidate signals and portfolio overlays that fail same-day random controls, confidence bounds or out-of-sample error checks are permanently archived. Knowing what does not work is as decisive as finding what does.'
      ),
    ],
  ];

  return (
    <div className="qrs-editorial">
      {/* 1. Swiss Architectural Scale Strip — sharp 0px hairlines, zero cards */}
      <section className="qrs-scale wrap" aria-label={t('量化研究体系规模与检验基准', 'Quantitative research scale and validation benchmarks')}>
        <dl className="qrs-scale-row">
          <div>
            <dt>{t('分类验证证券池', 'CLASSIFIED UNIVERSE')}</dt>
            <dd>2,000+</dd>
            <p>{t('跨科技与多行业对照分组', 'Technology & cross-sector controls')}</p>
          </div>
          <div>
            <dt>{t('全市场宽度追踪', 'MARKET BREADTH SCOPE')}</dt>
            <dd>5,600+</dd>
            <p>{t('含历史适用退市样本重建', 'Including historical delistings')}</p>
          </div>
          <div>
            <dt>{t('条件随机对照检验', 'RANDOM CONTROL PATHS')}</dt>
            <dd>10,000×</dd>
            <p>{t('同日同池同冷却规则路径', 'Same-day, same-pool paths')}</p>
          </div>
          <div>
            <dt>{t('数据与执行架构', 'DATA ARCHITECTURE')}</dt>
            <dd>Point-in-Time</dd>
            <p>{t('多源收盘核对与执行解耦', 'Multi-vendor audit & isolation')}</p>
          </div>
        </dl>
      </section>

      {/* 2. Two Sigma-Inspired Dark Generative Dot-Matrix Field + Hover-Switch Architecture */}
      <section className="qrs-arch" aria-labelledby="qrs-arch-title">
        <MatrixField activeIndex={activePillar} />
        <div className="qrs-arch-vignette" aria-hidden="true" />
        <div className="wrap qrs-arch-content">
          <div className="qrs-arch-head">
            <p className="qrs-kicker">SYSTEMATIC RESEARCH ARCHITECTURE</p>
            <h2 id="qrs-arch-title">
              {t('以工程确定性，约束统计不确定性。', 'Engineering rigor around statistical uncertainty.')}
            </h2>
          </div>

          <div className="qrs-arch-grid">
            <nav className="qrs-arch-nav" aria-label={t('量化研究架构环节', 'Quantitative architecture stages')}>
              {ARCHITECTURE_PILLARS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`qrs-arch-item${activePillar === idx ? ' is-active' : ''}`}
                  aria-expanded={activePillar === idx}
                  onMouseEnter={() => { if (isHoverCapable()) setActivePillar(idx); }}
                  onFocus={() => setActivePillar(idx)}
                  onClick={() => setActivePillar(idx)}
                >
                  <span className="qrs-arch-roman">{item.index}</span>
                  <span className="qrs-arch-item-copy">
                    <strong>{item.label[locale]}</strong>
                    <em>{item.brief[locale]}</em>
                  </span>
                  <span className="qrs-arch-arrow" aria-hidden="true">→</span>
                </button>
              ))}
            </nav>

            <div className="qrs-arch-detail" key={pillar.id}>
              <p className="qrs-kicker">{pillar.brief[locale]}</p>
              <h3>{pillar.title[locale]}</h3>
              <p className="qrs-arch-body">{pillar.body[locale]}</p>
              <p className="qrs-arch-spec">{pillar.spec[locale]}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Confident Institutional Governance Standards — Pure Typography */}
      <section className="qrs-standards wrap" aria-labelledby="qrs-standards-title">
        <div className="qrs-standards-head">
          <p className="qrs-kicker">RESEARCH DISCIPLINE</p>
          <h2 id="qrs-standards-title">
            {t('反过拟合不是口号，而是制度约束。', 'Discipline against overfitting is structural, not rhetorical.')}
          </h2>
        </div>
        <div className="qrs-standards-grid">
          {standards.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
