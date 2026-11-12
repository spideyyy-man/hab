import { useRef } from 'react';
import { gsap, MQ, ScrollTrigger, useGSAP } from '../motion/gsap';
import { Picture } from '../components/ui/Picture';
import { NeemSprig, RoseSprig } from '../components/art/Botanicals';
import { SectionLabel, SpecimenLabel } from '../components/ui/SectionLabel';

const CLIMATE = { paper: '#f6f1e9', rose: '#f2e1da', neem: '#e4e6d5' };

/**
 * 03 — Ingredient storytelling.
 * Desktop: the section pins and the two chapters travel horizontally — one
 * continuous thought, two personalities. The whole page "climate" (background)
 * shifts paper → blush → sage → paper, so colour carries the narrative.
 * Mobile / reduced motion: chapters stack vertically; climate still shifts per chapter.
 */
export function Ingredients() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      /**
       * One driver owns --climate. Each range is [start, end, from, to] in scroll px,
       * re-read from marker ScrollTriggers on every refresh. Outside ranges the colour
       * holds, so stacked scrubbed tweens can never fight over the variable.
       */
      type Range = [number, number, string, string];
      const drive = (ranges: () => Range[]) => {
        const apply = (y: number) => {
          let c = CLIMATE.paper;
          for (const [a, b, from, to] of ranges()) {
            if (y < a) break;
            c = y >= b ? to : (gsap.utils.interpolate(from, to, (y - a) / Math.max(1, b - a)) as string);
          }
          html.style.setProperty('--climate', c);
        };
        return ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => apply(self.scroll()),
          onRefresh: (self) => apply(self.scroll()),
        });
      };
      const marker = (trigger: Element, start: string, end: string) => ScrollTrigger.create({ trigger, start, end });
      const products = document.getElementById('products')!;

      const mm = gsap.matchMedia();

      mm.add(MQ.pinned, () => {
        const el = track.current!;
        const distance = () => Math.max(el.scrollWidth - window.innerWidth, window.innerWidth * 0.5);

        const enter = marker(root.current!, 'top 85%', 'top top');

        const hz = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance() * 1.25}`,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Chapter change: blush → sage as Neem slides in (neem panel left edge 75% → 15% of viewport)
        const pin = hz.scrollTrigger!;
        const leave = marker(products, 'top 95%', 'top 40%');
        drive(() => {
          const span = pin.end - pin.start;
          return [
            [enter.start, enter.end, CLIMATE.paper, CLIMATE.rose],
            [pin.start + span * 0.25, pin.start + span * 0.85, CLIMATE.rose, CLIMATE.neem],
            [leave.start, leave.end, CLIMATE.neem, CLIMATE.paper],
          ];
        });

        // Progress rule
        gsap.fromTo('[data-progress]', { scaleX: 0.5 }, {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: '[data-chapter="neem"]', containerAnimation: hz, start: 'left right', end: 'left left', scrub: true },
        });

        // Kinetic giant words drift against the travel direction (parallax inside the track)
        gsap.utils.toArray<HTMLElement>('[data-giant]').forEach((w) => {
          gsap.fromTo(w, { xPercent: 18 }, {
            xPercent: -18, ease: 'none',
            scrollTrigger: { trigger: w.closest('[data-chapter]'), containerAnimation: hz, start: 'left right', end: 'right left', scrub: true },
          });
        });

        // Neem chapter reveals tied to horizontal travel
        gsap.fromTo('[data-chapter="neem"] [data-frame]', { clipPath: 'inset(0% 100% 0% 0% round 10px)' }, {
          clipPath: 'inset(0% 0% 0% 0% round 10px)', ease: 'none',
          scrollTrigger: { trigger: '[data-chapter="neem"]', containerAnimation: hz, start: 'left 85%', end: 'left 25%', scrub: true },
        });
        gsap.from('[data-chapter="neem"] [data-draw]', {
          drawSVG: '0%', ease: 'none', stagger: 0.01,
          scrollTrigger: { trigger: '[data-chapter="neem"]', containerAnimation: hz, start: 'left 80%', end: 'left 5%', scrub: true },
        });
        gsap.from('[data-chapter="neem"] [data-copy] > *', {
          y: 40, opacity: 0, stagger: 0.08, ease: 'none',
          scrollTrigger: { trigger: '[data-chapter="neem"]', containerAnimation: hz, start: 'left 55%', end: 'left 15%', scrub: true },
        });

        // Rose chapter: drawn on arrival, organic mask breathes
        gsap.from('[data-chapter="rose"] [data-draw]', {
          drawSVG: '0%', stagger: 0.02, duration: 2.4, ease: 'power2.inOut',
          scrollTrigger: { trigger: root.current, start: 'top 55%', once: true },
        });
        gsap.fromTo('[data-blob]', { borderRadius: '50% 50% 50% 50% / 50% 50% 50% 50%', scale: 0.8 }, {
          borderRadius: '58% 42% 47% 53% / 46% 58% 42% 54%', scale: 1, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top top', scrub: true },
        });
        gsap.to('[data-blob]', {
          borderRadius: '44% 56% 60% 40% / 58% 40% 60% 42%', ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance() * 0.6}`, scrub: true },
        });
      });

      mm.add(`${MQ.stacked}, ${MQ.reduce}`, () => {
        const q = (sel: string) => root.current!.querySelector(sel)!;
        const a = marker(q('[data-chapter="rose"]'), 'top 80%', 'top 30%');
        const b = marker(q('[data-chapter="neem"]'), 'top 80%', 'top 30%');
        const c = marker(products, 'top 90%', 'top 40%');
        drive(() => [
          [a.start, a.end, CLIMATE.paper, CLIMATE.rose],
          [b.start, b.end, CLIMATE.rose, CLIMATE.neem],
          [c.start, c.end, CLIMATE.neem, CLIMATE.paper],
        ]);
        if (window.matchMedia(MQ.motion).matches) {
          gsap.utils.toArray<HTMLElement>('[data-chapter]').forEach((ch) => {
            gsap.from(ch.querySelectorAll('[data-draw]'), {
              drawSVG: '0%', duration: 2, stagger: 0.02, ease: 'power2.inOut',
              scrollTrigger: { trigger: ch, start: 'top 70%', once: true },
            });
          });
        }
      });

      return () => html.style.setProperty('--climate', CLIMATE.paper);
    },
    { scope: root },
  );

  return (
    <section id="ingredients" ref={root} aria-labelledby="ingredients-title" className="relative hz:h-[100svh] hz:overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden hz:block">
        <div className="container-x flex items-center justify-between pt-[104px]">
          <SectionLabel n="03" text="The botanicals" />
          <div className="label flex items-center gap-4 text-ink-soft" aria-hidden>
            <span>Rose</span>
            <span className="relative block h-px w-28 bg-ink/15">
              <span data-progress className="absolute inset-0 origin-left bg-ink" style={{ transform: 'scaleX(0.5)' }} />
            </span>
            <span>Neem</span>
          </div>
        </div>
      </div>

      <h2 id="ingredients-title" className="sr-only">
        The botanicals: paneer rose and neem
      </h2>

      <div ref={track} className="flex flex-col hz:h-full hz:w-max hz:flex-row">
        {/* ——— ROSE ——— */}
        <article data-chapter="rose" aria-label="Paneer rose" className="relative flex min-h-[100svh] w-full shrink-0 items-center overflow-hidden py-28 hz:h-full hz:w-screen hz:py-0">
          <span data-giant aria-hidden className="display pointer-events-none absolute -bottom-[0.18em] left-[2vw] select-none text-[clamp(9rem,34vw,34rem)] italic leading-none text-rose-ink/[0.12]">
            Rose
          </span>
          <div className="container-x relative grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div data-copy className="order-2 flex flex-col gap-6 lg:order-1 lg:col-span-4 lg:col-start-1">
              <SectionLabel n="03" text="The botanicals" className="hz:hidden" />
              <div className="text-rose-ink">
                <SpecimenLabel plate="Plate 01" name="Paneer rose" />
              </div>
              <h3 className="display text-[length:var(--fs-display-m)] leading-[0.95]">
                Soft, romantic, <em>quietly floral.</em>
              </h3>
              <p className="max-w-[40ch] text-[length:var(--fs-body-l)] text-ink-soft">
                Real paneer rose petals are set inside every HAB Rose bar, with a rose fragrance essence for a gentle
                floral character. Each bar holds its petals a little differently.
              </p>
              <dl className="grid max-w-[40ch] grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-rose-ink/25 pt-5 text-sm">
                <dt className="label text-rose-ink">Botanical</dt>
                <dd>Real paneer rose petals</dd>
                <dt className="label text-rose-ink">Fragrance</dt>
                <dd>Rose fragrance essence</dd>
              </dl>
            </div>

            <div className="relative order-1 lg:order-2 lg:col-span-6 lg:col-start-6">
              <div data-blob className="relative mx-auto aspect-[3/2] w-full overflow-hidden lg:aspect-[4/3.4]" style={{ borderRadius: '58% 42% 47% 53% / 46% 58% 42% 54%' }}>
                <Picture
                  src="ingredients/rose-macro"
                  alt="Extreme close-up of rose petals with a single droplet of water."
                  sizes="(min-width: 1024px) 50vw, 92vw"
                  className="block h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 left-0 w-[34%] overflow-hidden rounded-[28px] border-[6px] border-rose-blush lg:-bottom-10 lg:-left-[6%] lg:w-[30%]">
                <Picture
                  src="textures/soap-texture"
                  alt="Macro of a rose bar's cut edge: petals suspended at different depths in the clear soap."
                  sizes="(min-width: 1024px) 15vw, 32vw"
                  className="block aspect-square w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
              <div aria-hidden className="pointer-events-none absolute -right-6 -top-16 w-[44%] text-rose-ink lg:-right-[12%] lg:-top-[18%] lg:w-[46%]">
                <RoseSprig strokeWidth={1} />
              </div>
            </div>
          </div>
        </article>

        {/* ——— NEEM ——— */}
        <article data-chapter="neem" aria-label="Neem" className="relative flex min-h-[100svh] w-full shrink-0 items-center overflow-hidden py-28 hz:h-full hz:w-screen hz:py-0">
          <span data-giant aria-hidden className="display pointer-events-none absolute -top-[0.12em] right-[2vw] select-none text-[clamp(9rem,34vw,34rem)] leading-none text-neem-ink/[0.12]">
            Neem
          </span>
          <div className="container-x relative grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="relative lg:col-span-6 lg:col-start-1">
              <div aria-hidden className="text-neem-ink lg:absolute lg:-left-[6%] lg:-top-[30%] lg:w-[70%]">
                <NeemSprig strokeWidth={1} className="mx-auto w-[70%] lg:w-full" />
              </div>
              <div data-frame className="relative ml-auto mt-[-18%] aspect-[3/2] w-[84%] overflow-hidden rounded-[10px] shadow-[var(--shadow-bar)] lg:mt-[18%] lg:w-[78%]">
                <Picture
                  src="ingredients/neem-macro"
                  alt="Extreme close-up of fresh neem leaves, their serrated edges and veins in soft daylight."
                  sizes="(min-width: 1024px) 38vw, 80vw"
                  className="block h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 left-0 w-[40%] overflow-hidden rounded-[10px] border-[6px] border-neem-sage lg:-bottom-16 lg:left-[2%] lg:w-[36%]">
                <Picture
                  src="textures/neem-bar-detail"
                  alt="Close-up of the neem bar: whole neem leaves suspended in pale green soap."
                  sizes="(min-width: 1024px) 16vw, 38vw"
                  className="block aspect-[52/37] w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>

            <div data-copy className="mt-10 flex flex-col gap-6 lg:col-span-4 lg:col-start-8 lg:mt-0">
              <div className="text-neem-ink">
                <SpecimenLabel plate="Plate 02" name="Neem" latin="Azadirachta indica" />
              </div>
              <h3 className="display text-[length:var(--fs-display-m)] leading-[0.95]">
                Fresh, earthy, <em>grounded.</em>
              </h3>
              <p className="max-w-[40ch] text-[length:var(--fs-body-l)] text-ink-soft">
                Real neem leaves are set inside every HAB Neem bar, with a neem fragrance essence for a fresh, green
                character. Every leaf settles into the bar in its own way.
              </p>
              <dl className="grid max-w-[40ch] grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-neem-ink/25 pt-5 text-sm">
                <dt className="label text-neem-ink">Botanical</dt>
                <dd>Real neem leaves</dd>
                <dt className="label text-neem-ink">Fragrance</dt>
                <dd>Neem fragrance essence</dd>
              </dl>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
