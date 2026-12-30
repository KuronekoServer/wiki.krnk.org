import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { onPageLoad } from './page-lifecycle';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');

// Keep the two independent highlights and the in-flight transitions used by krnk.org.
let incoming: HTMLElement | null = null;
document.addEventListener('astro:before-swap', ({ newDocument }) => {
  incoming = newDocument.querySelector('.home-nav');
});
document.addEventListener('astro:after-swap', () => {
  const nav = document.querySelector('.home-nav');
  if (nav && incoming) {
    const next = incoming.querySelector('a[aria-current]');
    for (const link of nav.querySelectorAll('a[data-nav-path]')) {
      if (link.getAttribute('href') === next?.getAttribute('href')) {
        link.setAttribute('aria-current', next!.getAttribute('aria-current')!);
        link.setAttribute('data-selection-anchor', 'true');
      } else {
        link.removeAttribute('aria-current');
        link.removeAttribute('data-selection-anchor');
      }
    }
  }
  incoming = null;
});

onPageLoad((signal) => {
  const setAnchor = (host: HTMLElement, attribute: string, link: HTMLElement) => {
    const initial = !host.querySelector(`[${attribute}]`);
    const indicator = host.querySelector<HTMLElement>(
      attribute === 'data-hover-anchor' ? '.hover-highlight' : '.selection-highlight'
    );
    if (initial && indicator) indicator.style.transition = 'none';
    host.querySelectorAll(`[${attribute}]`).forEach((item) => item.removeAttribute(attribute));
    link.setAttribute(attribute, 'true');
    if (initial && indicator) {
      void indicator.offsetWidth;
      indicator.style.transition = '';
    }
  };
  const hover = (host: HTMLElement, link: HTMLElement | null) => {
    if (link) setAnchor(host, 'data-hover-anchor', link);
    host.toggleAttribute('data-highlight', !!link);
  };
  for (const host of document.querySelectorAll<HTMLElement>('.anchor-navigation')) {
    // The document-level Astro router prevents default on local links. Start
    // the selection on the navigation itself, before that listener runs.
    host.addEventListener('click', (event) => {
      if (reduced.matches || event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLElement>('a[data-nav-path], .language-popup a');
      if (link) setAnchor(host, 'data-selection-anchor', link);
    }, { signal });
    host.addEventListener('pointerover', (event) => {
      if (event.pointerType === 'touch') return;
      const link = (event.target as HTMLElement).closest<HTMLElement>('a,button,summary');
      if (link) hover(host, link);
    }, { signal });
    host.addEventListener('pointerleave', () => hover(host, null));
    host.addEventListener('focusin', (event) => {
      const link = (event.target as HTMLElement).closest<HTMLElement>('a,button,summary');
      if (link && (host.matches('.picker-popup') || link.matches(':focus-visible'))) hover(host, link);
    }, { signal });
    host.addEventListener('focusout', (event) => {
      if (!host.contains(event.relatedTarget as Node)) hover(host, null);
    }, { signal });
  }

  const pane = document.getElementById('starlight__sidebar');
  const header = document.querySelector<HTMLElement>('.docs-header');
  pane?.addEventListener('toggle', () => {
    const open = pane.matches(':popover-open');
    if (header) header.inert = open;
    if (open) pane.querySelector('button')?.focus({ preventScroll: true });
  }, { signal });
});

// Each departing line finishes its own animation, even during rapid re-entry.
onPageLoad((pageSignal) => {
  const enabled = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
  let controller: AbortController | undefined;
  const update = () => {
    controller?.abort();
    if (!enabled.matches) return;
    controller = new AbortController();
    const { signal } = controller;
    const cards = document.querySelectorAll<HTMLElement>(
      '.directory section, .pagination-links a, .sl-markdown-content .card'
    );
    const lines = new Map<HTMLElement, { grow: Animation; opacity: Animation }>();
    const removeLine = (line: HTMLElement) => {
      const animations = lines.get(line);
      animations?.grow.cancel();
      animations?.opacity.cancel();
      lines.delete(line);
      line.remove();
    };
    cards.forEach((card) => {
      card.dataset.lineMotion = '';
      let activeLine: HTMLElement | undefined;
      card.addEventListener(
        'pointerenter',
        (event) => {
          if (event.pointerType === 'touch') return;
          const line = document.createElement('span');
          line.className = 'card-hover-line';
          line.setAttribute('aria-hidden', 'true');
          card.append(line);
          lines.set(line, {
            grow: line.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
              duration: 700,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              fill: 'forwards',
            }),
            opacity: line.animate([{ opacity: 0 }, { opacity: 1 }], {
              duration: 120,
              easing: 'ease',
              fill: 'forwards',
            }),
          });
          activeLine = line;
        },
        { signal }
      );
      card.addEventListener(
        'pointerleave',
        () => {
          const line = activeLine;
          activeLine = undefined;
          const animations = line && lines.get(line);
          if (!line || !animations) return;
          const opacity = getComputedStyle(line).opacity;
          animations.opacity.cancel();
          animations.opacity = line.animate([{ opacity }, { opacity: 0 }], {
            duration: 250,
            easing: 'ease',
            fill: 'forwards',
          });
          // Each departing line finishes growing and fading independently of subsequent hovers.
          void Promise.allSettled([animations.grow.finished, animations.opacity.finished]).then(
            () => removeLine(line)
          );
        },
        { signal }
      );
    });
    signal.addEventListener('abort', () => {
      lines.forEach((_animations, line) => removeLine(line));
      cards.forEach((card) => {
        delete card.dataset.lineMotion;
      });
    }, { once: true });
  };
  update();
  enabled.addEventListener('change', update, { signal: pageSignal });
  return () => controller?.abort();
});

// Match krnk.org's wheel response. Leave the tree, TOC, search and touch scrolling native.
onPageLoad((signal) => {
  let scroll: Lenis | undefined;
  let frame = 0;
  const interrupt = () => cancelAnimationFrame(frame);
  window.addEventListener('touchstart', interrupt, { passive: true, signal });
  window.addEventListener('wheel', interrupt, { passive: true, signal });
  window.addEventListener('popstate', interrupt, { signal });
  const update = () => {
    interrupt();
    scroll?.destroy();
    scroll = undefined;
    if (!fine.matches || reduced.matches) return;
    scroll = new Lenis({
      autoRaf: true,
      lerp: 0.075,
      syncTouch: false,
      stopInertiaOnNavigate: true,
      prevent: (el) => el.matches('.sidebar-pane, .right-sidebar, .dropdown, dialog, .picker-popup'),
      virtualScroll: () => !document.body.hasAttribute('data-search-modal-open'),
    });
  };
  update();
  fine.addEventListener('change', update, { signal });
  reduced.addEventListener('change', update, { signal });

  // Match the touch-motion.ts anchor easing without smoothing finger scrolling.
  const navigate = (target: HTMLElement) => {
    const easing = (progress: number) => 1 - (1 - progress) ** 4;
    const onComplete = () => {
      if (!target.hasAttribute('tabindex')) {
        target.tabIndex = -1;
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      }
      target.focus({ preventScroll: true });
    };
    if (scroll) {
      scroll.scrollTo(target, { duration: 0.9, easing, onComplete });
      return;
    }
    interrupt();
    const origin = scrollY;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const limit = document.documentElement.scrollHeight - innerHeight;
    const end = Math.max(0, Math.min(limit, origin + target.getBoundingClientRect().top - padding - margin));
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / 900));
      window.scrollTo({ top: origin + (end - origin) * easing(progress), behavior: 'instant' });
      if (progress < 1) frame = requestAnimationFrame(tick);
      else onComplete();
    };
    frame = requestAnimationFrame(tick);
  };
  document.addEventListener('click', (event) => {
    if (reduced.matches || event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link?.hash || link.target || link.hasAttribute('download')) return;
    let target: HTMLElement | null;
    try { target = document.getElementById(decodeURIComponent(link.hash.slice(1))); }
    catch { return; }
    if (!target || !link.closest('starlight-toc, mobile-starlight-toc, .sl-markdown-content')) return;
    event.preventDefault();
    if (link.hash !== location.hash) history.pushState(history.state, '', link.href);
    navigate(target);
  }, { capture: true, signal });
  return () => { interrupt(); scroll?.destroy(); };
});

// Only the logo changes when the title leaves the viewport. The image stays still.
onPageLoad((signal) => {
  const header = document.querySelector<HTMLElement>('.docs-header');
  const title = document.querySelector<HTMLElement>('.wiki-hero h1');
  if (!header || !title) return;
  let observer: IntersectionObserver | undefined;
  const measure = () => {
    observer?.disconnect();
    const bottom = Math.ceil(header.getBoundingClientRect().bottom);
    header.toggleAttribute('data-show-title', title.getBoundingClientRect().bottom <= bottom);
    observer = new IntersectionObserver(([entry]) => {
      header.toggleAttribute('data-show-title', !entry.isIntersecting);
    }, { rootMargin: `-${bottom}px 0px 0px` });
    observer.observe(title);
  };
  measure();
  window.addEventListener('resize', measure, { signal });
  return () => observer?.disconnect();
});

// Follow Starlight's active item, without taking over its heading detection.
onPageLoad(() => {
  const nav = document.querySelector<HTMLElement>('starlight-toc nav');
  const scroller = nav?.closest<HTMLElement>('.right-sidebar');
  if (!nav || !scroller) return;
  let previous: HTMLElement | null = null;
  const update = () => {
    const active = nav.querySelector<HTMLElement>('a[aria-current="true"]');
    if (!active || !active.offsetHeight) return;
    const bounds = active.getBoundingClientRect();
    nav.style.setProperty('--toc-y', (bounds.top - nav.getBoundingClientRect().top) + 'px');
    nav.style.setProperty('--toc-height', bounds.height + 'px');
    if (previous !== active && scroller.scrollHeight > scroller.clientHeight) {
      const inset = parseFloat(getComputedStyle(scroller).paddingTop);
      if (bounds.top < inset + 24 || bounds.bottom > innerHeight - 24) {
        scroller.scrollBy({ top: bounds.top - (innerHeight + inset) / 2, behavior: reduced.matches ? 'instant' : 'smooth' });
      }
    }
    previous = active;
  };
  const observer = new MutationObserver(update);
  observer.observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  const resize = new ResizeObserver(update);
  resize.observe(nav);
  update();
  return () => { observer.disconnect(); resize.disconnect(); };
});
