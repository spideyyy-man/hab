# HAB — Asset Log

All photographic assets are **AI-generated** (Canva AI `generate-image`, 6 Nov 2026). None of them are photographs of HAB's real products or real manufacturing. Before launch, replace them with real product photography. Process images in The Making carry a visible "Illustrative" caption.

**Export route:** Canva only exposes a thumbnail through the API. So each generated image was placed full-bleed on its own page of the holder design **"Blank HAB product photo canvas"** (`DAHaHqeAHCI`, in the owner's Canva; pages 2–14). The design was saved and each page exported as JPG at native resolution into `assets-src/`.

**Pipeline:** `npm run images` runs `scripts/optimize-images.mjs` (sharp). It writes AVIF + WebP at 480/960/1440/1920 px, capped at the native width, plus a 24px blurred placeholder. Output goes to `public/images/`, with its index in `src/data/image-manifest.json`. Total: 3.6 MB across all sizes. Browsers download only the size they need.

**Canva quota:** the AI allowance appears to be a rolling window of about 4 images. Generation ran in four batches: 4 + 4 + 3 + 2.

## Generated (13 of 13 planned)

| Key | Native | Canva media | Used in | Prompt summary |
|---|---|---|---|---|
| `products/hab-rose` | 1136×1408 | MAHaHjdwovI | Hero, Showcase, dialog, bag | Translucent blush melt-and-pour bar with paneer rose petals inside, ivory travertine, north-window light |
| `products/hab-neem` | 1136×1408 | MAHaH0AaHjg | Hero, Showcase, dialog, bag | Same composition; pale green bar with neem leaves, fresh neem sprig |
| `campaign/hab-campaign` | 1680×944 | MAHaHworW_Q | Finale | Both bars on a travertine plinth, window shadow, negative space left |
| `ingredients/rose-macro` | 1536×1024 | MAHaHypXUCg | Rose chapter, Finale type fill | Extreme macro of rose petals, droplet, creamy falloff |
| `ingredients/neem-macro` | 1536×1024 | MAHaIRGOo7U | Neem chapter | Extreme macro of serrated neem leaflets, veins, soft daylight |
| `ingredients/rose-composition` | 1136×1408 | MAHaIaymUXQ | Collection card | Overhead: bowl of petals, two paneer roses, rose bar on blush linen |
| `ingredients/neem-composition` | 1136×1408 | MAHaIcSl8xo | Collection card | Overhead: neem branch, stoneware dish, neem bar on sage linen |
| `textures/soap-texture` | 1264×1264 | MAHaIWblhKA | Story, Rose chapter | Cut edge of a rose bar, petals at different depths, air bubbles |
| `making/melt` | 1536×1024 | MAHaIrE_V-8 | Making 02 (illustrative) | Glycerin cubes melting in a double boiler, hands only |
| `making/pour` | 1536×1024 | MAHaIhfndgE | Making 03 (illustrative) | Pouring melted soap into a silicone mould, hand only |
| `making/inclusions` | 1536×1024 | MAHaIlw8smQ | Making 04 (illustrative) | Placing petals and leaves into poured soap in moulds |
| `making/finished` | 1536×1024 | MAHaIjf2V6I | Making 05 (illustrative) | A row of alternating rose and neem bars on parchment, raking light |
| `backgrounds/botanical` | 1680×944 | MAHaIpsAGso | Collection banner | Ivory plaster, sparse petals and neem leaves on the right edge, open space left |

## Derived crops (2), art-directed from the generated images

| Key | From | Crop (x, y, w, h) | Used in |
|---|---|---|---|
| `campaign/hab-campaign-portrait` | campaign | 880, 0, 760, 944 | Story (desktop), Finale (mobile) |
| `textures/neem-bar-detail` | hab-neem | 340, 640, 520, 370 | Neem chapter inset |

## Adding or replacing images

To add or replace an image:
1. Generate it in Canva.
2. Add a page to the holder design and export it into `assets-src/`.
3. Add a job in `scripts/optimize-images.mjs`.
4. Run `npm run images`.

## Illustrations (original SVG, hand-authored in code)

- Rose and neem botanical line drawings (`RoseSprig`, `NeemSprig`)
- Making-process pictograms: prepare, melt, pour, inclusions, finished
- Soap-bar silhouette mask and favicon
