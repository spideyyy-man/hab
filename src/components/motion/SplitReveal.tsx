import { useRef, type ElementType, type ReactNode } from 'react';
import { gsap, MQ, SplitText, useGSAP } from '../../motion/gsap';
import { isIntroPending } from '../../motion/intro';

interface SplitRevealProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  /** 'scroll' reveals when entering the viewport; 'load' plays after `delay`. */
  trigger?: 'scroll' | 'load';
  delay?: number;
  /** lines rise through a mask; words get a soft stagger. */
  by?: 'lines' | 'words';
  stagger?: number;
}

/**
 * Kinetic type: text rises line-by-line through clipping masks.
 * Purpose — editorial pacing; headlines arrive like a page being turned.
 * Reduced motion: renders static text (no split at all).
 */
export function SplitReveal({
  as: Tag = 'h2',
  children,
  className,
  id,
  trigger = 'scroll',
  delay = 0,
  by = 'lines',
  stagger = 0.09,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // A 'load' reveal belongs to the hero entrance: skip it when the hero was
      // painted directly from the prerendered HTML (touch devices, slow bundle).
      if (trigger === 'load' && !isIntroPending()) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const el = ref.current;
        if (!el) return;
        const split = SplitText.create(el, {
          type: by === 'lines' ? 'lines' : 'words,lines',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          onSplit(self) {
            const targets = by === 'lines' ? self.lines : self.words;
            return gsap.from(targets, {
              yPercent: 112,
              rotate: by === 'lines' ? 2.5 : 0,
              transformOrigin: '0% 100%',
              duration: 1.25,
              stagger,
              delay,
              ease: 'hab.silk',
              scrollTrigger:
                trigger === 'scroll' ? { trigger: el, start: 'top 86%', once: true } : undefined,
            });
          },
        });
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
