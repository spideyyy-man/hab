import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react';
import { cartCount, cartReducer, cartSubtotalPaise, initialCart, sanitize, type CartState } from './cartReducer';

const STORAGE_KEY = 'hab.cart.v1';

interface CartContextValue {
  state: CartState;
  count: number;
  subtotalPaise: number;
  add: (variantId: string, qty?: number) => void;
  setQty: (variantId: string, qty: number) => void;
  remove: (variantId: string) => void;
  clear: () => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function load(): CartState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? sanitize(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  // Start empty on both server and client so the prerendered HTML hydrates cleanly,
  // then restore the saved bag right after mount.
  const [state, dispatch] = useReducer(cartReducer, initialCart);
  const [isOpen, setOpen] = useState(false);
  const persistReady = useRef(false);

  useEffect(() => {
    const saved = load();
    if (saved) dispatch({ type: 'hydrate', state: saved });
  }, []);

  useEffect(() => {
    // Skip the mount run: it would overwrite the saved bag with the initial empty one
    // before the restore above has re-rendered.
    if (!persistReady.current) {
      persistReady.current = true;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable (private mode) — cart still works in memory */
    }
  }, [state]);

  const add = useCallback((variantId: string, qty = 1) => dispatch({ type: 'add', variantId, qty }), []);
  const setQty = useCallback((variantId: string, qty: number) => dispatch({ type: 'setQty', variantId, qty }), []);
  const remove = useCallback((variantId: string) => dispatch({ type: 'remove', variantId }), []);
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({
      state,
      count: cartCount(state),
      subtotalPaise: cartSubtotalPaise(state),
      add,
      setQty,
      remove,
      clear,
      isOpen,
      open,
      close,
    }),
    [state, add, setQty, remove, clear, isOpen, open, close],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
