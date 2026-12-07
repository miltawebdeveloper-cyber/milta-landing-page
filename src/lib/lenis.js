import { useEffect } from 'react';
import Lenis from 'lenis';

let instance = null;

export const getLenis = () => instance;

/**
 * Smoothly scroll to a selector or element. The gap left for the fixed navbar
 * comes from `scroll-padding-top` in global.css, which Lenis already respects.
 */
export function scrollToTarget(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  if (instance) instance.scrollTo(el, { duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** Momentum smooth-scrolling for the whole page. Paused while `paused` is true. */
export function useLenis(paused) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    instance = lenis;

    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      instance = null;
    };
  }, []);

  useEffect(() => {
    if (!instance) return;
    if (paused) instance.stop();
    else instance.start();
  }, [paused]);
}
