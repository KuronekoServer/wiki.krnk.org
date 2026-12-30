import { onPageLoad } from './page-lifecycle';

onPageLoad((signal) => {
  document.querySelectorAll<HTMLElement>('.site-footer__links a, .directory li a').forEach((link) => {
    let hovered = false;
    let focused = false;
    const update = () => {
      const active = hovered || focused;
      const state = link.dataset.underline;
      if (active && (!state || state === 'idle')) link.dataset.underline = 'enter';
      if (!active && state === 'hold') link.dataset.underline = 'exit';
    };
    link.addEventListener(
      'pointerenter',
      () => {
        hovered = true;
        update();
      },
      { signal }
    );
    link.addEventListener(
      'pointerleave',
      () => {
        hovered = false;
        update();
      },
      { signal }
    );
    link.addEventListener(
      'focus',
      () => {
        focused = link.matches(':focus-visible');
        update();
      },
      { signal }
    );
    link.addEventListener(
      'blur',
      () => {
        focused = false;
        update();
      },
      { signal }
    );
    link.addEventListener(
      'animationend',
      (event) => {
        if (event.animationName === 'footer-underline-enter') {
          link.dataset.underline = 'hold';
          update();
        } else if (event.animationName === 'footer-underline-exit') {
          link.dataset.underline = 'idle';
          update();
        }
      },
      { signal }
    );
  });
});
