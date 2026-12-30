import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { onPageLoad } from './page-lifecycle';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');

// Keep the last anchor while the pill fades, as in krnk.org's navigation.ts.
onPageLoad((signal) => {
  for (const nav of document.querySelectorAll<HTMLElement>('.anchor-navigation')) {
    const highlight = (item: EventTarget | null) => {
      const link = item instanceof Element && item.closest('a');
      if (!link) return;
      nav.querySelector('[data-hover-anchor]')?.removeAttribute('data-hover-anchor');
      link.setAttribute('data-hover-anchor', '');
      nav.toggleAttribute('data-highlight', true);
    };
    nav.addEventListener('pointerover', (event) => {
      if (event.pointerType !== 'touch') highlight(event.target);
    }, { signal });
    nav.addEventListener('pointerleave', () => nav.removeAttribute('data-highlight'), { signal });
    nav.addEventListener('focusin', (event) => highlight(event.target), { signal });
    nav.addEventListener('focusout', () => nav.removeAttribute('data-highlight'), { signal });
  }

  const pane = document.getElementById('starlight__sidebar');
  const header = document.querySelector<HTMLElement>('.docs-header');
  pane?.addEventListener('toggle', () => {
    const open = pane.matches(':popover-open');
    if (header) header.inert = open;
    if (open) pane.querySelector('button')?.focus({ preventScroll: true });
  }, { signal });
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
      prevent: (el) => el.matches('.sidebar-pane, .right-sidebar, .dropdown, dialog, .language-popup'),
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

// Adapt krnk.org's touch-motion interpolation to the shorter Wiki hero.
onPageLoad((signal) => {
  const hero = document.querySelector<HTMLElement>('.wiki-hero');
  const background = hero?.querySelector<HTMLElement>('.hero-background');
  const header = document.querySelector<HTMLElement>('.docs-header');
  const title = hero?.querySelector('h1');
  if (!hero || !background || !header || !title) return;

  let current = 0, target = 0, frame = 0, last = 0;
  let height = 1, threshold = 0;
  const tick = (now: number) => {
    frame = 0;
    const elapsed = last ? Math.min(now - last, 64) : 16;
    last = now;
    current += (target - current) * (1 - Math.exp(-elapsed / 80));
    if (Math.abs(target - current) < 0.0001) current = target;
    background.style.filter = current ? `blur(${current * 18}px) brightness(${1 - current})` : '';
    background.style.opacity = String(1 - current);
    background.style.transform = `translateY(${-Math.min(innerHeight * 0.18, 180) * current}px)`;
    if (current !== target) frame = requestAnimationFrame(tick);
    else last = 0;
  };
  const update = () => {
    header.toggleAttribute('data-show-title', scrollY >= threshold);
    target = reduced.matches ? 0 : Math.min(1, Math.max(0, scrollY / height));
    if (reduced.matches) current = 0;
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const measure = () => {
    height = Math.max(1, hero.offsetHeight);
    threshold = title.getBoundingClientRect().bottom + scrollY - header.getBoundingClientRect().bottom;
    update();
  };
  const resize = new ResizeObserver(measure);
  resize.observe(hero);
  resize.observe(header);
  window.addEventListener('scroll', update, { passive: true, signal });
  reduced.addEventListener('change', update, { signal });
  measure();
  return () => {
    resize.disconnect();
    cancelAnimationFrame(frame);
  };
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
