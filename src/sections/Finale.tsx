import { useRef } from 'react';
import { gsap, MQ, useGSAP } from '../motion/gsap';
import { scrollToId } from '../motion/scroll';
import { Picture, imageSize } from '../components/ui/Picture';
import { Button } from '../components/ui/Button';

/**
 * 07 — Final brand moment. "Ritual" is filled with rose-petal texture that pans
 * as you scroll (typographic mask); the campaign shot then opens from the
 * soap-bar silhouette to full width, putting both bars on stage together.
 */
export function Finale() {
  const root = useRef<HTMLElement>(null);
  const macro = imageSize('ingredients/rose-macro');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          '[data-texture-type]',
          { backgroundPosition: '0% 30%' },
          { backgroundPosition: '100% 70%', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center top', scrub: true } },
        );
        gsap.from('[data-final-line]', {
          yPercent: 105,
          stagger: 0.12,
          duration: 1.3,
          ease: 'hab.silk',
          scrollTrigger: { trigger: '[data-final-type]', start: 'top 80%', once: true },
        });
        gsap.fromTo(
          '[data-campaign]',
          { clipPath: 'inset(8% 22% 8% 22% round 999px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 40px)',
            ease: 'none',
            scrollTrigger: { trigger: '[data-campaign]', start: 'top 95%', end: 'center 55%', scrub: 0.8 },
          },
        );
        gsap.fromTo('[data-campaign] img', { scale: 1.25 }, {
          scale: 1, ease: 'none',
          scrollTrigger: { trigger: '[data-campaign]', start: 'top bottom', end: 'bottom 60%', scrub: true },
        });
        gsap.from('[data-campaign-copy] > *', {
          y: 30, opacity: 0, stagger: 0.1, duration: 1,
          scrollTrigger: { trigger: '[data-campaign]', start: 'center 70%', once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="discover" ref={root} aria-labelledby="final-title" className="relative overflow-hidden pb-[var(--section-pad)] pt-[calc(var(--section-pad)*0.6)]">
      <div className="container-x">
        <h2 id="final-title" data-final-type className="display text-center uppercase leading-[0.84]">
          <span className="block overflow-hidden pb-[0.04em]">
            <span data-final-line className="block text-[length:var(--fs-display-l)]">
              Make every day a
            </span>
          </span>{' '}
          <span className="block overflow-hidden pb-[0.06em]">
            <span
              data-final-line
              data-texture-type
              className="texture-type block text-[clamp(5rem,23vw,24rem)] italic normal-case"
              style={{ backgroundImage: `url(/images/ingredients/rose-macro-${macro.widths[macro.widths.length - 1]}.webp)` }}
            >
              ritual.
            </span>
          </span>
        </h2>
      </div>

      <div className="container-x mt-10 lg:mt-4">
        <div data-campaign className="relative overflow-hidden rounded-[40px]">
          <Picture
            src="campaign/hab-campaign"
            alt="HAB Rose and HAB Neem together on a travertine plinth, petals and neem leaves scattered in window light."
            sizes="96vw"
            className="hidden aspect-[16/9] w-full md:block"
            imgClassName="h-full w-full object-cover"
          />
          <Picture
            src="campaign/hab-campaign-portrait"
            alt="HAB Rose and HAB Neem together on a travertine plinth."
            sizes="96vw"
            className="block aspect-[4/5] w-full md:hidden"
            imgClassName="h-full w-full object-cover"
          />
          <div
            data-campaign-copy
            className="relative flex flex-col items-start gap-5 bg-cream p-6 pb-8 md:absolute md:inset-y-0 md:left-0 md:w-[46%] md:justify-center md:bg-transparent md:p-[5vw]"
          >
            <p className="label text-ink-soft">HAB Rose · HAB Neem</p>
            <p className="display max-w-[16ch] text-[clamp(1.8rem,3.2vw,3.2rem)] leading-[1.02]">
              Two botanicals. <em>One everyday ritual.</em>
            </p>
            <Button size="lg" magnetic onClick={() => scrollToId('collection')}>
              Discover HAB
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
