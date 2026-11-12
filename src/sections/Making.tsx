import { useRef, type ComponentType } from 'react';
import { gsap, MQ, ScrollTrigger, useGSAP } from '../motion/gsap';
import { MakeFinished, MakeInclusions, MakeMelt, MakePour, MakePrepare, type ArtProps } from '../components/art/Botanicals';
import { Picture, type ImageKey } from '../components/ui/Picture';
import { SplitReveal } from '../components/motion/SplitReveal';
import { SectionLabel } from '../components/ui/SectionLabel';

type Step = { n: string; title: string; body: string; Icon: ComponentType<ArtProps>; photo?: { src: ImageKey; alt: string } };

const STEPS: Step[] = [
  { n: '01', title: 'Prepare the base', body: 'A clear melt-and-pour soap base is cut into small pieces, ready to melt.', Icon: MakePrepare },
  { n: '02', title: 'Melt', body: 'The base is gently melted until it turns fluid and clear.', Icon: MakeMelt, photo: { src: 'making/melt', alt: 'Illustrative image: clear soap base cubes melting in a double boiler, with bowls of rose petals and neem leaves beside it.' } },
  { n: '03', title: 'Pour', body: 'With its fragrance essence, the melted base is poured into bar moulds.', Icon: MakePour, photo: { src: 'making/pour', alt: 'Illustrative image: melted clear soap being poured into a silicone bar mould.' } },
  { n: '04', title: 'Set the botanicals', body: 'Real paneer rose petals or neem leaves are placed into the soap, so they rest inside the bar.', Icon: MakeInclusions, photo: { src: 'making/inclusions', alt: 'Illustrative image: rose petals and neem leaves being placed into freshly poured soap in moulds.' } },
  { n: '05', title: 'The finished bar', body: 'Once set, each bar is released from its mould. No two are quite the same.', Icon: MakeFinished, photo: { src: 'making/finished', alt: 'Illustrative image: a row of finished rose and neem bars resting on parchment in window light.' } },
];

/**
 * 05 — The Making. Desktop: pinned, steps travel sideways while a hand-drawn
 * thread connects them (DrawSVG scrubbed to progress). Pictograms draw themselves
 * as each step arrives. Process photos are AI-generated and captioned as illustrative —
 * they are never presented as documentary photographs of HAB's workspace.
 */
export function Making() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.pinned, () => {
        const el = track.current!;
        // Never 0: a zero-length pin can be left behind un-reverted (seen under React StrictMode).
        const distance = () => Math.max(el.scrollWidth - el.parentElement!.clientWidth, window.innerWidth * 0.5);
        const tl = gsap.timeline({ paused: true });
        tl.to(el, { x: () => -distance(), ease: 'none' }, 0).fromTo('[data-thread]', { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none' }, 0);
        ScrollTrigger.create({
          trigger: root.current,
          animation: tl,
          start: 'top top',
          end: () => `+=${distance() * 1.1}`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          invalidateOnRefresh: true,
        });

        gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
          gsap.from(step.querySelectorAll('[data-draw]'), {
            drawSVG: '0%',
            ease: 'none',
            stagger: 0.04,
            scrollTrigger: { trigger: step, containerAnimation: tl, start: 'left 95%', end: 'left 72%', scrub: true },
          });
          gsap.from(step.querySelector('[data-num]'), {
            yPercent: 100,
            ease: 'none',
            scrollTrigger: { trigger: step, containerAnimation: tl, start: 'left 100%', end: 'left 78%', scrub: true },
          });
        });
      });

      mm.add(MQ.stacked, () => {
        gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
          gsap.from(step.querySelectorAll('[data-draw]'), {
            drawSVG: '0%', duration: 1.6, stagger: 0.04, ease: 'power2.inOut',
            scrollTrigger: { trigger: step, start: 'top 80%', once: true },
          });
        });
        gsap.fromTo('[data-vthread]', { scaleY: 0 }, {
          scaleY: 1, ease: 'none', transformOrigin: 'top',
          scrollTrigger: { trigger: track.current, start: 'top 70%', end: 'bottom 70%', scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="making"
      ref={root}
      aria-labelledby="making-title"
      className="relative overflow-hidden bg-cream py-[var(--section-pad)] hz:h-[100svh] hz:py-0"
    >
      <div className="hz:flex hz:h-full hz:flex-col hz:justify-center">
      <div className="container-x flex flex-col gap-6 hz:flex-row hz:items-end hz:justify-between">
        <div>
          <SectionLabel n="05" text="The making" />
          <SplitReveal id="making-title" className="display mt-6 text-[length:var(--fs-display-m)] uppercase">
            Made by hand, <em className="normal-case">step by step.</em>
          </SplitReveal>
        </div>
        <p className="max-w-[38ch] text-sm text-ink-soft">
          Process images are AI-generated illustrations. They are not photographs of HAB’s workspace.
        </p>
      </div>

      <div className="relative mt-14 hz:mt-12 hzs:mt-6">
        {/* desktop thread */}
        <svg aria-hidden className="pointer-events-none absolute left-0 top-[38px] hidden h-12 w-full hz:block" viewBox="0 0 1000 40" preserveAspectRatio="none" fill="none">
          <path data-thread d="M0 20 C 80 2, 160 38, 250 20 S 420 2, 500 20 S 670 38, 750 20 S 920 2, 1000 20" stroke="var(--ink)" strokeOpacity="0.35" strokeWidth="1.2" />
        </svg>
        {/* mobile thread */}
        <span data-vthread aria-hidden className="absolute bottom-0 left-[calc(var(--gutter)+22px)] top-0 w-px bg-ink/25 hz:hidden" />

        <ol
          ref={track}
          className="container-x relative flex flex-col gap-14 hz:w-max hz:flex-row hz:gap-6 hz:pr-[30vw]"
        >
          {STEPS.map(({ n, title, body, Icon, photo }) => (
            <li
              key={n}
              data-step
              className="relative max-w-[680px] pl-16 hz:flex hz:w-[clamp(320px,30vw,460px)] hz:shrink-0 hz:flex-col hz:pl-0"
            >
              <span className="absolute left-[14px] top-1 grid size-4 place-items-center rounded-full bg-cream hz:relative hz:left-0 hz:top-0 hz:mb-10 hz:mt-[30px] hzs:mb-5">
                <span className="size-2 rounded-full bg-ink" />
              </span>
              <div className="rounded-[var(--radius-bar)] bg-paper p-7 hz:min-h-[min(56vh,520px)] hz:flex-1 hz:p-9 hzs:min-h-0 hzs:p-6">
                <div className="flex items-start justify-between gap-6">
                  <span className="block overflow-hidden">
                    <span data-num className="display block text-[clamp(3rem,5vw,5rem)] leading-none hzs:text-[2.75rem]">
                      {n}
                    </span>
                  </span>
                  <Icon className={`${photo ? 'size-16 lg:size-20' : 'size-24 lg:size-28'} text-ink`} aria-hidden />
                </div>
                {photo && (
                  <figure className="relative mt-6 overflow-hidden rounded-2xl hzs:mt-4">
                    <Picture
                      src={photo.src}
                      alt={photo.alt}
                      sizes="(min-width: 1024px) 28vw, 80vw"
                      className="block"
                      imgClassName="aspect-[16/10] w-full object-cover hzs:aspect-[2/1]"
                    />
                    <figcaption className="absolute bottom-2 left-2 rounded-full bg-paper/85 px-2.5 py-1 text-xs uppercase tracking-[0.12em] text-ink-soft backdrop-blur">
                      Illustrative
                    </figcaption>
                  </figure>
                )}
                <h3 className={`display ${photo ? 'mt-6' : 'mt-10'} text-[length:var(--fs-h3)] leading-tight hzs:mt-4`}>{title}</h3>
                <p className="mt-3 max-w-[34ch] text-ink-soft hzs:mt-2 hzs:text-sm">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      </div>
    </section>
  );
}
