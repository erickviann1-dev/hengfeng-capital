export function initReading() {
  const article = document.querySelector('.views-detail,.research-article');
  const meter = document.querySelector('[data-reading-progress]');
  const headings = [...article.querySelectorAll('h2[id]')];
  const links = [...document.querySelectorAll('.hf-toc a')];
  let pending = false;
  const update = () => {
    pending = false; const rect = article.getBoundingClientRect();
    const total = Math.max(1, rect.height - innerHeight);
    const progress = Math.max(0, Math.min(1, -rect.top / total));
    meter.style.transform = `scaleX(${progress})`;
    meter.parentElement.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
    let active = headings[0]; headings.forEach(heading => { if (heading.getBoundingClientRect().top <= 180) active = heading; });
    links.forEach(link => { if (link.hash === `#${active?.id}`) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
  };
  const schedule = () => { if (!pending) { pending = true; requestAnimationFrame(update); } };
  addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule); update();
}
