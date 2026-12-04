import React, { useEffect, useRef, useState } from 'react';
import './views-film.css';

const poster = '/assets/views-originals-poster-v3.webp';

export function ViewsFilm() {
  const container = useRef(null);
  const video = useRef(null);
  const [source, setSource] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const compact = matchMedia('(max-width: 700px)');
    const connection = navigator.connection;
    const selectSource = () => {
      const slow = ['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
      setSource(reduced.matches || connection?.saveData ? null : `/assets/video/views-originals-${compact.matches || slow ? 'mobile' : 'loop'}-v5.mp4`);
      setPlaying(false);
    };
    selectSource();
    reduced.addEventListener('change', selectSource);
    compact.addEventListener('change', selectSource);
    connection?.addEventListener?.('change', selectSource);
    return () => {
      reduced.removeEventListener('change', selectSource);
      compact.removeEventListener('change', selectSource);
      connection?.removeEventListener?.('change', selectSource);
    };
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element || !source || blocked) return;
    let near = false;
    let disposed = false;
    element.muted = true;
    element.defaultMuted = true;
    element.defaultPlaybackRate = 1;
    element.playbackRate = 1;
    const update = () => {
      if (near && !document.hidden) {
        element.play()?.catch(error => {
          // A decorative film always falls back to its still image when autoplay is denied.
          if (!disposed && error.name !== 'AbortError') setBlocked(true);
        });
      } else {
        element.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      update();
    }, { rootMargin: '150px' });
    observer.observe(container.current);
    document.addEventListener('visibilitychange', update);
    element.addEventListener('loadeddata', update);
    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      element.removeEventListener('loadeddata', update);
      element.pause();
    };
  }, [source, blocked]);

  return <div className={`views-film${playing && !blocked ? ' is-playing' : ''}`} ref={container} aria-hidden="true">
    <img className="views-film-poster" src={poster} alt="" width="1920" height="1080" decoding="async"/>
    {source && !blocked && <video ref={video} key={source} className="views-film-video" src={source} poster={poster} autoPlay muted playsInline loop preload="auto" disablePictureInPicture disableRemotePlayback tabIndex={-1} onPlaying={() => setPlaying(true)} onError={() => setBlocked(true)}/>}
  </div>;
}
