import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { findVariant, formatINR } from '../../data/products';
import { gsap, prefersReducedMotion } from '../../motion/gsap';
import { scrollToId, setScrollLocked } from '../../motion/scroll';
import { useCart } from '../../state/cart';
import { Picture } from '../ui/Picture';
import { Button } from '../ui/Button';
import { QuantityStepper } from '../ui/QuantityStepper';

/** Bag drawer (native modal dialog). Local state only — no checkout or payment. */
export function CartDrawer() {
  const { state, isOpen, close, setQty, remove, subtotalPaise, count } = useCart();
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (isOpen && !d.open) {
      setNotice(false);
      d.showModal();
      setScrollLocked(true);
      if (!prefersReducedMotion()) gsap.fromTo(panel.current, { xPercent: 100 }, { xPercent: 0, duration: 0.7, ease: 'hab.silk' });
    } else if (!isOpen && d.open) {
      if (prefersReducedMotion()) d.close();
      else gsap.to(panel.current, { xPercent: 100, duration: 0.45, ease: 'hab.pour', onComplete: () => d.close() });
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialog}
      className="hab-dialog fixed inset-y-0 left-auto right-0 h-dvh w-[min(100vw,460px)]"
      aria-labelledby="bag-title"
      onClose={() => {
        setScrollLocked(false);
        close();
      }}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div ref={panel} className="flex h-full flex-col bg-paper">
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <h2 id="bag-title" className="display text-3xl">
            Your bag <span className="text-lg text-ink-soft">({count})</span>
          </h2>
          <button type="button" onClick={close} className="inline-grid size-11 place-items-center rounded-full hover:bg-ink/5" aria-label="Close bag">
            <X size={20} strokeWidth={1.4} aria-hidden />
          </button>
        </div>

        {state.lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-6 px-6">
            <p className="display text-4xl leading-tight">
              Your bag is <em>empty.</em>
            </p>
            <p className="text-ink-soft">Start with HAB Rose or HAB Neem.</p>
            <Button
              onClick={() => {
                close();
                setTimeout(() => scrollToId('collection'), 450);
              }}
            >
              Shop the collection
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6" aria-label="Items in bag">
              {state.lines.map((line) => {
                const found = findVariant(line.variantId);
                if (!found) return null;
                const { product, variant } = found;
                return (
                  <li key={line.variantId} className="flex gap-4 py-5">
                    <Picture
                      src={product.image as 'products/hab-rose'}
                      alt=""
                      sizes="88px"
                      className="block size-[88px] shrink-0 overflow-hidden rounded-2xl"
                      imgClassName="h-full w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col gap-2">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="display text-xl leading-none">{product.name}</p>
                        <p className="text-sm tabular-nums">{formatINR(variant.pricePaise * line.qty)}</p>
                      </div>
                      <p className="text-sm text-ink-soft">{variant.label}</p>
                      <div className="mt-1 flex items-center justify-between">
                        <QuantityStepper size="sm" min={1} value={line.qty} onChange={(n) => setQty(line.variantId, n)} label={`${product.name} ${variant.label} quantity`} />
                        <button type="button" onClick={() => remove(line.variantId)} className="label min-h-11 px-2 text-ink-soft underline-offset-4 hover:underline">
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-ink/10 px-6 py-6">
              <div className="flex items-baseline justify-between">
                <span className="label">Subtotal</span>
                <span className="display text-2xl tabular-nums">{formatINR(subtotalPaise)}</span>
              </div>
              <p className="mt-1 text-xs text-ink-soft">Placeholder prices. Shipping and taxes are not calculated.</p>
              <div className="mt-5" />
              <Button fullWidth size="lg" onClick={() => setNotice(true)}>
                Checkout
              </Button>
              <p role="status" aria-live="polite" className="mt-4 min-h-[3lh] text-sm text-ink-soft">
                {notice && 'Checkout is not connected yet. This is a demo bag: no order is placed and no payment is taken.'}
              </p>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
