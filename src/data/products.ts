/**
 * Product catalogue.
 *
 * ⚠ PLACEHOLDER DATA — every field marked `placeholder` is NOT confirmed by HAB.
 *   Prices, weight and availability must be supplied by the business before launch.
 *   No skincare, medical or certification claims are made anywhere in this file.
 */

export type ProductId = 'rose' | 'neem';

export interface Variant {
  id: string;
  label: string;
  /** Price in paise. PLACEHOLDER — sample value for demo only. */
  pricePaise: number;
  /** PLACEHOLDER — weight not confirmed. */
  weightLabel: string;
}

export interface Product {
  id: ProductId;
  name: string;
  short: string;
  description: string;
  botanical: string;
  plate: string;
  fragrance: string;
  inclusion: string;
  base: string;
  theme: { ink: string; wash: string; accent: string };
  image: string;
  imageAlt: string;
  /** Editorial composition used on collection cards. */
  cardImage: string;
  cardImageAlt: string;
  variants: Variant[];
  /** Always true until real pricing exists. */
  placeholderPricing: true;
}

export const PRODUCTS: Product[] = [
  {
    id: 'rose',
    name: 'HAB Rose',
    short: 'Paneer rose, held in light.',
    description:
      'A handmade melt-and-pour bar scented with rose fragrance essence and set with real paneer rose petals. Soft, romantic and quietly floral — each bar carries its petals a little differently.',
    botanical: 'Paneer rose',
    plate: 'Plate 01',
    fragrance: 'Rose fragrance essence',
    inclusion: 'Real paneer rose petals',
    base: 'Melt-and-pour soap base',
    theme: { ink: 'var(--rose-ink)', wash: 'var(--rose-blush)', accent: 'var(--rose-petal)' },
    image: 'products/hab-rose',
    imageAlt: 'HAB Rose soap bar — translucent blush bar with dried rose petals suspended inside, on ivory stone.',
    cardImage: 'ingredients/rose-composition',
    cardImageAlt: 'HAB Rose bar from above, with a bowl of rose petals and two fresh paneer roses on blush linen.',
    variants: [
      { id: 'rose-single', label: 'Single bar', pricePaise: 34900, weightLabel: 'Weight TBC' },
      { id: 'rose-trio', label: 'Set of three', pricePaise: 94900, weightLabel: 'Weight TBC' },
    ],
    placeholderPricing: true,
  },
  {
    id: 'neem',
    name: 'HAB Neem',
    short: 'Neem leaf, grounded and green.',
    description:
      'A handmade melt-and-pour bar scented with neem fragrance essence and set with real neem leaves. Fresh, earthy and minimal — every leaf settles into the bar in its own way.',
    botanical: 'Neem',
    plate: 'Plate 02',
    fragrance: 'Neem fragrance essence',
    inclusion: 'Real neem leaves',
    base: 'Melt-and-pour soap base',
    theme: { ink: 'var(--neem-ink)', wash: 'var(--neem-sage)', accent: 'var(--neem-leaf)' },
    image: 'products/hab-neem',
    imageAlt: 'HAB Neem soap bar — translucent pale green bar with neem leaves suspended inside, on ivory stone.',
    cardImage: 'ingredients/neem-composition',
    cardImageAlt: 'HAB Neem bar from above, with a neem branch and a dish of leaves on sage linen.',
    variants: [
      { id: 'neem-single', label: 'Single bar', pricePaise: 34900, weightLabel: 'Weight TBC' },
      { id: 'neem-trio', label: 'Set of three', pricePaise: 94900, weightLabel: 'Weight TBC' },
    ],
    placeholderPricing: true,
  },
];

export const findVariant = (variantId: string) => {
  for (const product of PRODUCTS) {
    const variant = product.variants.find((v) => v.id === variantId);
    if (variant) return { product, variant };
  }
  return undefined;
};

export const formatINR = (paise: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(paise / 100);
