import { useRef } from 'react';
import { gsap, MQ, useGSAP } from '../motion/gsap';
import { Picture } from '../components/ui/Picture';
import { SplitReveal } from '../components/motion/SplitReveal';
import { ScrubWords } from '../components/motion/ScrubWords';
import { SectionLabel } from '../components/ui/SectionLabel';

const PRINCIPLES = [
  { n: '01', title: 'Handmade', body: 'Every bar is made by hand, so no two look exactly alike.' },
  { n: '02', title: 'Botanical', body: 'Real paneer rose petals and real neem leaves, set inside the bar.' },
  { n: '03', title: 'Clear by design', body: 'A melt-and-pour base that lets the botanicals stay visible.' },
];

/**
 * 02 — Brand story.
 * Story beat: why HAB exists. The paragraph is read at scroll pace; the two
 * images open through masks at different speeds (parallax = depth).
 */
export function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.utils.toArray<HTMLElement>('[data-mask-reveal]').forEach((frame) => {
          gsap.fromTo(
            frame,
            { clipPath: 'inset(22% 12% 22% 12% round 999px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 40px)',
              ease: 'none',
              scrollTrigger: { trigger: frame, start: 'top 92%', end: 'top 30%', scrub: 0.8 },
            },
          );
          gsap.fromTo(
            frame.querySelector('img'),
            { yPercent: -8, scale: 1.18 },
            { yPercent: 8, scale: 1.05, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } },
          );
        });
        gsap.to('[data-speed="slow"]', {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
        gsap.from('[data-principle]', {
          y: 40,
          opacity: 0,
          stagger: 0.12,
          duration: 1.1,
          scrollTrigger: { trigger: '[data-principles]', start: 'top 85%', once: true },
        });
        gsap.from('[data-principle-rule]', {
          scaleX: 0,
          transformOrigin: 'left',
          stagger: 0.12,
          duration: 1.4,
          ease: 'hab.pour',
          scrollTrigger: { trigger: '[data-principles]', start: 'top 85%', once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="story" ref={root} aria-labelledby="story-title" className="relative py-[var(--section-pad)]">
      <div className="container-x">
        <SectionLabel n="02" text="The story" />
        <SplitReveal id="story-title" className="display mt-8 max-w-[12ch] text-[length:var(--fs-display-l)] uppercase">
          Less ordinary. <em className="normal-case">More natural.</em>
        </SplitReveal>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 lg:pt-24">
            <ScrubWords className="display text-[clamp(1.6rem,2.7vw,2.6rem)] leading-[1.18] tracking-[-0.01em]">
              HAB is built on a simple idea: an everyday bar of soap can feel like a small ritual. Each bar is made by
              hand from a melt-and-pour base, scented with a botanical fragrance essence and set with real petals or
              leaves — so what you hold is a little piece of the plant it came from.
            </ScrubWords>
          </div>

          <div className="relative lg:col-span-5 lg:col-start-8">
            <div data-mask-reveal className="aspect-[4/5] overflow-hidden rounded-[40px]">
              <Picture
                src="campaign/hab-campaign-portrait"
                alt="HAB Rose and HAB Neem bars together on a travertine plinth, with petals and neem leaves around them."
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="block h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <div
              data-speed="slow"
              className="absolute -bottom-16 -left-6 w-[46%] sm:-left-16 lg:-bottom-24 lg:-left-[34%] lg:w-[50%]"
            >
              <div data-mask-reveal className="aspect-square overflow-hidden rounded-[28px] border-[6px] border-paper">
                <Picture
                  src="textures/soap-texture"
                  alt="Macro of a rose bar's cut edge: petals held at different depths inside the clear soap."
                  sizes="(min-width: 1024px) 24vw, 56vw"
                  className="block h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <ul data-principles className="mt-40 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8 lg:mt-56">
          {PRINCIPLES.map((p) => (
            <li key={p.n} data-principle>
              <span data-principle-rule className="block h-px w-full bg-ink/20" />
              <p className="label mt-5 text-ink-soft">{p.n}</p>
              <h3 className="display mt-3 text-[length:var(--fs-h3)]">{p.title}</h3>
              <p className="mt-3 max-w-[34ch] text-ink-soft">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
