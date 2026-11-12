import { findVariant } from '../data/products';

export const MAX_QTY = 10;

export interface CartLine {
  variantId: string;
  qty: number;
}

export interface CartState {
  lines: CartLine[];
}

export type CartAction =
  | { type: 'add'; variantId: string; qty?: number }
  | { type: 'setQty'; variantId: string; qty: number }
  | { type: 'remove'; variantId: string }
  | { type: 'clear' }
  | { type: 'hydrate'; state: CartState };

const clampQty = (n: number) => Math.max(0, Math.min(MAX_QTY, Math.floor(Number.isFinite(n) ? n : 0)));

export const initialCart: CartState = { lines: [] };

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      if (!findVariant(action.variantId)) return state; // unknown variant → ignore
      const add = clampQty(action.qty ?? 1);
      if (add === 0) return state;
      const existing = state.lines.find((l) => l.variantId === action.variantId);
      if (existing) {
        return {
          lines: state.lines.map((l) =>
            l.variantId === action.variantId ? { ...l, qty: clampQty(l.qty + add) } : l,
          ),
        };
      }
      return { lines: [...state.lines, { variantId: action.variantId, qty: add }] };
    }
    case 'setQty': {
      const qty = clampQty(action.qty);
      if (qty === 0) return { lines: state.lines.filter((l) => l.variantId !== action.variantId) };
      return { lines: state.lines.map((l) => (l.variantId === action.variantId ? { ...l, qty } : l)) };
    }
    case 'remove':
      return { lines: state.lines.filter((l) => l.variantId !== action.variantId) };
    case 'clear':
      return initialCart;
    case 'hydrate':
      return sanitize(action.state);
    default:
      return state;
  }
}

/** Defensive parse of persisted data (localStorage is user-controlled input). */
export function sanitize(raw: unknown): CartState {
  if (!raw || typeof raw !== 'object' || !Array.isArray((raw as CartState).lines)) return initialCart;
  const lines: CartLine[] = [];
  for (const l of (raw as CartState).lines) {
    if (!l || typeof l.variantId !== 'string' || !findVariant(l.variantId)) continue;
    const qty = clampQty(Number(l.qty));
    if (qty > 0 && !lines.some((x) => x.variantId === l.variantId)) lines.push({ variantId: l.variantId, qty });
  }
  return { lines };
}

export const cartCount = (s: CartState) => s.lines.reduce((n, l) => n + l.qty, 0);

export const cartSubtotalPaise = (s: CartState) =>
  s.lines.reduce((sum, l) => sum + (findVariant(l.variantId)?.variant.pricePaise ?? 0) * l.qty, 0);
