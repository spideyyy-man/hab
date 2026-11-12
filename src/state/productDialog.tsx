import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import type { ProductId } from '../data/products';
import { getFlip, loadFlip, type FlipState } from '../motion/flip';

interface Ctx {
  productId: ProductId | null;
  /** Open details; pass the source <img> to get a shared-element (Flip) transition. */
  openProduct: (id: ProductId, sourceImg?: HTMLImageElement | null) => void;
  closeProduct: () => void;
  flipState: React.MutableRefObject<FlipState | null>;
  /** data-flip-id of the source image; the dialog image reuses it so Flip can pair them. */
  flipId: React.MutableRefObject<string | null>;
  returnFocus: React.MutableRefObject<HTMLElement | null>;
}

const ProductDialogContext = createContext<Ctx | null>(null);

export function ProductDialogProvider({ children }: { children: ReactNode }) {
  const [productId, setProductId] = useState<ProductId | null>(null);
  const flipState = useRef<FlipState | null>(null);
  const flipId = useRef<string | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openProduct = useCallback((id: ProductId, sourceImg?: HTMLImageElement | null) => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    const Flip = getFlip();
    flipState.current = sourceImg && Flip ? Flip.getState(sourceImg) : null;
    flipId.current = sourceImg?.dataset.flipId ?? null;
    if (!Flip) void loadFlip(); // ready for the next open
    setProductId(id);
  }, []);
  const closeProduct = useCallback(() => setProductId(null), []);

  const value = useMemo(
    () => ({ productId, openProduct, closeProduct, flipState, flipId, returnFocus }),
    [productId, openProduct, closeProduct],
  );
  return <ProductDialogContext.Provider value={value}>{children}</ProductDialogContext.Provider>;
}

export function useProductDialog() {
  const ctx = useContext(ProductDialogContext);
  if (!ctx) throw new Error('useProductDialog must be used inside <ProductDialogProvider>');
  return ctx;
}
