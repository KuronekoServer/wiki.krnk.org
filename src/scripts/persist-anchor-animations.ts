import type { TransitionBeforeSwapEvent } from 'astro:transitions/client';

const resumed = new WeakMap<HTMLElement, Map<string, Animation>>();
const watchers = new WeakMap<HTMLElement, MutationObserver>();
const moving = new Set<Animation>();
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
reduced.addEventListener('change', () => {
  if (reduced.matches) moving.forEach((animation) => animation.cancel());
});

function continueAnimation(
  element: HTMLElement,
  property: string,
  frames: Keyframe[],
  timing: KeyframeAnimationOptions,
  time: CSSNumberish | null = 0
) {
  let active = resumed.get(element);
  if (!active) {
    active = new Map();
    resumed.set(element, active);
    const host = element.closest<HTMLElement>('.anchor-navigation')!;
    const observer = new MutationObserver(() => {
      const anchor = host.querySelector<HTMLElement>(
        element.matches('.selection-highlight')
          ? '[data-selection-anchor="true"]'
          : '[data-hover-anchor="true"]'
      );
      if (!anchor) return;
      const target = anchor.getBoundingClientRect();
      const origin = host.getBoundingClientRect();
      const destination: Record<string, number> = {
        left: target.x - origin.x - host.clientLeft,
        top: target.y - origin.y - host.clientTop,
        width: target.width,
        height: target.height,
      };
      // Anchor changes while a replay is active must start from its visible position.
      active!.forEach((animation, property) => {
        const effect = animation.effect as KeyframeEffect;
        const value = destination[property];
        if (
          value === undefined ||
          Math.abs(parseFloat(String(effect.getKeyframes().at(-1)![property])) - value) < 0.5
        )
          return;
        continueAnimation(
          element,
          property,
          [
            { [property]: getComputedStyle(element).getPropertyValue(property) },
            { [property]: `${value}px` },
          ],
          effect.getTiming()
        );
      });
    });
    observer.observe(host, {
      subtree: true,
      attributes: true,
      attributeFilter: ['data-selection-anchor', 'data-hover-anchor'],
    });
    watchers.set(element, observer);
  }
  const previous = active.get(property);
  const animation = element.animate(frames, timing);
  animation.currentTime = time;
  active.set(property, animation);
  moving.add(animation);
  previous?.cancel();
  const cleanup = () => {
    moving.delete(animation);
    if (active!.get(property) === animation) active!.delete(property);
    if (!active!.size && resumed.get(element) === active) {
      watchers.get(element)?.disconnect();
      watchers.delete(element);
      resumed.delete(element);
    }
  };
  animation.addEventListener('cancel', cleanup, { once: true });
  animation.addEventListener(
    'finish',
    () => {
      cleanup();
      animation.cancel();
    },
    { once: true }
  );
}

export function preserveAnchorAnimations(event: TransitionBeforeSwapEvent) {
  if (reduced.matches) return;
  const animations = Array.from(
    document.querySelectorAll<HTMLElement>('.home-nav .anchor-highlight')
  ).flatMap((element) =>
    element.getAnimations().flatMap((animation) => {
      const active = resumed.get(element);
      if (
        animation instanceof CSSTransition
          ? active?.has(animation.transitionProperty)
          : !Array.from(active?.values() ?? []).includes(animation)
      )
        return [];
      if (!(animation.effect instanceof KeyframeEffect) || animation.playState !== 'running')
        return [];
      return [
        {
          element,
          animation,
          frames: animation.effect.getKeyframes(),
          timing: animation.effect.getTiming(),
          time: animation.currentTime,
        },
      ];
    })
  );
  if (!animations.length) return;
  const swap = event.swap;
  event.swap = () => {
    swap();
    for (const { element, animation, frames, timing, time } of animations) {
      if (!element.isConnected) continue;
      const property = Object.keys(frames[0]).find(
        (key) => !['offset', 'computedOffset', 'easing', 'composite'].includes(key)
      )!;
      // Reparenting a persisted island resets CSS transitions. Replay their original
      // keyframes, easing and progress until CSS Anchor Positioning takes over again.
      continueAnimation(element, property, frames, timing, time);
      animation.cancel();
    }
  };
}
