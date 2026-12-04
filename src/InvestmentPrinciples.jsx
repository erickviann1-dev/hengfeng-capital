import React, { useEffect, useRef, useState } from 'react';
import { investmentConvictions } from './investmentPerspective';
import { PrinciplesFlow } from './PrinciplesFlow';
import './investment-principles.css';

export function InvestmentPrinciples({ locale }) {
  const zh = locale === 'zh';
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const topics = zh ? ['长期变化', '独立研究', '风险识别', '价格与时间', '长期协作'] : ['Structural Change', 'Independent Research', 'Risk Assessment', 'Price & Time', 'Long-Term Partnership'];
  useEffect(() => {
    const items = [...root.current.querySelectorAll('.conviction-list article')];
    let frame;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = innerHeight * .4;
        let best = 0, distance = Infinity;
        items.forEach((item, index) => {
          const box = item.getBoundingClientRect();
          const delta = Math.abs((box.top + Math.min(box.height / 2, 100)) - target);
          if (delta < distance) { best = index; distance = delta; }
        });
        setActive(best);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return <section className="section investment-principles" ref={root} aria-labelledby="investment-principles-title">
    <div className="wrap conviction-layout">
      <aside className="principles-visual-column">
        <p className="section-kicker eyebrow gold">OUR INVESTMENT PRINCIPLES</p>
        <h2 className="section-title" id="investment-principles-title">{zh ? '我们的投资原则' : 'Our Investment Principles'}</h2>
        <figure className="principles-motion" data-active={active}>
          <PrinciplesFlow mode={active}/>
          <figcaption><span>{topics[active]}</span></figcaption>
        </figure>
      </aside>
      <div className="conviction-list">{investmentConvictions.map(([id, titleZh, titleEn, bodyZh, bodyEn], index) => <article id={id} key={id} className={active === index ? 'is-reading' : ''}><div><h3>{zh ? titleZh : titleEn}</h3><p>{zh ? bodyZh : bodyEn}</p></div></article>)}</div>
    </div>
  </section>;
}
