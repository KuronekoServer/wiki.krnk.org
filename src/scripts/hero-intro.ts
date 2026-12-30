// krnk.org hero playback with the Wiki's local video sources.
import { onPageLoad } from './page-lifecycle';

onPageLoad((signal) => {
  const disposers: (() => void)[] = [];

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll<HTMLElement>('[data-hero-intro]').forEach((background) => {
    const video = background.querySelector<HTMLVideoElement>('video');
    const image = background.querySelector<HTMLImageElement>('img');
    const hero = background.closest<HTMLElement>('.wiki-hero');
    if (!video || !image || !hero || !('IntersectionObserver' in window)) return;

    let visible = false;
    let pageHidden = false;
    let completed = background.dataset.introState === 'complete';
    let fading = false;
    let frame = 0;
    let stillReady = false;
    const fadeDuration = 1;
    const endPadding = 0.2;
    void image
      .decode()
      .then(() => {
        stillReady = true;
      })
      .catch(() => {});
    const active = () => visible && !document.hidden && !pageHidden && !reduced.matches;
    const pause = () => {
      video.pause();
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const settle = async () => {
      if (completed) return;
      completed = true;
      pause();
      await image.decode().catch(() => {});
      video.style.transition = '';
      video.style.opacity = '';
      background.dataset.introState = reduced.matches ? 'static' : 'complete';
      observer.disconnect();
    };
    const fadeEnding = () => {
      frame = 0;
      if (!active() || completed || video.paused) return;
      if (stillReady && Number.isFinite(video.duration) && video.duration > 0) {
        const remaining = (video.duration - video.currentTime) / video.playbackRate;
        const progress = Math.max(
          0,
          Math.min(1, (fadeDuration + endPadding - remaining) / fadeDuration)
        );
        if (fading || progress > 0) {
          fading = true;
          // Fade moving frames into the decoded still before playback ends.
          // Media time also keeps the blend frozen while the hero is offscreen.
          video.style.transition = 'none';
          video.style.opacity = String((1 + Math.cos(Math.PI * progress)) / 2);
          background.dataset.introState = progress >= 1 ? 'complete' : 'fading';
        }
      }
      frame = requestAnimationFrame(fadeEnding);
    };
    const update = () => {
      if (completed) return;
      if (!active()) {
        pause();
        if (reduced.matches) background.dataset.introState = 'static';
        return;
      }
      if (!video.hasAttribute('src')) {
        video.muted = true;
        video.defaultPlaybackRate = 0.5;
        video.playbackRate = 0.5;
        video.src =
          (matchMedia('(max-width: 800px)').matches
            ? video.dataset.mobileSrc
            : video.dataset.src) ?? '';
      }
      void video.play().catch((error: unknown) => {
        // Pausing while playback starts can reject with AbortError.
        if (!(error instanceof DOMException && error.name === 'AbortError')) void settle();
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(hero);
    video.addEventListener(
      'playing',
      () => {
        if (!active() || completed) {
          pause();
          return;
        }
        if (!fading) background.dataset.introState = 'playing';
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(fadeEnding);
      },
      { signal }
    );
    video.addEventListener(
      'ended',
      () => {
        void settle();
      },
      { signal }
    );
    video.addEventListener(
      'error',
      () => {
        void settle();
      },
      { signal }
    );
    reduced.addEventListener('change', update, { signal });
    document.addEventListener('visibilitychange', update, { signal });
    window.addEventListener(
      'pagehide',
      () => {
        pageHidden = true;
        pause();
      },
      { signal }
    );
    window.addEventListener(
      'pageshow',
      () => {
        pageHidden = false;
        update();
      },
      { signal }
    );
    disposers.push(() => {
      completed = true;
      pause();
      observer.disconnect();
    });
  });
  return () => disposers.forEach((dispose) => dispose());
});
