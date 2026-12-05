import React, { useEffect, useRef } from 'react';

/*
 * Five distinct 3D mathematical sculptures rendered on a high-DPI obsidian canvas.
 * Points smoothly morph via cubic interpolation whenever `mode` (0..4) changes.
 *   0: Structural Change     — S-curve productivity manifold & vector flow
 *   1: Independent Research  — Tri-axial geodesic astrolabe (Macro / Industry / Quant)
 *   2: Risk Assessment       — Concentric risk boundary separating outer noise from core discipline
 *   3: Price & Time          — Intrinsic compounding axis with orbiting price trajectory
 *   4: Long-Term Partnership — Coherent phase-locked architectural lattice
 */
const COUNT = 420;

function seeded(i, salt) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function buildTargets() {
  const states = Array.from({ length: 5 }, () => new Float32Array(COUNT * 3));
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < COUNT; i++) {
    const t = i / (COUNT - 1);
    const r1 = seeded(i, 1);
    const r2 = seeded(i, 2);
    const r3 = seeded(i, 3);

    // Mode 0: Structural Change — architectural undulating S-curve surface ribbon
    {
      const cols = 30;
      const rows = Math.ceil(COUNT / cols);
      const col = i % cols;
      const row = Math.floor(i / cols);
      const u = (col / (cols - 1)) * 2 - 1; // -1..1
      const v = (row / (rows - 1)) * 2 - 1; // -1..1
      const sCurve = Math.tanh(u * 2.15) * 0.62;
      const wave = Math.sin(u * 2.6 + v * 1.4) * 0.14;
      states[0][i * 3] = u * 1.18;
      states[0][i * 3 + 1] = -(sCurve + wave) + v * 0.18;
      states[0][i * 3 + 2] = v * 0.72 + Math.cos(u * 2.1) * 0.18;
    }

    // Mode 1: Independent Research — 3 orthogonal geodesic rings + Fibonacci core sphere
    {
      if (i < 240) {
        const y = 1 - (i / 239) * 2;
        const rad = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = golden * i;
        const R = 0.78;
        states[1][i * 3] = Math.cos(theta) * rad * R;
        states[1][i * 3 + 1] = y * R;
        states[1][i * 3 + 2] = Math.sin(theta) * rad * R;
      } else {
        const ringIdx = (i - 240) % 3;
        const k = Math.floor((i - 240) / 3);
        const angle = (k / 60) * Math.PI * 2;
        const R = 1.04;
        if (ringIdx === 0) {
          states[1][i * 3] = Math.cos(angle) * R;
          states[1][i * 3 + 1] = Math.sin(angle) * R * 0.96;
          states[1][i * 3 + 2] = 0;
        } else if (ringIdx === 1) {
          states[1][i * 3] = Math.cos(angle) * R;
          states[1][i * 3 + 1] = 0;
          states[1][i * 3 + 2] = Math.sin(angle) * R;
        } else {
          states[1][i * 3] = 0;
          states[1][i * 3 + 1] = Math.cos(angle) * R;
          states[1][i * 3 + 2] = Math.sin(angle) * R;
        }
      }
    }

    // Mode 2: Risk Assessment — disciplined inner boundary ring + filtered outer perturbations
    {
      if (i < 160) {
        const a = (i / 160) * Math.PI * 2;
        const R = 0.74;
        states[2][i * 3] = Math.cos(a) * R;
        states[2][i * 3 + 1] = Math.sin(a) * R;
        states[2][i * 3 + 2] = Math.sin(a * 3) * 0.06;
      } else if (i < 300) {
        const j = i - 160;
        const ring = j % 4;
        const a = (j / 140) * Math.PI * 2 * 3;
        const R = 0.18 + ring * 0.14;
        states[2][i * 3] = Math.cos(a) * R;
        states[2][i * 3 + 1] = Math.sin(a) * R;
        states[2][i * 3 + 2] = (ring - 1.5) * 0.08;
      } else {
        const a = r1 * Math.PI * 2;
        const R = 0.94 + r2 * 0.34;
        states[2][i * 3] = Math.cos(a) * R;
        states[2][i * 3 + 1] = Math.sin(a) * R * 0.88;
        states[2][i * 3 + 2] = (r3 - 0.5) * 0.55;
      }
    }

    // Mode 3: Price & Time — compounding axis + decaying harmonic price orbit converging to value
    {
      const x = t * 2.3 - 1.15;
      const trendY = -Math.pow(t, 1.35) * 0.72 + 0.36;
      if (i % 4 === 0) {
        states[3][i * 3] = x;
        states[3][i * 3 + 1] = trendY;
        states[3][i * 3 + 2] = 0;
      } else {
        const strand = i % 3;
        const amp = (0.58 * (1 - t * 0.72)) * (0.65 + strand * 0.22);
        const freq = t * Math.PI * 5.2 + strand * (Math.PI * 2 / 3);
        states[3][i * 3] = x;
        states[3][i * 3 + 1] = trendY + Math.sin(freq) * amp;
        states[3][i * 3 + 2] = Math.cos(freq) * amp;
      }
    }

    // Mode 4: Long-Term Partnership — serene coherent 3D architectural lattice
    {
      const nx = 10, ny = 7, nz = 6;
      const ix = i % nx;
      const iy = Math.floor(i / nx) % ny;
      const iz = Math.floor(i / (nx * ny)) % nz;
      states[4][i * 3] = (ix / (nx - 1) - 0.5) * 1.9;
      states[4][i * 3 + 1] = (iy / (ny - 1) - 0.5) * 1.28;
      states[4][i * 3 + 2] = (iz / (nz - 1) - 0.5) * 1.05;
    }
  }
  return states;
}

const TARGETS = buildTargets();

export function PrinciplesFlow({ mode }) {
  const canvasRef = useRef(null);
  const modeRef = useRef(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pos = new Float32Array(TARGETS[modeRef.current]);
    let width = 460;
    let height = 380;
    let raf = 0;
    let visible = true;
    let elapsed = 0;
    let prev = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(220, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function render(time) {
      const target = TARGETS[modeRef.current] || TARGETS[0];
      const lerp = reduced.matches ? 1 : 0.065;
      for (let i = 0; i < pos.length; i++) {
        pos[i] += (target[i] - pos[i]) * lerp;
      }

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural calibration hairlines & radial vignette
      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.35;

      const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 1.45);
      glow.addColorStop(0, 'rgba(196, 165, 114, 0.11)');
      glow.addColorStop(0.55, 'rgba(196, 165, 114, 0.03)');
      glow.addColorStop(1, 'rgba(20, 22, 21, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Faint hairline crosshairs & calibration circle
      ctx.strokeStyle = 'rgba(203, 181, 141, 0.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(24, cy);
      ctx.lineTo(width - 24, cy);
      ctx.moveTo(cx, 24);
      ctx.lineTo(cx, height - 24);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.06, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(203, 181, 141, 0.13)';
      ctx.stroke();

      // Gentle 3D rotation
      const rotY = time * 0.24 + modeRef.current * 0.38;
      const rotX = 0.24 + Math.sin(time * 0.16) * 0.12;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      const projected = new Array(COUNT);
      for (let i = 0; i < COUNT; i++) {
        const ox = pos[i * 3];
        const oy = pos[i * 3 + 1];
        const oz = pos[i * 3 + 2];

        // Subtle breathing harmonic motion
        const breath = reduced.matches ? 0 : Math.sin(time * 0.9 + i * 0.09) * 0.022;
        const x1 = ox * cosY - oz * sinY;
        const z1 = ox * sinY + oz * cosY;
        const y2 = (oy + breath) * cosX - z1 * sinX;
        const z2 = (oy + breath) * sinX + z1 * cosX;

        const perspective = 3.2 / (3.2 - z2);
        const sx = cx + x1 * scale * perspective;
        const sy = cy + y2 * scale * perspective;
        projected[i] = { sx, sy, z: z2, p: perspective, i };
      }

      // Precision connecting filaments for structural depth
      ctx.lineWidth = 0.7;
      for (let i = 0; i < COUNT - 1; i++) {
        const a = projected[i];
        const b = projected[i + 1];
        const dx = a.sx - b.sx;
        const dy = a.sy - b.sy;
        const d2 = dx * dx + dy * dy;
        if (d2 < 680) {
          const depthAlpha = Math.max(0.03, Math.min(0.24, (a.z + 1.4) * 0.11));
          ctx.strokeStyle = i % 5 === 0
            ? `rgba(209, 179, 126, ${depthAlpha.toFixed(3)})`
            : `rgba(229, 224, 212, ${(depthAlpha * 0.55).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }

      // Draw back-to-front sorted luminous nodes
      projected.sort((a, b) => a.z - b.z);
      for (let k = 0; k < COUNT; k++) {
        const pt = projected[k];
        const normDepth = Math.max(0, Math.min(1, (pt.z + 1.25) / 2.5));
        const isGold = pt.i % 6 === 0 || (modeRef.current === 2 && pt.i < 160);
        const r = (0.95 + normDepth * 1.45) * (isGold ? 1.18 : 1);
        const alpha = 0.18 + normDepth * 0.78;

        if (isGold && normDepth > 0.58) {
          ctx.fillStyle = `rgba(209, 179, 126, ${(alpha * 0.22).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, r * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = isGold
          ? `rgba(214, 185, 134, ${alpha.toFixed(3)})`
          : `rgba(238, 234, 224, ${(alpha * 0.84).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function tick(now) {
      raf = 0;
      if (!prev || now - prev >= 24) {
        elapsed += prev ? Math.min(now - prev, 64) / 1000 : 0;
        prev = now;
        render(elapsed);
      }
      if (visible && !document.hidden && !reduced.matches) {
        raf = requestAnimationFrame(tick);
      }
    }

    function sync() {
      cancelAnimationFrame(raf);
      raf = 0;
      prev = 0;
      if (visible && !document.hidden && !reduced.matches) {
        raf = requestAnimationFrame(tick);
      } else {
        render(elapsed);
      }
    }

    const ro = new ResizeObserver(() => {
      resize();
      render(elapsed);
    });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.05 });

    ro.observe(canvas);
    io.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    resize();
    sync();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
    };
  }, []);

  return <canvas className="principles-flow-canvas" ref={canvasRef} aria-hidden="true" />;
}
