import { useRef } from 'react';
import { gsap, MQ, useGSAP } from '../../motion/gsap';

/**
 * Soft follower cursor (fine pointers only, motion allowed).
 * Purpose: signals interactivity — grows over buttons, shows a label over
 * explorable imagery ([data-cursor="view"], [data-cursor-label="…"]).
 * The native cursor stays visible; this is an accent, never a replacement.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP((_ctx, contextSafe) => {
    if (!contextSafe) return;
    const mm = gsap.matchMedia();
    mm.add(`${MQ.finePointer} and ${MQ.motion}`, () => {
      const el = dot.current!;
      gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
      const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' });
      let state = '';

      const move = contextSafe((e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
        const t = (e.target as Element | null)?.closest<HTMLElement>('[data-cursor]');
        const next = t?.dataset.cursor ?? '';
        if (next !== state) {
          state = next;
          const text = t?.dataset.cursorLabel ?? (next === 'view' ? 'View' : '');
          if (label.current) label.current.textContent = text;
          gsap.to(el, {
            autoAlpha: 1,
            scale: next === 'view' ? 1 : next === 'hover' ? 0.16 : 0.1, // dot on controls never covers labels
            duration: 0.4,
            ease: 'hab.silk',
          });
          gsap.to(label.current, { autoAlpha: next === 'view' ? 1 : 0, duration: 0.25 });
        }
      });
      const leave = contextSafe(() => gsap.to(el, { autoAlpha: 0, duration: 0.3 }));
      window.addEventListener('pointermove', move, { passive: true });
      document.documentElement.addEventListener('pointerleave', leave);
      return () => {
        window.removeEventListener('pointermove', move);
        document.documentElement.removeEventListener('pointerleave', leave);
      };
    });
  });

  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] grid size-24 place-items-center rounded-full bg-ink/90 text-paper opacity-0 mix-blend-normal"
      style={{ visibility: 'hidden' }}
    >
      <span ref={label} className="label opacity-0" />
    </div>
  );
}
