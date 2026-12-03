export function initReading() {
  const article = document.querySelector('.views-detail,.research-article');
  const meter = document.querySelector('[data-reading-progress]');
  const links = [...document.querySelectorAll('.hf-toc a')];
  const headings = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  const content = article.querySelector('.views-reading,.article-body');
  let pending = false;
  const update = () => {
    pending = false; const rect = content.getBoundingClientRect();
    const readingLine = Math.min(180, innerHeight * .25);
    const total = Math.max(1, rect.height - innerHeight + readingLine);
    const progress = Math.max(0, Math.min(1, (readingLine - rect.top) / total));
    meter.style.transform = `scaleX(${progress})`;
    meter.parentElement.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
    let active = headings[0]; headings.forEach(heading => { if (heading.getBoundingClientRect().top <= readingLine + 4) active = heading; });
    links.forEach(link => { if (link.hash === `#${active?.id}`) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
  };
  links.forEach(link => link.addEventListener('click', () => {
    const target = document.getElementById(link.hash.slice(1));
    if (target) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
  }));
  const contents = article.querySelector('.hf-toc details');
  article.querySelector('.hf-toc-jump')?.addEventListener('click', () => { contents.open = true; });
  const schedule = () => { if (!pending) { pending = true; requestAnimationFrame(update); } };
  addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule); update();
}
