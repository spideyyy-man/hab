import { describe, expect, it } from 'vitest';
import { PRODUCTS, findVariant, formatINR } from '../src/data/products';
import manifest from '../src/data/image-manifest.json';

describe('product catalogue', () => {
  it('has unique variant ids across products', () => {
    const ids = PRODUCTS.flatMap((p) => p.variants.map((v) => v.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('finds a variant together with its product', () => {
    const hit = findVariant('neem-trio');
    expect(hit?.product.id).toBe('neem');
    expect(hit?.variant.label).toBe('Set of three');
    expect(findVariant('nope')).toBeUndefined();
  });

  it('flags every product as placeholder-priced', () => {
    expect(PRODUCTS.every((p) => p.placeholderPricing)).toBe(true);
  });

  it('references only images that exist in the manifest', () => {
    const keys = new Set(Object.keys(manifest));
    for (const p of PRODUCTS) {
      expect(keys.has(p.image), p.image).toBe(true);
      expect(keys.has(p.cardImage), p.cardImage).toBe(true);
    }
  });
});

describe('formatINR', () => {
  it('formats paise as whole rupees with Indian grouping', () => {
    expect(formatINR(34900)).toBe('₹349');
    expect(formatINR(284700)).toBe('₹2,847');
    expect(formatINR(10000000)).toBe('₹1,00,000');
  });
});
