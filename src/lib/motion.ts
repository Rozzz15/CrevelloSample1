import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Centralized Crevello Motion Design System
 * Consistent durations, easing functions, stagger intervals, and scroll-trigger behavior.
 */
export const MOTION = {
  duration: {
    micro: 0.24,
    button: 0.34,
    text: 0.9,
    textFast: 0.72,
    image: 1.15,
    section: 0.95,
    line: 1.05,
  },
  ease: {
    primary: 'power3.out',
    sharp: 'power4.out',
    expo: 'expo.out',
    smooth: 'power2.inOut',
    linear: 'none',
  },
  stagger: {
    char: 0.032,
    line: 0.11,
    item: 0.09,
    card: 0.12,
  },
  viewport: {
    desktopMin: '(min-width: 1024px)',
    mobileMax: '(max-width: 1023px)',
    finePointer: '(pointer: fine)',
    reducedMotion: '(prefers-reduced-motion: reduce)',
  },
  trigger: {
    start: 'top 84%',
    startEarly: 'top 90%',
    toggleOnce: 'play none none none',
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(MOTION.viewport.reducedMotion).matches;
}

export function isFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(MOTION.viewport.finePointer).matches;
}

export function isDesktopViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(MOTION.viewport.desktopMin).matches;
}

export { gsap, ScrollTrigger };
