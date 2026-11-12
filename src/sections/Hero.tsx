import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap, MQ, useGSAP } from '../motion/gsap';
import { endIntro, introDelay, isIntroPending } from '../motion/intro';
import { scrollToId } from '../motion/scroll';
import { Picture } from '../components/ui/Picture';
import { Button } from '../components/ui/Button';
import { SplitReveal } from '../components/motion/SplitReveal';
import { NeemSprig, RoseSprig } from '../components/art/Botanicals';

/**
 * 01 — Cinematic hero.
 * Story beat: an object, a ritual. The rose bar opens through the soap-bar
 * silhouette; botanicals draw themselves in; type and images drift apart on
 * scroll at different depths so the page feels dimensional, not flat.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const d = introDelay();
      const mm = gsap.matchMedia();

      // Entrance only where the hero was held back for it (see motion/intro.ts).
      // Releasing the CSS hold and setting the tweens' start states happen in the
      // same tick, so the prerendered final state never flashes.
      if (isIntroPending()) mm.add(MQ.motion, () => {
        endIntro();
        const tl = gsap.timeline({ delay: d });
        tl.fromTo(
          '[data-hero-frame="rose"]',
          { clipPath: 'inset(100% 0% 0% 0% round 48px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 48px)', duration: 1.6, ease: 'hab.pour' },
        )
          .fromTo('[data-hero-frame="rose"] img', { scale: 1.35 }, { scale: 1.08, duration: 2.2, ease: 'hab.silk' }, '<')
          .fromTo(
            '[data-hero-frame="neem"]',
            { clipPath: 'inset(0% 0% 100% 0% round 32px)' },
            { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.3, ease: 'hab.pour' },
            '<0.45',
          )
          .fromTo('[data-hero-frame="neem"] img', { scale: 1.4 }, { scale: 1.1, duration: 2 }, '<')
          .from('[data-hero-art] [data-draw]', { drawSVG: '0%', duration: 2.4, stagger: 0.03, ease: 'power2.inOut' }, '<-0.4')
          // Copy + CTA arrive alongside the image reveal (not after it): content first,
          // and it brings Largest Contentful Paint forward by ~0.8s.
          .from('[data-hero-fade]', { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.2);
      });

      // Depth on scroll (desktop): each layer travels at its own speed.
      mm.add(MQ.desktop, () => {
        const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.8 };
        gsap.to('[data-kline="1"]', { xPercent: -10, ease: 'none', scrollTrigger: st });
        gsap.to('[data-kline="2"]', { xPercent: 6, ease: 'none', scrollTrigger: st });
        gsap.to('[data-kline="3"]', { xPercent: 14, ease: 'none', scrollTrigger: st });
        gsap.to('[data-hero-frame="rose"]', { yPercent: -14, ease: 'none', scrollTrigger: st });
        gsap.to('[data-hero-frame="neem"]', { yPercent: -60, ease: 'none', scrollTrigger: st });
        gsap.to('[data-hero-art="rose"]', { yPercent: -30, rotate: -8, ease: 'none', scrollTrigger: st });
        gsap.to('[data-hero-art="neem"]', { yPercent: 20, rotate: 6, ease: 'none', scrollTrigger: st });
      });

      mm.add(MQ.mobile, () => {
        gsap.to('[data-hero-frame="rose"] img', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-16 pt-[96px] lg:h-[100svh] lg:min-h-[720px] lg:pb-0 lg:pt-0"
    >
      {/* Layer 0 — botanical line art */}
      <div data-hero-art="rose" aria-hidden className="pointer-events-none absolute -left-16 top-[44%] w-[min(46vw,420px)] text-rose-ink/35 lg:left-[30%] lg:top-[6%] lg:w-[min(30vw,460px)]">
        <RoseSprig strokeWidth={0.9} />
      </div>
      <div data-hero-art="neem" aria-hidden className="pointer-events-none absolute -right-10 bottom-[-4%] hidden w-[min(34vw,460px)] text-neem-ink/35 lg:block">
        <NeemSprig strokeWidth={0.9} />
      </div>

      <div className="container-x relative h-full">
        {/* Images */}
        <div className="relative mx-auto mt-2 w-[min(84vw,420px)] lg:absolute lg:right-[7vw] lg:top-[13vh] lg:mt-0 lg:w-[clamp(320px,29vw,540px)]">
          <div data-hero-frame="rose" className="relative aspect-[4/5] overflow-hidden rounded-[48px] shadow-[var(--shadow-bar)]">
            <Picture
              src="products/hab-rose"
              alt="HAB Rose: a translucent blush soap bar with rose petals suspended inside, resting on ivory stone in soft daylight."
              sizes="(min-width: 1024px) 30vw, 84vw"
              priority
              className="block h-full w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>
          <span data-hero-fade className="label absolute -bottom-9 right-1 whitespace-nowrap text-ink-soft max-lg:hidden">
            Plate 01 — HAB Rose
          </span>
          <div
            data-hero-frame="neem"
            className="absolute -bottom-10 -left-[6%] aspect-[4/5] w-[40%] overflow-hidden rounded-[32px] border-[6px] border-paper lg:-bottom-[12%] lg:-left-[34%] lg:w-[46%]"
          >
            <Picture
              src="products/hab-neem"
              alt="HAB Neem: a translucent green soap bar with neem leaves suspended inside."
              sizes="(min-width: 1024px) 14vw, 36vw"
              priority
              className="block h-full w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Type */}
        <div className="relative z-10 mt-20 flex flex-col lg:absolute lg:bottom-[8vh] lg:left-[var(--gutter)] lg:top-[15vh] lg:mt-0 lg:justify-between">
          <div>
          <p data-hero-fade className="label mb-6 text-ink-soft lg:mb-8">
            Handmade botanical soap · Rose &amp; Neem
          </p>
          <SplitReveal
            as="h1"
            id="hero-title"
            trigger="load"
            delay={introDelay() + 0.35}
            stagger={0.12}
            className="display text-[clamp(3.6rem,min(13vw,17.5vh),12.5rem)] uppercase leading-[0.86]"
          >
            <span data-kline="1" className="block">Return</span>{' '}
            <span data-kline="2" className="block pl-[0.9em] italic normal-case">to the</span>{' '}
            <span data-kline="3" className="block">Ritual.</span>
          </SplitReveal>
          </div>

        <div className="mt-12 flex max-w-[420px] flex-col gap-8 lg:mt-10">
          <p data-hero-fade className="text-[length:var(--fs-body-l)] leading-relaxed text-ink-soft">
            Thoughtfully crafted botanical soaps, inspired by nature and made for everyday moments.
          </p>
          <div data-hero-fade>
            <Button size="lg" magnetic onClick={() => scrollToId('collection')}>
              Explore the collection
            </Button>
          </div>
        </div>
        </div>

        {/* Scroll indicator */}
        <button
          type="button"
          data-hero-fade
          onClick={() => scrollToId('story')}
          className="absolute bottom-[4vh] left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex"
          aria-label="Scroll to the story"
          data-cursor="hover"
        >
          <span className="label text-ink-soft">Scroll</span>
          <span className="relative block h-14 w-px overflow-hidden bg-ink/15">
            <span className="scroll-drop absolute left-0 top-0 h-5 w-px bg-ink" />
          </span>
          <ArrowDown size={14} strokeWidth={1.4} aria-hidden className="sr-only" />
        </button>
      </div>
    </section>
  );
}
