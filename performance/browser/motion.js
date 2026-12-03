
export function initMotion() {
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.research-map-surface').forEach(host=>{
 const worldDots=[...host.querySelector('path').getAttribute('d').matchAll(/M([\d.]+) ([\d.]+)h/g)].map(m=>[+m[1],+m[2]]);
 const seeds=worldDots.map((_,i)=>((Math.sin(i*12.9898)*43758.5453)%1+1)%1);
 const smooth=(start,end,value)=>{const t=Math.max(0,Math.min(1,(value-start)/(end-start)));return t*t*(3-2*t)};
 const surface={current:host},canvas={current:host.querySelector('canvas')};
 (function(){
    const host = surface.current, element = canvas.current;
    const ctx = element.getContext('2d');
    if (!ctx) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: 600, y: 260, targetX: 600, targetY: 260, strength: 0, active: false };
    let frame = 0, visible = false, width = 1, height = 1, elapsed = 0, previous = 0;

    function paint(time) {
      const scale = Math.min(width / 1200, height / 520);
      const offsetX = (width - 1200 * scale) / 2, offsetY = (height - 520 * scale) / 2;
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
        // Keep the luminous core fine at desktop scale; a larger viewport must not turn it into a blob.
        const radius = (width < 520 ? 1.5 + accent * .75 : Math.min(1.15 + accent * .65, 1.5 / scale)) + pop * .22;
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
      if (!previous || now - previous >= 64) {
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
      const rect = host.getBoundingClientRect(), scale = Math.min(width / 1200, height / 520);
      pointer.targetX = (event.clientX - rect.left - (width - 1200 * scale) / 2) / scale;
      pointer.targetY = (event.clientY - rect.top - (height - 520 * scale) / 2) / scale;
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
    };})();
 const stats=[...host.closest('.global-research-map').querySelectorAll('.research-map-stat')];let index=0, timer;
 const observer=new IntersectionObserver(([entry])=>{clearInterval(timer);if(entry.isIntersecting&&!document.hidden&&!reduced.matches)timer=setInterval(()=>{index=(index+1)%stats.length;stats.forEach((s,i)=>s.classList.toggle('is-active',i===index))},2000)});observer.observe(host);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInterval(timer)});
});
document.querySelectorAll('.principles-flow').forEach(svg=>{
 const root={current:svg},target={current:0},redraw={current:null};
 (function(){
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
      if (!previous || now - previous >= 64) {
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
    return () => { cancelAnimationFrame(frame); observer.disconnect(); document.removeEventListener('visibilitychange', sync); reduced.removeEventListener('change', sync); redraw.current = null; };})();
 const section=svg.closest('.investment-principles');let pending=false;
 const sync=()=>{pending=false;const items=[...section.querySelectorAll('.conviction-list article')];let best=0,distance=Infinity;items.forEach((item,i)=>{const r=item.getBoundingClientRect(),d=Math.abs(r.top+Math.min(r.height/2,100)-innerHeight*.4);if(d<distance){best=i;distance=d}});target.current=best;redraw.current?.();items.forEach((item,i)=>item.classList.toggle('is-reading',i===best));const figure=svg.closest('figure');figure.dataset.active=best;const caption=figure.querySelector('figcaption span');if(caption)caption.textContent=items[best]?.querySelector('h3')?.textContent||caption.textContent};
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(sync)}},{passive:true});sync();
});
document.querySelectorAll('.research-field,.home-culture-scene').forEach(element=>{
 let visible=false;const sync=()=>{element.dataset.visible=String(visible&&!document.hidden&&!reduced.matches);element.closest('.home-culture')?.classList.toggle('is-moving',visible&&!document.hidden&&!reduced.matches)};
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(element);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
});
}