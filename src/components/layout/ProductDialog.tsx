import { useLayoutEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { PRODUCTS, formatINR } from '../../data/products';
import { gsap, prefersReducedMotion } from '../../motion/gsap';
import { getFlip } from '../../motion/flip';
import { flyToCart } from '../../motion/flyToCart';
import { setScrollLocked } from '../../motion/scroll';
import { useCart } from '../../state/cart';
import { useProductDialog } from '../../state/productDialog';
import { Picture } from '../ui/Picture';
import { Button } from '../ui/Button';
import { QuantityStepper } from '../ui/QuantityStepper';
import { VariantPicker } from '../ui/VariantPicker';

/**
 * Product detail as a native modal <dialog> (focus trap + Esc for free).
 * Page-transition feel: the clicked product image morphs into the dialog image
 * (GSAP Flip shared-element transition) while the panel slides in.
 */
export function ProductDialog() {
  const { productId, closeProduct, flipState, flipId, returnFocus } = useProductDialog();
  const dialog = useRef<HTMLDialogElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const addBtn = useRef<HTMLButtonElement>(null);
  const { add } = useCart();
  const product = PRODUCTS.find((p) => p.id === productId) ?? null;
  const [variantId, setVariantId] = useState<string | null>(null);
  const [qty, setQty] = useState(1);

  useLayoutEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (product && !d.open) {
      setVariantId(product.variants[0].id);
      setQty(1);
      d.showModal();
      setScrollLocked(true);
      if (!prefersReducedMotion()) {
        const Flip = getFlip();
        if (Flip && flipState.current && img.current) {
          Flip.from(flipState.current, { targets: img.current, duration: 0.9, ease: 'hab.pour', absolute: true, scale: true });
        }
        gsap.from(d.querySelectorAll('[data-pd-fade]'), { y: 30, opacity: 0, stagger: 0.06, duration: 0.8, delay: 0.25 });
        gsap.from(d.querySelector('[data-pd-panel]'), { xPercent: 6, opacity: 0, duration: 0.7, ease: 'hab.silk' });
      }
    } else if (!product && d.open) {
      d.close();
    }
  }, [product, flipState]);

  const onClose = () => {
    setScrollLocked(false);
    closeProduct();
    returnFocus.current?.focus?.();
  };

  const variant = product?.variants.find((v) => v.id === variantId) ?? product?.variants[0];

  return (
    <dialog
      ref={dialog}
      className="hab-dialog fixed inset-0 m-auto h-[min(92dvh,860px)] w-[min(94vw,1180px)] overflow-hidden rounded-[var(--radius-bar)]"
      aria-labelledby="pd-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close();
      }}
    >
      {product && variant && (
        <div data-pd-panel className="grid h-full grid-cols-1 overflow-y-auto bg-paper md:grid-cols-2 md:overflow-hidden">
          <div className="relative min-h-[42vh] md:h-full" style={{ background: product.theme.wash }}>
            <Picture
              src={product.image as 'products/hab-rose'}
              alt={product.imageAlt}
              sizes="(min-width: 768px) 47vw, 94vw"
              imgRef={img}
              flipId={flipId.current ?? undefined}
              className="block h-full w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-6 p-7 md:overflow-y-auto md:p-12">
            <div className="flex items-start justify-between gap-4">
              <p data-pd-fade className="label" style={{ color: product.theme.ink }}>
                {product.plate} — {product.botanical}
              </p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="-mr-2 -mt-2 inline-grid size-11 shrink-0 place-items-center rounded-full hover:bg-ink/5"
                aria-label="Close product details"
              >
                <X size={20} strokeWidth={1.4} aria-hidden />
              </button>
            </div>
            <h2 id="pd-title" data-pd-fade className="display text-[length:var(--fs-display-m)] leading-[0.92]">
              {product.name}
            </h2>
            <p data-pd-fade className="text-ink-soft">
              {product.description}
            </p>
            <dl data-pd-fade className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-3 border-y border-ink/15 py-5 text-sm">
              <dt className="label" style={{ color: product.theme.ink }}>Base</dt>
              <dd>{product.base}</dd>
              <dt className="label" style={{ color: product.theme.ink }}>Fragrance</dt>
              <dd>{product.fragrance}</dd>
              <dt className="label" style={{ color: product.theme.ink }}>Botanical</dt>
              <dd>{product.inclusion}</dd>
              <dt className="label" style={{ color: product.theme.ink }}>Weight</dt>
              <dd>To be confirmed</dd>
            </dl>

            <div data-pd-fade>
              <VariantPicker variants={product.variants} value={variant.id} onChange={setVariantId} label={product.name} ink={product.theme.ink} />
            </div>

            <div data-pd-fade className="mt-auto flex flex-wrap items-center gap-3 pt-2">
              <QuantityStepper value={qty} onChange={setQty} label={`${product.name} quantity`} />
              <Button
                ref={addBtn}
                tone={product.id === 'rose' ? 'rose' : 'neem'}
                onClick={() => {
                  add(variant.id, qty);
                  flyToCart(addBtn.current, product.id === 'rose' ? '#d9b2a8' : '#a7ae86');
                }}
              >
                Add to bag · {formatINR(variant.pricePaise * qty)}*
              </Button>
            </div>
            <p data-pd-fade className="text-xs text-ink-soft">
              *Sample price for demonstration only. Imagery is AI-generated concept art.
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
