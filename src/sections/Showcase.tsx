import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCTS, formatINR, type Product } from '../data/products';
import { gsap, MQ, useGSAP } from '../motion/gsap';
import { flyToCart } from '../motion/flyToCart';
import { useCart } from '../state/cart';
import { useProductDialog } from '../state/productDialog';
import { Picture, imageSize } from '../components/ui/Picture';
import { Button } from '../components/ui/Button';
import { SplitReveal } from '../components/motion/SplitReveal';
import { SectionLabel } from '../components/ui/SectionLabel';

/**
 * 04 — Product showcase. Each bar gets a stage in its own colour world.
 * Interaction: pointer tilt + a botanical "loupe" that magnifies the petals or
 * leaves inside the bar — the hover exists to let you inspect what makes it HAB.
 */
export function Showcase() {
  return (
    <section id="products" aria-labelledby="products-title" className="relative py-[var(--section-pad)]">
      <div className="container-x">
        <SectionLabel n="04" text="The soaps" />
        <SplitReveal id="products-title" className="display mt-8 max-w-[14ch] text-[length:var(--fs-display-l)] uppercase">
          Two bars. <em className="normal-case">Two moods.</em>
        </SplitReveal>
      </div>
      <div className="mt-20 flex flex-col gap-32 lg:mt-28 lg:gap-48">
        {PRODUCTS.map((p, i) => (
          <ProductStage key={p.id} product={p} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

function ProductStage({ product: p, flip }: { product: Product; flip: boolean }) {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const loupe = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const addBtn = useRef<HTMLButtonElement>(null);
  const { add } = useCart();
  const { openProduct } = useProductDialog();
  const single = p.variants[0];
  const key = p.image as 'products/hab-rose' | 'products/hab-neem';
  const full = imageSize(key);

  useGSAP(
    (_ctx, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          frame.current,
          { clipPath: 'inset(30% 8% 0% 8% round 200px)', y: 80 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 40px)',
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'top 25%', scrub: 0.8 },
          },
        );
        gsap.fromTo('[data-wash]', { scaleY: 0.4, transformOrigin: 'bottom' }, {
          scaleY: 1, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'top 35%', scrub: true },
        });
        gsap.from('[data-attr]', {
          y: 24, opacity: 0, stagger: 0.08, duration: 0.9,
          scrollTrigger: { trigger: '[data-attrs]', start: 'top 88%', once: true },
        });
      });

      mm.add(`${MQ.finePointer} and ${MQ.motion}`, () => {
        if (!contextSafe) return;
        const f = frame.current!;
        const l = loupe.current!;
        const rx = gsap.quickTo(f, 'rotationX', { duration: 0.8, ease: 'power3' });
        const ry = gsap.quickTo(f, 'rotationY', { duration: 0.8, ease: 'power3' });
        const lx = gsap.quickTo(l, 'x', { duration: 0.35, ease: 'power3' });
        const ly = gsap.quickTo(l, 'y', { duration: 0.35, ease: 'power3' });
        const ZOOM = 2.4;
        const SIZE = 190;

        const move = contextSafe((e: PointerEvent) => {
          const r = f.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          rx((0.5 - py) * 7);
          ry((px - 0.5) * 9);
          lx(e.clientX - r.left - SIZE / 2);
          ly(e.clientY - r.top - SIZE / 2);
          // The <img> is object-cover inside the frame; map pointer → image pixel
          const scale = Math.max(r.width / full.width, r.height / full.height);
          const w = full.width * scale * ZOOM;
          const h = full.height * scale * ZOOM;
          const offX = (full.width * scale - r.width) / 2;
          const offY = (full.height * scale - r.height) / 2;
          l.style.backgroundSize = `${w}px ${h}px`;
          l.style.backgroundPosition = `${-((e.clientX - r.left + offX) * ZOOM - SIZE / 2)}px ${-((e.clientY - r.top + offY) * ZOOM - SIZE / 2)}px`;
        });
        const enter = contextSafe(() => {
          // Fetch the full-size photo only on first hover, never on page load.
          if (!l.style.backgroundImage) l.style.backgroundImage = `url(${l.dataset.src})`;
          gsap.to(l, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'hab.silk' });
        });
        const leave = contextSafe(() => {
          rx(0);
          ry(0);
          gsap.to(l, { opacity: 0, scale: 0.6, duration: 0.3 });
        });
        gsap.set(l, { opacity: 0, scale: 0.6 });
        f.addEventListener('pointermove', move);
        f.addEventListener('pointerenter', enter);
        f.addEventListener('pointerleave', leave);
        return () => {
          f.removeEventListener('pointermove', move);
          f.removeEventListener('pointerenter', enter);
          f.removeEventListener('pointerleave', leave);
        };
      });
    },
    { scope: root },
  );

  return (
    <article
      ref={root}
      aria-labelledby={`stage-${p.id}`}
      className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8"
      style={{ '--chip-ink': p.theme.ink } as React.CSSProperties}
    >
      <div className={`relative lg:col-span-6 ${flip ? 'lg:order-2 lg:col-start-7' : 'lg:col-start-1'}`} style={{ perspective: '1200px' }}>
        <div
          data-wash
          aria-hidden
          className={`absolute -bottom-8 top-[18%] w-[86%] rounded-[40px] ${flip ? '-right-4 lg:-right-10' : '-left-4 lg:-left-10'}`}
          style={{ background: p.theme.wash }}
        />
        <div
          ref={frame}
          data-cursor="view"
          data-cursor-label="Look closer"
          className="relative mx-auto aspect-[4/5] w-[min(100%,560px)] overflow-hidden rounded-[40px] will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <Picture
            src={key}
            alt={p.imageAlt}
            sizes="(min-width: 1024px) 40vw, 92vw"
            imgRef={img}
            flipId={`product-${p.id}`}
            className="block h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
          <div
            ref={loupe}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 size-[190px] rounded-full border border-paper/70 opacity-0 shadow-[0_20px_40px_-12px_rgba(31,28,26,.45)]"
            data-src={`/images/${key}-${full.widths[full.widths.length - 1]}.webp`}
            style={{ backgroundRepeat: 'no-repeat' }}
          />
        </div>
      </div>

      <div className={`flex flex-col gap-7 lg:col-span-4 ${flip ? 'lg:order-1 lg:col-start-2' : 'lg:col-start-8'}`}>
        <p className="label" style={{ color: p.theme.ink }}>
          {p.plate} — {p.botanical}
        </p>
        <SplitReveal as="h3" id={`stage-${p.id}`} className="display text-[length:var(--fs-display-l)] leading-[0.9]">
          {p.name}
        </SplitReveal>
        <p className="display text-[length:var(--fs-h3)] italic leading-tight text-ink-soft">{p.short}</p>
        <p className="max-w-[44ch] text-ink-soft">{p.description}</p>
        <dl data-attrs className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-3 border-t border-ink/15 pt-6 text-sm">
          {[
            ['Base', p.base],
            ['Fragrance', p.fragrance],
            ['Botanical', p.inclusion],
          ].map(([k, v]) => (
            <div key={k} data-attr className="contents">
              <dt className="label" style={{ color: p.theme.ink }}>
                {k}
              </dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center gap-4">
          <Button
            ref={addBtn}
            tone={p.id === 'rose' ? 'rose' : 'neem'}
            onClick={() => {
              add(single.id);
              flyToCart(addBtn.current, p.id === 'rose' ? '#d9b2a8' : '#a7ae86');
            }}
            aria-label={`Add ${p.name}, ${single.label}, to bag`}
          >
            Add to bag · {formatINR(single.pricePaise)}*
          </Button>
          <Button variant="ghost" onClick={() => openProduct(p.id, img.current)} icon={<ArrowUpRight size={16} strokeWidth={1.4} aria-hidden />}>
            Details
          </Button>
        </div>
        <p className="text-xs text-ink-soft">*Sample price for demonstration. Final pricing to be confirmed.</p>
      </div>
    </article>
  );
}
