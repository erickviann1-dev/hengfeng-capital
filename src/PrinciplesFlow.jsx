import React, { useEffect, useId, useRef } from 'react';

const strands = Array.from({ length: 34 }, (_, index) => index);

export function PrinciplesFlow({ mode }) {
  const id = useId();
  const root = useRef(null), target = useRef(mode), redraw = useRef(null);
  useEffect(() => { target.current = mode; redraw.current?.(); }, [mode]);
  useEffect(() => {
    const svg = root.current;
    const paths = [...svg.querySelectorAll('path')];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, visible = false, elapsed = 0, previous = 0, current = target.current;
    function draw(time) {
      current += (target.current - current) * .025;
      paths.forEach((path, index) => {
        const v = (index / 33 - .5) * 2;
        const points = Array.from({ length: 65 }, (_, step) => {
          const u = step / 64;
          const phase = u * 5.9 - time * .19 + current * .22;
          const fold = u * 5.1 + time * .13 + current * .31;
          const x = 25 + u * 450 + v * 14 * Math.sin(fold);
          const y = 185 + 65 * Math.sin(phase) + v * 51 * Math.cos(fold) + v * v * 11 * Math.sin(u * 3.8 + time * .09);
          return `${x.toFixed(2)},${y.toFixed(2)}`;
        });
        path.setAttribute('d', 'M' + points.join(' L'));
      });
    }
    function tick(now) {
      if (!previous || now - previous >= 32) {
        elapsed += previous ? Math.min(now - previous, 80) / 1000 : 0;
        previous = now; draw(elapsed);
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame); previous = 0;
      if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(tick);
      else { current = target.current; draw(reduced.matches ? 0 : elapsed); }
    }
    redraw.current = () => { if (reduced.matches) { current = target.current; draw(0); } };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(svg);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    draw(0);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); document.removeEventListener('visibilitychange', sync); reduced.removeEventListener('change', sync); redraw.current = null; };
  }, []);
  return <svg className="principles-flow" ref={root} viewBox="0 0 500 380" fill="none" aria-hidden="true">
    <defs><linearGradient id={`ribbon-${id}`} x1="20" y1="170" x2="480" y2="210" gradientUnits="userSpaceOnUse"><stop stopColor="#768074" stopOpacity="0"/><stop offset=".17" stopColor="#6c766a" stopOpacity=".46"/><stop offset=".42" stopColor="#495248" stopOpacity=".83"/><stop offset=".66" stopColor="#a78950" stopOpacity=".88"/><stop offset=".85" stopColor="#b7a077" stopOpacity=".58"/><stop offset="1" stopColor="#a78950" stopOpacity="0"/></linearGradient></defs>
    {strands.map(index => <path key={index} d="M25 190 L475 190" stroke={`url(#ribbon-${id})`} strokeWidth={index % 7 === 0 ? 1.12 : .7} opacity={.55 + Math.sin(index * .6) * .18}/>)}
  </svg>;
}
