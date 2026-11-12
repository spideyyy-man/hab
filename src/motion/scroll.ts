import type { ScrollSmoother as ScrollSmootherType } from 'gsap/ScrollSmoother';
import { ScrollTrigger, MQ, gsap } from './gsap';

type Smoother = InstanceType<typeof ScrollSmootherType>;
let SmootherPlugin: typeof ScrollSmootherType | null = null;
let smoother: Smoother | null = null;

/**
 * Desktop + fine pointer + motion allowed → ScrollSmoother (inertial scroll, pins use transforms).
 * Everyone else → native scroll (touch momentum, reduced motion, assistive tech untouched).
 */
export const wantsSmoothScroll = () =>
  window.matchMedia(MQ.finePointer).matches && window.matchMedia(MQ.motion).matches;

/**
 * Fetch the ScrollSmoother plugin only where it's used (5 kB gzip that phones and
 * tablets never download). main.tsx awaits this before the first render so the
 * smoother exists before any pinned section measures itself.
 */
export async function loadSmoothScroll() {
  if (!wantsSmoothScroll() || SmootherPlugin) return;
  const { ScrollSmoother } = await import('gsap/ScrollSmoother');
  gsap.registerPlugin(ScrollSmoother);
  SmootherPlugin = ScrollSmoother;
}

export function initSmoothScroll() {
  if (!SmootherPlugin || smoother) return smoother;
  smoother = SmootherPlugin.create({
    wrapper: '#smooth-wrapper',
    content: '#smooth-content',
    smooth: 1.05,
    effects: false,
    smoothTouch: false,
    normalizeScroll: false,
  });
  return smoother;
}

export function killSmoothScroll() {
  smoother?.kill();
  smoother = null;
}

/** Pause page scrolling (dialogs, menus). */
export function setScrollLocked(locked: boolean) {
  if (smoother) smoother.paused(locked);
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

/**
 * Scroll to an in-page anchor, respecting smoother and reduced motion.
 * Updates the URL hash (so sections can be shared) without adding history entries.
 */
export function scrollToId(id: string, { instant = false, updateHash = true } = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  const animate = !instant && !window.matchMedia(MQ.reduce).matches;
  // Move focus first (for keyboard / screen-reader users). Doing it after starting
  // the scroll let ScrollSmoother's own focus-follow fight the tween and overshoot.
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
  if (smoother) {
    const s = smoother;
    requestAnimationFrame(() => s.scrollTo(el, animate, 'top top'));
  } else {
    el.scrollIntoView({ behavior: animate ? 'smooth' : 'auto', block: 'start' });
  }
  if (updateHash) history.replaceState(null, '', id === 'top' ? location.pathname + location.search : `#${id}`);
}

/**
 * Deep links (/#collection): the browser's own hash jump happens before layout,
 * pins and the smoother exist. Re-apply it after every ScrollTrigger refresh during
 * the settle window (fonts, images and pins shift positions), and stop as soon as
 * the user takes over scrolling.
 */
export function scrollToHashOnLoad() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id || !document.getElementById(id)) return;
  const jump = () => scrollToId(id, { instant: true, updateHash: false });
  const stop = () => {
    ScrollTrigger.removeEventListener('refresh', jump);
    for (const ev of ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const) window.removeEventListener(ev, stop);
  };
  ScrollTrigger.addEventListener('refresh', jump);
  for (const ev of ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const) window.addEventListener(ev, stop, { passive: true });
  gsap.delayedCall(3, stop);
}

/** Re-measure all triggers once fonts and images have settled. */
export function refreshWhenSettled() {
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener('load', refresh, { once: true });
  gsap.delayedCall(1.5, refresh);
}
