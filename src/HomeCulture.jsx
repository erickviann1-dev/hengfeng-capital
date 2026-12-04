import React, { useEffect, useRef, useState } from 'react';
import { route } from './content';
import './home-culture.css';

export function HomeCulture({ locale }) {
  const zh = locale === 'zh';
  const [active, setActive] = useState(0);
  const [moving, setMoving] = useState(false);
  const section = useRef(null);
  useEffect(() => {
    let visible = false;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMoving(visible && !document.hidden && !preference.matches);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: 0, rootMargin: '80px' });
    observer.observe(section.current.querySelector('.home-culture-scene'));
    document.addEventListener('visibilitychange', update);
    preference.addEventListener('change', update);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); preference.removeEventListener('change', update); };
  }, []);
  const values = zh ? [
    ['独立而清醒', '不被共识与口号牵引，让判断经得起反方检验。', '资本市场没有永远正确的预测。我们鼓励基于一手数据与微观细节提出异议，在充分讨论中辨识假设最脆弱的环节，并为修正判断保留空间。'],
    ['克制且坦诚', '避免短视急躁，把复盘当作日常研究的一部分。', '急躁容易催生追涨杀跌与侥幸推演。讨论围绕事实、数据口径与证伪条件展开，坦诚面对失误与尚未解决的问题，让证据而非层级决定权重。'],
    ['纪律与同行', '守住风险边界，以持续行动回应长期信任。', '明确合作中的职责与风险尺度，把对投资纪律与合作伙伴的承诺落实到每一次研究、仓位配置与事后复核之中。'],
  ] : [
    ['Independent. Clear-eyed.', 'Sound judgment withstands counter-evidence and ignores slogans.', 'No one forecasts markets without error. We encourage dissent grounded in primary data and field checks, testing where consensus is most fragile and leaving room to revise.'],
    ['Measured. Candid.', 'Reject short-term impatience; treat review as core research.', 'Impatience invites chasing momentum and confirmation bias. Debate centers on facts, definitions and falsification triggers, acknowledging mistakes openly so evidence carries the weight.'],
    ['Disciplined. Aligned.', 'Respect risk boundaries and earn trust through delivery.', 'Clear responsibilities and risk limits keep our commitments to investment discipline and long-term partners consistent across every research, sizing and review decision.'],
  ];
  return <section ref={section} id="home-culture" className={`home-culture${moving ? ' is-moving' : ''}`} aria-labelledby="home-culture-title">
    <div className="wrap">
      <div className="home-culture-layout">
        <div className="home-culture-copy">
          <p className="home-culture-kicker">CULTURE &amp; CAREERS</p>
          <h2 id="home-culture-title">{zh ? <><span>独立思考，</span><span>长久同行。</span></> : <><span>Independent minds.</span><span>Lasting partnerships.</span></>}</h2>
          <p className="home-culture-intro">{zh ? '一家机构的品格，体现在如何思考、如何共事，以及如何对待他人的信任。' : 'The character of a firm is shaped by how its people think, work together and honour the trust placed in them.'}</p>
          <a className="home-culture-link" href={route(locale, 'culture')}>{zh ? '探索文化与人才方向' : 'Explore culture & careers'}<svg viewBox="0 0 32 16" aria-hidden="true"><path d="M1 8h28M23 2l6 6-6 6"/></svg></a>
        </div>
        <figure className="home-culture-scene">
          <img src="/assets/culture-courtyard-v2.webp" width="1940" height="811" alt="" loading="lazy" decoding="async"/>
          <div className="home-culture-light" aria-hidden="true"/>
          <figcaption><span>{zh ? '共同价值 · 长期同行' : 'SHARED VALUES · LASTING PARTNERSHIPS'}</span><span>HENGFENG CAPITAL</span></figcaption>
        </figure>
      </div>
      <div className="home-culture-values">
        {values.map(([title, summary, detail], i) => <article className={active === i ? 'is-active' : ''} key={i} onMouseEnter={() => setActive(i)}>
          <button type="button" aria-expanded={active === i} aria-controls={`culture-value-${i}`} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
            <span className="home-culture-value-title">{title}</span>
            <span className="home-culture-plus" aria-hidden="true">{active === i ? '−' : '+'}</span>
          </button>
          <p className="home-culture-summary">{summary}</p>
          <div id={`culture-value-${i}`} className="home-culture-detail" hidden={active !== i}><p>{detail}</p></div>
        </article>)}
      </div>
    </div>
  </section>;
}
