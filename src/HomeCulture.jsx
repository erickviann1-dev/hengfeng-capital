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
    ['独立而开放', '让判断经得起不同视角的检验。', '鼓励提出不同意见，认真倾听反对的理由。以事实和充分讨论形成共识，也为修正判断保留空间。'],
    ['坦诚且尊重', '让专业分歧成为共同进步的起点。', '讨论围绕问题与依据展开，尊重每个人的专业贡献。清晰表达观点，也坦诚说明尚未解决的问题。'],
    ['认真对待承诺', '以持续的行动，回应长久的信任。', '明确合作中的职责与边界，对重要事项及时沟通。把对他人的承诺落实到日常工作，并对结果负责。'],
  ] : [
    ['Independent. Open-minded.', 'Sound judgment welcomes a different perspective.', 'We encourage dissent and listen to the reasoning behind it. Facts and thoughtful debate build understanding, with room to revise our views.'],
    ['Candid. Respectful.', 'Professional disagreement can move us forward.', 'We focus discussion on the question and the evidence, respecting each person’s contribution. We express our views clearly and acknowledge what remains unresolved.'],
    ['Accountable. Committed.', 'Lasting trust is earned through consistent action.', 'We define responsibilities and boundaries, communicate important developments and follow through on our commitments in everyday work.'],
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
