import { describe, expect, it } from 'vitest';
import { cartCount, cartReducer, cartSubtotalPaise, initialCart, MAX_QTY, sanitize } from '../src/state/cartReducer';

const add = (variantId: string, qty?: number) => ({ type: 'add' as const, variantId, qty });

describe('cartReducer', () => {
  it('adds a new line with qty 1 by default', () => {
    const s = cartReducer(initialCart, add('rose-single'));
    expect(s.lines).toEqual([{ variantId: 'rose-single', qty: 1 }]);
  });

  it('merges repeated adds of the same variant', () => {
    let s = cartReducer(initialCart, add('rose-single', 2));
    s = cartReducer(s, add('rose-single', 3));
    expect(s.lines).toEqual([{ variantId: 'rose-single', qty: 5 }]);
  });

  it('keeps variants of the same product as separate lines', () => {
    let s = cartReducer(initialCart, add('neem-single'));
    s = cartReducer(s, add('neem-trio'));
    expect(s.lines.map((l) => l.variantId)).toEqual(['neem-single', 'neem-trio']);
  });

  it('ignores unknown variants', () => {
    expect(cartReducer(initialCart, add('lavender-single'))).toBe(initialCart);
  });

  it('caps quantity at MAX_QTY', () => {
    let s = cartReducer(initialCart, add('rose-single', MAX_QTY));
    s = cartReducer(s, add('rose-single', 5));
    expect(s.lines[0].qty).toBe(MAX_QTY);
  });

  it('setQty to 0 removes the line', () => {
    let s = cartReducer(initialCart, add('rose-single', 2));
    s = cartReducer(s, { type: 'setQty', variantId: 'rose-single', qty: 0 });
    expect(s.lines).toEqual([]);
  });

  it('setQty clamps negatives, decimals and NaN', () => {
    let s = cartReducer(initialCart, add('rose-single', 2));
    s = cartReducer(s, { type: 'setQty', variantId: 'rose-single', qty: 3.9 });
    expect(s.lines[0].qty).toBe(3);
    s = cartReducer(s, { type: 'setQty', variantId: 'rose-single', qty: Number.NaN });
    expect(s.lines).toEqual([]);
  });

  it('computes count and subtotal from placeholder prices', () => {
    let s = cartReducer(initialCart, add('rose-single', 2)); // 2 × 34900
    s = cartReducer(s, add('neem-trio')); // 1 × 94900
    expect(cartCount(s)).toBe(3);
    expect(cartSubtotalPaise(s)).toBe(2 * 34900 + 94900);
  });
});

describe('sanitize (persisted cart)', () => {
  it('rejects garbage', () => {
    expect(sanitize('nope')).toEqual(initialCart);
    expect(sanitize({ lines: 'x' })).toEqual(initialCart);
    expect(sanitize(null)).toEqual(initialCart);
  });

  it('drops unknown variants, bad quantities and duplicates', () => {
    const s = sanitize({
      lines: [
        { variantId: 'rose-single', qty: 2 },
        { variantId: 'rose-single', qty: 4 },
        { variantId: 'ghost', qty: 1 },
        { variantId: 'neem-single', qty: -3 },
        { variantId: 'neem-trio', qty: 999 },
      ],
    });
    expect(s.lines).toEqual([
      { variantId: 'rose-single', qty: 2 },
      { variantId: 'neem-trio', qty: MAX_QTY },
    ]);
  });
});
