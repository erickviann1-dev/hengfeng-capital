import React, { useEffect, useRef, useState } from 'react';
import { worldDots } from './worldDots';
import { strategies } from './content';
import './global-research-map.css';

const staticDots = worldDots.map(([x, y]) => `M${x} ${y}h.01`).join('');
const seeds = worldDots.map((_, i) => ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1);
const smooth = (start, end, value) => {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
};

export function GlobalResearchMap({ locale }) {
  const surface = useRef(null);
  const canvas = useRef(null);
  const [activeStat, setActiveStat] = useState(0);
  const zh = locale === 'zh';

  useEffect(() => {
    const host = surface.current, element = canvas.current;
    const ctx = element.getContext('2d');
    if (!ctx) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: 600, y: 260, targetX: 600, targetY: 260, strength: 0, active: false };
    let frame = 0, visible = false, width = 1, height = 1, elapsed = 0, previous = 0;

    // Tight content bounds of worldDots (minX=92, maxX=1130, minY=26, maxY=470) so the map fills the stage cleanly.
    const MAP_MIN_X = 82, MAP_MIN_Y = 18, MAP_W = 1058, MAP_H = 462;

    function paint(time) {
      const scale = Math.min(width / MAP_W, height / MAP_H);
      const offsetX = (width - MAP_W * scale) / 2 - MAP_MIN_X * scale;
      const offsetY = (height - MAP_H * scale) / 2 - MAP_MIN_Y * scale;
      const ratio = Math.min(window.devicePixelRatio || 1, 2.5);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.translate(offsetX, offsetY);
      ctx.scale(scale, scale);
      pointer.x += (pointer.targetX - pointer.x) * .085;
      pointer.y += (pointer.targetY - pointer.y) * .085;
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * .065;

      for (let i = 0; i < worldDots.length; i++) {
        const [x, y] = worldDots[i], seed = seeds[i];
        const phase = ((x * .0065 + y * .009 - time * .52) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        const wave = Math.max(0, Math.sin(phase)) ** 6;
        // Individual clocks avoid a spatially aligned row of pale flipping dots.
        const cycle = (time / (8 + seed * 11) + seeds[(i + 617) % seeds.length]) % 1;
        const pop = cycle > .88 ? Math.sin((cycle - .88) / .12 * Math.PI) ** 2 : 0;
        const turn = cycle > .88 ? Math.PI * 2 * smooth(.88, 1, cycle) : 0;
        const edge = Math.abs(Math.sin(turn));
        const drift = Math.sin(time * .36 + x * .008 + seed * 2) * .3;
        const dx = x - pointer.x, dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - distance / 160) ** 2 * pointer.strength;
        const push = influence * 5 / Math.max(distance, 1);
        const accent = Math.max(wave * (.72 + seed * .28), influence);
        const px = x + dx * push, py = y + dy * push + drift - pop * 1.8;
        // Keep the luminous core refined while scaling proportionally on larger desktop canvases.
        const radius = (width < 520 ? 1.55 + accent * .75 : Math.min(1.32 + accent * .72, 1.75 / scale)) + pop * .24;
        if (accent > .35) {
          ctx.fillStyle = '#bd9248';
          ctx.globalAlpha = (accent - .35) * .14;
          ctx.beginPath();
          ctx.arc(px, py, radius * 1.7, 0, Math.PI * 2);
          ctx.fill();
        }
        // A brief cool edge and pearl face make isolated pale dots turn and lift.
        const faceWidth = Math.max(.15, Math.abs(Math.cos(turn)));
        if (edge > .12) {
          ctx.fillStyle = '#465653';
          ctx.globalAlpha = edge * .64;
          ctx.beginPath();
          ctx.ellipse(px + edge * .7, py + edge * .35, Math.max(.36, radius * faceWidth), radius, -.32, 0, Math.PI * 2);
          ctx.fill();
        }
        const blend = Math.min(1, accent * 1.4);
        const pearl = pop * (1 - blend);
        ctx.fillStyle = `rgb(${Math.round(64 + 94 * blend + 173 * pearl)},${Math.round(68 + 36 * blend + 165 * pearl)},${Math.round(63 - 29 * blend + 161 * pearl)})`;
        ctx.globalAlpha = Math.min(1, .32 + seed * .12 + accent * .65 + pop * .5);
        ctx.beginPath();
        ctx.ellipse(px, py, radius * faceWidth, radius, -.32, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      host.dataset.ready = 'true';
    }

    function tick(now) {
      frame = 0;
      // Cap at 30 fps and preserve elapsed time while off-screen or in a hidden tab.
      if (!previous || now - previous >= 32) {
        elapsed += previous ? Math.min(now - previous, 80) / 1000 : 0;
        previous = now;
        paint(elapsed);
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      if (visible && !document.hidden && !reducedMotion.matches) frame = requestAnimationFrame(tick);
      else paint(reducedMotion.matches ? 0 : elapsed);
    }

    function resize() {
      const rect = host.getBoundingClientRect();
      width = rect.width; height = rect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2.5);
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      paint(reducedMotion.matches ? 0 : elapsed);
    }

    function move(event) {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
      const rect = host.getBoundingClientRect(), scale = Math.min(width / MAP_W, height / MAP_H);
      pointer.targetX = (event.clientX - rect.left - (width - MAP_W * scale) / 2) / scale + MAP_MIN_X;
      pointer.targetY = (event.clientY - rect.top - (height - MAP_H * scale) / 2) / scale + MAP_MIN_Y;
      pointer.active = true;
    }
    const leave = () => { pointer.active = false; };
    const sizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: .05 });
    sizeObserver.observe(host);
    visibilityObserver.observe(host);
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', sync);
    host.addEventListener('pointermove', move, { passive: true });
    host.addEventListener('pointerleave', leave);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect(); visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reducedMotion.removeEventListener('change', sync);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      delete host.dataset.ready;
    };
  }, []);

  useEffect(() => {
    const host = surface.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false, interval;
    const sync = () => {
      clearInterval(interval);
      if (visible && !document.hidden && !motion.matches) interval = setInterval(() => setActiveStat(value => (value + 1) % 4), 2000);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: .15 });
    observer.observe(host);
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    return () => { clearInterval(interval); observer.disconnect(); document.removeEventListener('visibilitychange', sync); motion.removeEventListener('change', sync); };
  }, []);

  const statistics = [
    [zh ? '研究驱动' : 'Research-Driven', zh ? '宏观逻辑与量化实证' : 'MACRO & EMPIRICAL EVIDENCE', '', '', 'research'],
    [zh ? '多策略协同' : 'Multi-Strategy', zh ? '跨资产与跨市场配置' : 'CROSS-ASSET ALLOCATION', '', '', 'research'],
    [zh ? '风险为先' : 'Risk-First', zh ? '独立预算与回撤纪律' : 'RISK BUDGETS & DISCIPLINE', '', '', 'research'],
    [zh ? '长期视野' : 'Long-Term', zh ? '审慎资本管理' : 'PRUDENT CAPITAL MANAGEMENT', '', '', 'research'],
  ];

  return <figure id="global-research-map" className="global-research-map">
    <figcaption className="research-map-heading"><span>{zh ? '全球研究视野' : 'GLOBAL RESEARCH PERSPECTIVE'}</span><span aria-hidden="true">HENGFENG CAPITAL</span></figcaption>
    <div className="research-map-body">
      <dl className="research-map-stats">
        {statistics.map(([value, label, suffix, unit, variant], index) => <div className={`research-map-stat${index === activeStat ? ' is-active' : ''}${variant === 'research' ? ' is-research' : ''}`} key={label}>
          <dt>{label}</dt><dd>{value}{unit && <span className="research-map-stat-unit">{unit}</span>}{suffix && <sup>{suffix}</sup>}</dd>
        </div>)}
      </dl>
      <div className="research-map-surface" ref={surface} role="img" aria-label={zh ? '点阵世界地图，金色光缓慢流动，浅色点独立翻动。' : 'A dotted world map with flowing bronze light and individually turning pale dots.'}>
        <svg className="research-map-fallback" viewBox="82 18 1058 462" aria-hidden="true"><path d={staticDots} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>
        <canvas ref={canvas} aria-hidden="true"/>
      </div>
    </div>
    <div className="research-map-themes" aria-hidden="true">
      <span>{zh ? '经济周期' : 'ECONOMIC CYCLES'}</span><span>{zh ? '资本流动' : 'CAPITAL FLOWS'}</span><span>{zh ? '跨资产定价' : 'CROSS-ASSET PRICING'}</span>
    </div>
  </figure>;
}
