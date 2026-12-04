// Keep local files available as the default and as a one-time CDN fallback.
export function heroMedia(baseUrl = '') {
  const base = baseUrl.trim();
  let prefix = '';
  if (base) {
    const url = new URL(base);
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
      throw new Error('VITE_MEDIA_BASE_URL must be an HTTPS URL without credentials, query, or fragment.');
    }
    prefix = url.href.replace(/\/$/, '');
  }
  const result = {};
  for (const device of ['desktop', 'mobile']) {
    const local = `/assets/video/hengfeng-${device}-loop-v4.mp4`;
    result[device] = { local, preferred: prefix ? prefix + local : local };
  }
  return result;
}

export function localHeroFallback(source, media) {
  return Object.values(media).find(item => item.preferred === source && item.preferred !== item.local)?.local ?? null;
}
