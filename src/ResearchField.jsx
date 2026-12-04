import React, { useEffect, useId, useRef, useState } from 'react';
import './research-field.css';

const waves = (offset, amplitude, frequency, slope = 0) => 'M' + Array.from({ length: 51 }, (_, index) => {
  const x = 28 + index * 8;
  return `${x},${160 + offset + Math.sin(index * frequency) * amplitude + (index - 25) * slope}`;
}).join(' L');
const forms = [
  [waves(-45, 18, .14, -.45), waves(0, 25, .12, -.45), waves(45, 17, .14, -.45)],
  ['M32 55 Q145 58 230 160 T428 265', 'M32 160 Q136 235 230 160 T428 160', 'M32 265 Q145 262 230 160 T428 55'],
  ['M230 45 A115 115 0 1 1 229.9 45', 'M230 78 A82 82 0 1 1 229.9 78', 'M230 112 A48 48 0 1 1 229.9 112'],
  [waves(0, 48, .13), waves(0, 48, .13 + .018), 'M28 160 L428 160'],
  [waves(-5, 56, .12), waves(5, -56, .12), 'M65 68 Q230 252 395 68'],
];

export function ResearchField({ mode = 0, className = '' }) {
  const id = useId();
  const root = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={root} className={`research-field ${className}`} data-visible={visible} aria-hidden="true">
    <svg viewBox="0 0 460 320" fill="none">
      <defs><pattern id={`field-${id}`} width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r=".9" fill="currentColor"/></pattern></defs>
      <rect x="18" y="18" width="424" height="284" fill={`url(#field-${id})`} className="research-field-grid"/>
      {forms.map((paths, index) => <g className={`research-field-form${index === mode ? ' is-active' : ''}`} key={index}>
        {paths.map((path, line) => <g key={line}>
          <path d={path} className="research-field-track"/>
          <path d={path} pathLength="100" className="research-field-flow" style={{ animationDelay: `${line * -3.5}s`, animationDuration: `${12 + line * 3}s` }}/>
        </g>)}
        <circle className="research-field-node" cx={index === 0 ? 326 : 230} cy={index === 0 ? 130 : 160} r="4"/>
        <circle className="research-field-halo" cx={index === 0 ? 326 : 230} cy={index === 0 ? 130 : 160} r="13"/>
      </g>)}
    </svg>
  </div>;
}
