import type { Flip as FlipType } from 'gsap/Flip';
import { gsap } from './gsap';

/**
 * GSAP Flip (9.5 kB gzip) is only needed when a product dialog opens, so it stays
 * off the critical path: prefetched once the browser is idle, and used only if it
 * has arrived. If someone opens a product before then, the dialog still opens with
 * its normal slide-in, just without the shared-element morph.
 */
let FlipPlugin: typeof FlipType | null = null;
let loading: Promise<void> | null = null;

export function loadFlip() {
  loading ??= import('gsap/Flip')
    .then(({ Flip }) => {
      gsap.registerPlugin(Flip);
      FlipPlugin = Flip;
    })
    .catch(() => {
      loading = null; // allow a retry later
    });
  return loading;
}

export const getFlip = () => FlipPlugin;

export function prefetchFlipWhenIdle() {
  const run = () => void loadFlip();
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 2500);
}

export type FlipState = ReturnType<typeof FlipType.getState>;
