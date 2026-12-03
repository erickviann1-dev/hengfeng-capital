export function initMedia() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)'), mobile = matchMedia('(max-width:700px), (pointer:coarse)');
  const connection = navigator.connection;
  document.querySelectorAll('[data-video-desktop]').forEach(host => {
    let video, visible = false, denied = false;
    const remove = () => { if (video) { video.pause(); video.removeAttribute('src'); video.load(); video.remove(); video = null; } host.classList.remove('is-playing'); };
    const sync = () => {
      if (reduced.matches || connection?.saveData || denied) { remove(); return; }
      if (!visible || document.hidden) { video?.pause(); return; }
      const slow = ['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
      const source = mobile.matches || slow ? host.dataset.videoMobile : host.dataset.videoDesktop;
      if (video && video.getAttribute('src') !== source) remove();
      if (!video) {
        video = document.createElement('video'); video.muted = true; video.defaultMuted = true;
        video.autoplay = true; video.loop = true; video.playsInline = true; video.preload = 'auto';
        video.disablePictureInPicture = true; video.disableRemotePlayback = true;
        video.tabIndex = -1; video.setAttribute('aria-hidden', 'true');
        video.className = host.classList.contains('hero-media') ? 'hero-video is-current' : 'views-film-video';
        video.addEventListener('playing', () => { video?.classList.add('is-ready'); host.classList.add('is-playing'); });
        video.addEventListener('error', () => { denied = true; remove(); });
        host.append(video); video.src = source;
      }
      video.play().catch(error => { if (error.name !== 'AbortError') { denied = true; remove(); } });
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { rootMargin: '100px' });
    observer.observe(host); reduced.addEventListener('change', sync); mobile.addEventListener('change', sync);
    connection?.addEventListener?.('change', sync); document.addEventListener('visibilitychange', sync);
  });
}
