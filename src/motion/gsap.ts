import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { useGSAP } from '@gsap/react';
import { cubicBezier } from './bezier';

/*
 * Only plugins used on every device are bundled here. ScrollSmoother (desktop only)
 * and Flip (product dialog only) are loaded on demand — see scroll.ts and flip.ts.
 */
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin);

/** Brand eases — one vocabulary for the whole site (CSS-equivalent cubic-béziers). */
gsap.registerEase('hab.silk', cubicBezier(0.22, 1, 0.36, 1)); // long, soft settle — reveals
gsap.registerEase('hab.pour', cubicBezier(0.65, 0, 0.35, 1)); // symmetric — transitions, masks

gsap.defaults({ ease: 'hab.silk', duration: 1 });

if (import.meta.env.DEV) Object.assign(window, { gsap, ScrollTrigger });

/** Shared media conditions for gsap.matchMedia(). */
const M = '(prefers-reduced-motion: no-preference)';
export const MQ = {
  /** Wide screen with motion: scroll parallax, depth. */
  desktop: `(min-width: 1024px) and ${M}`,
  /** Narrow screen with motion. */
  mobile: `(max-width: 1023.98px) and ${M}`,
  /**
   * Pinned horizontal storytelling: wide + fine pointer + motion. Touch tablets are
   * excluded — native touch scrolling + pinning caused layout shift (CLS 2.5) and jitter.
   * Keep in sync with the `hz:` Tailwind variant in globals.css.
   */
  pinned: `(min-width: 1024px) and (pointer: fine) and ${M}`,
  /** Complement of `pinned` while motion is allowed: chapters stack vertically. */
  stacked: `(max-width: 1023.98px) and ${M}, (pointer: coarse) and ${M}, (pointer: none) and ${M}`,
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
  finePointer: '(hover: hover) and (pointer: fine)',
} as const;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(MQ.reduce).matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };
