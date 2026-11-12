import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../../motion/gsap';
import { INTRO_DELAY, shouldShowPreloader } from '../../motion/intro';

/**
 * Brief brand curtain (≈1.25s) while the hero image decodes.
 * The curtain lifts in the soap-bar silhouette. Once per session, desktop entrance only.
 *
 * Hydration-safe: the first render is empty on both server and client (matching the
 * prerendered HTML); a layout effect then switches the curtain on before first paint.
 */
export function Preloader() {
  const [show, setShow] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (shouldShowPreloader()) setShow(true);
  }, []);

  useGSAP(
    () => {
      if (!show) return;
      const tl = gsap.timeline({ onComplete: () => setShow(false) });
      tl.from('[data-pl-letter]', { yPercent: 110, stagger: 0.07, duration: 0.7, ease: 'hab.silk' })
        .fromTo('[data-pl-line]', { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'hab.pour' }, '<0.15')
        .to('[data-pl-inner]', { yPercent: -40, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, INTRO_DELAY - 0.55)
        .to(root.current, { clipPath: 'inset(0% 0% 100% 0% round 0px 0px 120px 120px)', duration: 0.9, ease: 'hab.pour' }, INTRO_DELAY - 0.3);
    },
    { scope: root, dependencies: [show] },
  );

  if (!show) return null;
  return (
    <div
      ref={root}
      aria-hidden
      className="fixed inset-0 z-[100] grid place-items-center bg-earth text-paper"
      style={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
    >
      <div data-pl-inner className="flex flex-col items-center gap-5">
        <p className="display flex overflow-hidden text-[clamp(4rem,12vw,9rem)] leading-[0.9]">
          {'HAB'.split('').map((c) => (
            <span key={c} data-pl-letter className="inline-block">
              {c}
            </span>
          ))}
        </p>
        <span data-pl-line className="block h-px w-40 origin-left bg-paper/60" />
        <p className="label text-paper/70">Botanical soap</p>
      </div>
    </div>
  );
}
