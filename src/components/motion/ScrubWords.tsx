import { useRef, type ReactNode } from 'react';
import { gsap, MQ, SplitText, useGSAP } from '../../motion/gsap';

/**
 * Reading-pace paragraph: words fill from faint to full ink as you scroll,
 * so the scroll *is* the reading. Static, fully-inked text with reduced motion.
 */
export function ScrubWords({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const el = ref.current;
        if (!el) return;
        const split = SplitText.create(el, { type: 'words', autoSplit: true });
        gsap.fromTo(
          split.words,
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
          },
        );
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
