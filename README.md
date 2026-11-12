# HAB — Botanical Soap Brand Experience

A scroll-driven, art-directed brand and shop **frontend concept** for HAB's handmade botanical soaps (HAB Rose, HAB Neem).

> ⚠ **Not production commerce.** Prices, weights and availability are placeholders. The bag works only in local state (persisted to `localStorage`). Checkout is **not connected**: no payment, order or inventory processing exists. All photography is AI-generated concept art: 13 Canva AI images plus 2 crops (see `docs/asset-log.md`).

## Run

```bash
npm install
npm run dev        # http://localhost:5178
npm test           # vitest — cart, catalogue, eases (20 tests)
npm run build      # type-check + build + prerender page HTML → dist/
npm run build:spa  # client-only build (no prerender)
npm run images     # re-optimise assets-src/ → public/images/ + manifest
```

Node 22, Windows 11 tested.

## Stack

| Package | Why |
|---|---|
| Vite 7 + React 19 + TypeScript | Single-page experience; no SSR or backend needed, so no Next.js |
| Tailwind CSS v4 | Utilities on top of central CSS tokens |
| gsap + @gsap/react | ScrollTrigger, SplitText, DrawSVG in the main bundle; ScrollSmoother (desktop) and Flip (dialog) load on demand. All free in the public package. |
| lucide-react | UI icons |
| @fontsource Instrument Serif / Sans | Self-hosted fonts |
| sharp (dev) | AVIF/WebP pipeline |
| vitest (dev) | Unit tests |

## Structure

```
src/
  styles/        tokens.css (design tokens) · globals.css (Tailwind theme + components)
  motion/        gsap.ts · scroll.ts · intro.ts · flyToCart.ts
  components/    ui/ (Button, Picture, QuantityStepper, labels) · motion/ · layout/ · art/
  sections/      Hero · Story · Ingredients · Showcase · Making · Collection · Finale
  state/         cartReducer.ts (pure, tested) · cart.tsx · productDialog.tsx
  data/          products.ts (PLACEHOLDER data) · image-manifest.json (generated)
assets-src/      original exported images
public/images/   optimised images by folder
docs/            creative strategy · design system · asset log · QA report · screenshots
tests/           cart.test.ts
```

## Before launch (business inputs needed)

- Real prices, weights, sizes and availability (`src/data/products.ts`)
- Confirm whether "paneer rose" should carry a botanical name
- Contact details and social URLs (`Footer.tsx`)
- Real product photography to replace the AI images
- A real checkout or payment provider, plus legal pages
