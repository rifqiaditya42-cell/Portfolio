import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis = null;

// Light smooth scroll. Skipped entirely when the visitor prefers reduced motion.
export function startSmoothScroll() {
  if (reducedMotion() || lenis) return;
  lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis && lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

export function scrollToTarget(target, { immediate = false } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (target === '#top' || target === 0) {
    if (lenis) lenis.scrollTo(0, { immediate });
    else window.scrollTo({ top: 0, behavior: immediate || reducedMotion() ? 'auto' : 'smooth' });
    return;
  }
  if (!el) return;
  const offset = -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72) - 16;
  if (lenis) lenis.scrollTo(el, { offset, immediate });
  else {
    const y = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: y, behavior: immediate || reducedMotion() ? 'auto' : 'smooth' });
  }
}
