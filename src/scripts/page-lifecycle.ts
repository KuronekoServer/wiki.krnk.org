import { preserveAnchorAnimations } from './persist-anchor-animations';

document.addEventListener('astro:before-swap', preserveAnchorAnimations);

// Processed Astro scripts run once; reconnect behavior to each new document body.
export function onPageLoad(setup: (signal: AbortSignal) => void | (() => void)) {
  let body: HTMLElement | undefined;
  let controller: AbortController | undefined;
  let cleanup: void | (() => void);
  const dispose = () => {
    controller?.abort();
    cleanup?.();
    controller = undefined;
    cleanup = undefined;
    body = undefined;
  };
  const initialize = () => {
    if (body === document.body) return;
    dispose();
    body = document.body;
    controller = new AbortController();
    cleanup = setup(controller.signal);
  };
  document.addEventListener('astro:before-swap', dispose);
  document.addEventListener('astro:page-load', initialize);
  window.addEventListener('pagehide', dispose);
  window.addEventListener('pageshow', initialize);
  initialize();
}
