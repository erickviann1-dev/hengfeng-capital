const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const zh = document.documentElement.lang.startsWith('zh');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const header = $('header.header'), nav = $('#main-navigation'), toggle = $('.menu-toggle');
function syncHeader() {
  header?.classList.toggle('scrolled', scrollY > 90);
  $('.back-top')?.toggleAttribute('hidden', scrollY <= 700);
}
function closeGroups() {
  $$('.nav-trigger').forEach(button => {
    button.setAttribute('aria-expanded', 'false');
    button.closest('.nav-group').classList.remove('is-open');
    document.getElementById(button.getAttribute('aria-controls')).hidden = true;
  });
}
function syncMenu() {
  const open = nav?.classList.contains('open') || !!$('.nav-group.is-open');
  header?.classList.toggle('menu-is-open', open);
}
function closeMenus() {
  closeGroups(); nav?.classList.remove('open'); toggle?.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', zh ? '打开菜单' : 'Open menu'); syncMenu();
}
toggle?.addEventListener('click', () => {
  const open = !nav.classList.contains('open'); closeGroups();
  nav.classList.toggle('open', open); toggle.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? (zh ? '关闭菜单' : 'Close menu') : (zh ? '打开菜单' : 'Open menu'));
  syncMenu();
});
$$('.nav-trigger').forEach(button => button.addEventListener('click', () => {
  const open = button.getAttribute('aria-expanded') !== 'true'; closeGroups();
  button.setAttribute('aria-expanded', String(open)); button.closest('.nav-group').classList.toggle('is-open', open);
  document.getElementById(button.getAttribute('aria-controls')).hidden = !open; syncMenu();
}));
nav?.addEventListener('click', event => { if (event.target.closest('a')) closeMenus(); });
document.addEventListener('pointerdown', event => { if (!header?.contains(event.target)) closeMenus(); });
document.addEventListener('focusin', event => { if (!header?.contains(event.target)) closeMenus(); });
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const trigger = $('.nav-trigger[aria-expanded="true"]');
  if (trigger) { closeGroups(); syncMenu(); trigger.focus(); }
  else if (nav?.classList.contains('open')) { closeMenus(); toggle.focus(); }
});
window.addEventListener('resize', () => { if (innerWidth > 800) closeMenus(); });
window.addEventListener('scroll', syncHeader, { passive: true }); syncHeader();

$$('.home-culture-values article').forEach(article => {
  const select = () => $$('.home-culture-values article').forEach(item => {
    const active = item === article; item.classList.toggle('is-active', active);
    $('button', item).setAttribute('aria-expanded', String(active));
    $('.home-culture-plus', item).textContent = active ? '−' : '+';
    $('.home-culture-detail', item).hidden = !active;
  });
  article.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') select(); });
  $('button', article).addEventListener('click', select); $('button', article).addEventListener('focus', select);
});
$$('.research-rail-controls button').forEach((button, index) => button.addEventListener('click', () => {
  $('.research-ledger')?.scrollBy({ left: (index ? 1 : -1) * $('.research-ledger').clientWidth * .8, behavior: reduced.matches ? 'instant' : 'smooth' });
}));
$$('.views-filters button').forEach((button, index, buttons) => button.addEventListener('click', () => {
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  $$('.view-card').forEach(card => { card.hidden = index !== 0 && $('.eyebrow', card)?.textContent.trim() !== button.textContent.trim(); });
}));
$$('.investment-process-nav button').forEach((button, index, buttons) => button.addEventListener('click', () => {
  const template = document.getElementById(`hf-process-${index}`); if (!template) return;
  $('#investment-process-panel').replaceWith(template.content.cloneNode(true));
  buttons.forEach(item => item.setAttribute('aria-expanded', String(item === button)));
  $$('.research-field').forEach(item => item.dataset.visible = 'true');
}));

if (__HF_EXPERIENCE__) {
const copyTimers = new WeakMap();
$$('[data-copy-email]').forEach(button => button.addEventListener('click', async () => {
  const value = button.dataset.copyEmail, control = button.closest('.hf-email-control');
  const status = $('[data-copy-status]', control);
  clearTimeout(copyTimers.get(button));
  let copied = false;
  try { await navigator.clipboard.writeText(value); copied = true; } catch {
    const focused = document.activeElement;
    const input = document.createElement('textarea'); input.value = value; input.setAttribute('readonly', '');
    input.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.append(input);
    input.focus({ preventScroll: true }); input.select();
    try { copied = document.execCommand('copy'); } catch {} input.remove(); focused?.focus({ preventScroll: true });
  }
  control.dataset.copyState = copied ? 'copied' : 'failed';
  button.setAttribute('aria-label', copied ? (zh ? '邮箱已复制' : 'Email copied') : (zh ? '复制邮箱 ' : 'Copy email ') + value);
  if (status) status.textContent = copied ? (zh ? '已复制' : 'Copied') : (zh ? '请选择邮箱地址后复制' : 'Select the email address to copy');
  copyTimers.set(button, setTimeout(() => {
    delete control.dataset.copyState; if (status) status.textContent = '';
    button.setAttribute('aria-label', (zh ? '复制邮箱 ' : 'Copy email ') + value);
  }, copied ? 2200 : 5000));
}));
$$('[data-print-report]').forEach(button => button.addEventListener('click', () => window.print()));
if ($('[data-reading-progress]')) import('./reading.js').then(module => module.initReading());
}
if ($('[data-video-desktop]')) import('./media.js').then(module => module.initMedia());
const form = $('.contact-form');
form?.addEventListener('submit', async event => {
  event.preventDefault(); const module = await import('./contact.js'); module.submitContact(form);
});
$('.legal-buttons button')?.addEventListener('click', async () => {
  const module = await import('./privacy.js'); module.openPrivacy(zh);
});
const enhanced = $$('.research-map-surface,.principles-flow,.research-field,.home-culture-scene');
if (enhanced.length) {
  let started = false;
  const observer = new IntersectionObserver(entries => {
    if (!started && entries.some(entry => entry.isIntersecting)) {
      started = true; observer.disconnect(); import('./motion.js').then(module => module.initMotion());
    }
  }, { rootMargin: '150px' }); enhanced.forEach(item => observer.observe(item));
}
if (location.protocol !== 'file:' && !['localhost', '127.0.0.1'].includes(location.hostname)) {
  const load = () => import('./analytics.js').then(module => module.initAnalytics(zh ? 'zh' : 'en'));
  if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 2500 }); else setTimeout(load, 1500);
}
document.addEventListener('contextmenu', event => { if (event.target.closest('img,video')) event.preventDefault(); });
document.addEventListener('dragstart', event => { if (event.target.closest('img,video')) event.preventDefault(); });
