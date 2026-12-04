import { useEffect } from 'react';

const endpoint = 'https://analytics.hengfengcap.com/api/events';
const getId = (storage, key) => {
  let value = storage.getItem(key);
  if (!value) { value = crypto.randomUUID(); storage.setItem(key, value); }
  return value;
};

export function Analytics({ locale }) {
  useEffect(() => {
    if (['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname)) return undefined;
    if (!window.crypto?.randomUUID || navigator.globalPrivacyControl === true) return undefined;
    const visitorId = getId(localStorage, 'hf_visitor');
    const sessionId = getId(sessionStorage, 'hf_session');
    const id = crypto.randomUUID();
    const started = performance.now();
    let maxScroll = 0;
    let sent = false;
    let referrer = '';
    try { const source = new URL(document.referrer); if (source.origin !== location.origin) referrer = source.href; } catch {}
    const payload = extra => JSON.stringify({
      id, visitorId, sessionId, path: `${location.pathname}${location.search}`,
      title: document.title, referrer, locale,
      viewport: `${window.innerWidth}×${window.innerHeight}`, ...extra,
    });
    const send = extra => {
      const body = payload(extra);
      if (navigator.sendBeacon) return navigator.sendBeacon(endpoint, new Blob([body], { type: 'text/plain;charset=UTF-8' }));
      fetch(endpoint, { method: 'POST', mode: 'cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body }).catch(() => {});
      return true;
    };
    const updateScroll = () => {
      const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      maxScroll = Math.max(maxScroll, Math.min(100, Math.round(window.scrollY / total * 100)));
    };
    const finish = () => {
      if (sent) return; sent = true; updateScroll();
      send({ durationMs: Math.round(performance.now() - started), maxScroll });
    };
    const start = () => send({ durationMs: 0, maxScroll: 0 });
    const idle = window.requestIdleCallback ? requestIdleCallback(start, { timeout: 1800 }) : window.setTimeout(start, 500);
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pagehide', finish, { once: true });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') finish(); }, { once: true });
    return () => {
      if (window.cancelIdleCallback) cancelIdleCallback(idle); else clearTimeout(idle);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pagehide', finish);
      finish();
    };
  }, [locale]);
  return null;
}
