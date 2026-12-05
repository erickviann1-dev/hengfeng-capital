import React, { useEffect, useRef, useState } from 'react';
import { investmentConvictions } from './investmentPerspective';
import { PrinciplesFlow } from './PrinciplesFlow';
import './investment-principles.css';

export function InvestmentPrinciples({ locale }) {
  const zh = locale === 'zh';
  const [active, setActive] = useState(0);
  const hoverLock = useRef(false);
  const root = useRef(null);

  const topics = [
    {
      num: '01',
      code: 'STRUCTURAL CHANGE',
      label: zh ? '把视野放在时代的主线' : 'Structural Change',
      caption: zh ? '沿技术与生产力跃迁曲线定位长期主线' : 'Positioning along enduring productivity inflections',
    },
    {
      num: '02',
      code: 'INDEPENDENT RESEARCH',
      label: zh ? '以独立研究建立信念' : 'Independent Research',
      caption: zh ? '宏观、产业与量化三轴交叉检验假设' : 'Triangulating macro, industry and empirical evidence',
    },
    {
      num: '03',
      code: 'RISK BOUNDARY',
      label: zh ? '区分短期扰动与长期风险' : 'Risk Discipline',
      caption: zh ? '以清晰风险边界过滤噪音与尾部冲击' : 'Filtering market noise inside explicit risk limits',
    },
    {
      num: '04',
      code: 'PRICE & HORIZON',
      label: zh ? '让价格与时间共同参与决策' : 'Price & Time',
      caption: zh ? '围绕现金流与安全边际校准持有期限' : 'Calibrating entry price and holding horizon to value',
    },
    {
      num: '05',
      code: 'ALIGNED CAPITAL',
      label: zh ? '与理解长期价值的人同行' : 'Long-Term Partnership',
      caption: zh ? '以共同的方法论与时间尺度建立深度复利' : 'Enduring alignment on method, risk and horizon',
    },
  ];

  useEffect(() => {
    const items = [...root.current.querySelectorAll('.conviction-list article')];
    let frame;
    const update = () => {
      if (hoverLock.current) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = innerHeight * 0.42;
        let best = 0;
        let distance = Infinity;
        items.forEach((item, index) => {
          const box = item.getBoundingClientRect();
          const delta = Math.abs(box.top + Math.min(box.height / 2, 100) - target);
          if (delta < distance) {
            best = index;
            distance = delta;
          }
        });
        setActive(best);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const current = topics[active] || topics[0];

  return (
    <section className="section investment-principles" ref={root} aria-labelledby="investment-principles-title">
      <div className="wrap conviction-layout">
        <aside className="principles-visual-column">
          <p className="section-kicker eyebrow gold">OUR INVESTMENT PRINCIPLES</p>
          <h2 className="section-title" id="investment-principles-title">
            {zh ? '我们的投资原则' : 'Our Investment Principles'}
          </h2>

          <figure className="principles-plate" data-active={active}>
            <div className="principles-plate-top">
              <span className="principles-plate-index">
                {current.num} <em>/ 05</em>
              </span>
              <span className="principles-plate-code">{current.code}</span>
            </div>

            <div className="principles-plate-stage">
              <PrinciplesFlow mode={active} />
            </div>

            <figcaption className="principles-plate-foot">
              <div className="principles-plate-meta">
                <strong>{current.label}</strong>
                <span>{current.caption}</span>
              </div>
              <div className="principles-plate-dots" role="tablist" aria-label={zh ? '切换投资原则图示' : 'Switch principle visual'}>
                {topics.map((item, idx) => (
                  <button
                    key={item.code}
                    type="button"
                    role="tab"
                    aria-selected={active === idx}
                    aria-label={`${item.num} ${item.label}`}
                    className={active === idx ? 'is-active' : ''}
                    onMouseEnter={() => {
                      hoverLock.current = true;
                      setActive(idx);
                    }}
                    onMouseLeave={() => {
                      hoverLock.current = false;
                    }}
                    onClick={() => setActive(idx)}
                  >
                    {item.num}
                  </button>
                ))}
              </div>
            </figcaption>
          </figure>
        </aside>

        <div className="conviction-list">
          {investmentConvictions.map(([id, titleZh, titleEn, bodyZh, bodyEn], index) => (
            <article
              id={id}
              key={id}
              className={active === index ? 'is-reading' : ''}
              onMouseEnter={() => {
                hoverLock.current = true;
                setActive(index);
              }}
              onMouseLeave={() => {
                hoverLock.current = false;
              }}
            >
              <div>
                <p className="conviction-num">0{index + 1}</p>
                <h3>{zh ? titleZh : titleEn}</h3>
                <p>{zh ? bodyZh : bodyEn}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
