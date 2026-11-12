import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCTS, formatINR, type Product } from '../data/products';
import { gsap, MQ, useGSAP } from '../motion/gsap';
import { flyToCart } from '../motion/flyToCart';
import { useCart } from '../state/cart';
import { useProductDialog } from '../state/productDialog';
import { Picture, type ImageKey } from '../components/ui/Picture';
import { Button } from '../components/ui/Button';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { VariantPicker } from '../components/ui/VariantPicker';
import { SplitReveal } from '../components/motion/SplitReveal';
import { SectionLabel } from '../components/ui/SectionLabel';

/** 06 — Interactive collection: variant, quantity, add, details. */
export function Collection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo('[data-banner] img', { yPercent: -6, scale: 1.14 }, {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: '[data-banner]', start: 'top bottom', end: 'bottom top', scrub: true },
        });
        gsap.from('[data-card]', {
          y: 90,
          opacity: 0,
          stagger: 0.15,
          duration: 1.3,
          scrollTrigger: { trigger: '[data-cards]', start: 'top 85%', once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="collection" ref={root} aria-labelledby="collection-title" className="relative py-[var(--section-pad)]">
      <div className="container-x">
        {/* Banner: the botanical background's open left side carries the heading */}
        <div data-banner className="relative overflow-hidden rounded-[40px] bg-cream">
          <Picture
            src="backgrounds/botanical"
            alt=""
            sizes="96vw"
            className="absolute inset-0 block h-full w-full"
            imgClassName="h-full w-full object-cover object-right"
          />
          <div className="relative px-6 py-14 md:px-12 md:py-20 lg:px-16 lg:py-28">
            <SectionLabel n="06" text="Shop the collection" />
            <SplitReveal id="collection-title" className="display mt-6 max-w-[70%] text-[length:var(--fs-display-l)] uppercase">
              The <em className="normal-case">collection.</em>
            </SplitReveal>
          </div>
        </div>
        <p className="mt-5 max-w-[60ch] text-sm text-ink-soft">
          Prices, weights and availability shown here are placeholders for demonstration. Checkout is not connected.
        </p>

        <ul data-cards className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <li key={p.id} data-card>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProductCard({ product: p }: { product: Product }) {
  const [variantId, setVariantId] = useState(p.variants[0].id);
  const [qty, setQty] = useState(1);
  const img = useRef<HTMLImageElement>(null);
  const addBtn = useRef<HTMLButtonElement>(null);
  const { add } = useCart();
  const { openProduct } = useProductDialog();
  const variant = p.variants.find((v) => v.id === variantId)!;
  const key = p.cardImage as ImageKey;

  return (
    <article className="group flex flex-col gap-6" style={{ '--chip-ink': p.theme.ink } as React.CSSProperties}>
      <button
        type="button"
        onClick={() => openProduct(p.id, img.current)}
        className="relative block overflow-hidden rounded-[var(--radius-bar)] text-left"
        style={{ background: p.theme.wash }}
        aria-label={`View details for ${p.name}`}
        data-cursor="view"
      >
        <Picture
          src={key}
          alt={p.cardImageAlt}
          sizes="(min-width: 768px) 46vw, 92vw"
          imgRef={img}
          flipId={`card-${p.id}`}
          className="block aspect-[4/4.4] w-full"
          imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.04]"
        />
        <span className="label absolute left-5 top-5 rounded-full bg-paper/85 px-3 py-1.5 backdrop-blur" style={{ color: p.theme.ink }}>
          {p.plate}
        </span>
        <span className="absolute bottom-5 right-5 inline-grid size-12 place-items-center rounded-full bg-paper/90 transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight size={18} strokeWidth={1.4} aria-hidden />
        </span>
      </button>

      <div className="flex items-baseline justify-between gap-4">
        <h3 className="display text-[length:var(--fs-h3)] leading-none">{p.name}</h3>
        <p className="tabular-nums">
          {formatINR(variant.pricePaise)}
          <span className="ml-2 align-middle text-xs uppercase tracking-[0.12em] text-ink-soft">sample</span>
        </p>
      </div>
      <p className="-mt-3 text-ink-soft">{p.short}</p>

      <VariantPicker variants={p.variants} value={variantId} onChange={setVariantId} label={p.name} ink={p.theme.ink} showWeight />

      <div className="flex flex-wrap items-center gap-3">
        <QuantityStepper value={qty} onChange={setQty} label={`${p.name} quantity`} />
        <Button
          ref={addBtn}
          tone={p.id === 'rose' ? 'rose' : 'neem'}
          onClick={() => {
            add(variant.id, qty);
            flyToCart(addBtn.current, p.id === 'rose' ? '#d9b2a8' : '#a7ae86');
            setQty(1);
          }}
        >
          Add to bag · {formatINR(variant.pricePaise * qty)}
        </Button>
      </div>
    </article>
  );
}
