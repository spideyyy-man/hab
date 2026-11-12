# HAB — Design System

Source of truth: `src/styles/tokens.css` (CSS custom properties), exposed to Tailwind v4 in `src/styles/globals.css` via `@theme inline`.

## Concept

**"The Specimen & The Ritual."** Each bar is presented like a botanical specimen: numbered plates, specimen labels, line-drawn botanicals and a lot of paper-white space. The page's background "climate" shifts as you scroll: paper → rose blush → neem sage → paper. Colour therefore carries the story from brand, to ingredient, to product.

**Brand shape:** the soap-bar silhouette (a rounded rectangle). It is used for image masks, cards, the preloader curtain and buttons.

## Colour

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--paper` | `#F6F1E9` | Base background | — |
| `--cream` | `#EDE4D6` | Raised surfaces, Making section | — |
| `--ink` | `#1F1C1A` | Primary text, solid buttons | 15.1 : 1 on paper |
| `--ink-soft` | `#6B5F57` | Secondary text | 5.5 : 1 on paper · 4.9 : 1 on cream |
| `--earth` | `#3B2A22` | Footer, preloader, button hover | — |
| `--rose-ink` | `#8E4B45` | Rose accent text and buttons | 5.8 : 1 on paper |
| `--rose-blush` | `#F2E1DA` | Rose climate and wash | — |
| `--rose-petal` | `#D9B2A8` | Decorative only | — |
| `--neem-ink` | `#4A5636` | Neem accent text and buttons | 7.0 : 1 on paper |
| `--neem-sage` | `#E4E6D5` | Neem climate and wash | — |
| `--neem-leaf` | `#A7AE86` | Decorative only | — |
| `--neem-deep` | `#2E3923` | Reserved dark panel | paper on it 10.8 : 1 |
| `--climate` | animated | `body` background, driven by `Ingredients.tsx` | — |

## Typography

- **Display:** Instrument Serif 400 + italic. Self-hosted via `@fontsource`.
- **Text/UI:** Instrument Sans Variable (`@fontsource-variable`).
- Italics carry the emotional word in each headline ("*More natural.*", "*ritual.*").

| Token | Value |
|---|---|
| `--fs-display-xxl` | `clamp(3.6rem, 13vw, 12.5rem)`. The hero overrides it with `min(13vw, 17.5vh)` so it fits short laptop screens. |
| `--fs-display-l` | `clamp(2.75rem, 7vw, 6.5rem)` |
| `--fs-display-m` | `clamp(2.1rem, 4.4vw, 4rem)` |
| `--fs-h3` | `clamp(1.75rem, 3vw, 2.75rem)` |
| `--fs-body-l` / `--fs-body` | `~1.06–1.19rem` / `1rem`, line-height 1.6 |
| `.label` | 0.75rem, uppercase, tracking 0.16em, weight 500 |
| Button | 0.8125rem, uppercase, tracking 0.14em, min-height 48px (58px for large) |

> Tailwind v4 note: an arbitrary font size from a variable must be written `text-[length:var(--fs-…)]`. Plain `text-[var(--…)]` is parsed as a colour.

## Space, radius, elevation

- Spacing scale: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192 px. Section padding `clamp(96px, 14vh, 192px)`. Gutter `clamp(16px, 4vw, 56px)`.
- Radius: `0` (editorial) · `--radius-bar: 28px` (cards, steps) · 40px (image frames) · `999px` (buttons, chips).
- One elevation token, `--shadow-bar`, is used only under product imagery.

## Components

| Component | File | Notes |
|---|---|---|
| `Button` | `components/ui/Button.tsx` | solid / outline / ghost; ink / rose / neem / paper tones; CSS fill-wipe hover; optional `magnetic` (GSAP quickTo, fine pointers only); `fullWidth` |
| `Picture` | `components/ui/Picture.tsx` | AVIF/WebP `srcset`, intrinsic size (no layout shift), blurred LQIP background, optional `data-flip-id` |
| `QuantityStepper` | `components/ui/QuantityStepper.tsx` | 1–10, live `<output>`, labelled buttons |
| `VariantPicker` | `components/ui/VariantPicker.tsx` | WAI-ARIA radio group; arrows, Home/End, roving tab stop |
| Nav backdrop | `.hab-nav[data-scrolled]` | `color-mix(var(--climate) 84%)` plus blur, past the hero |
| `SectionLabel`, `SpecimenLabel` | `components/ui/SectionLabel.tsx` | Editorial markers |
| Botanical art | `components/art/Botanicals.tsx` | Original stroke SVG (`[data-draw]`) for DrawSVG |

## Motion system

**Eases:** `hab.silk` (0.22, 1, 0.36, 1) for reveals and settles; `hab.pour` (0.65, 0, 0.35, 1) for masks and transitions. Defined in `src/motion/gsap.ts`.

| Primitive | File | Purpose |
|---|---|---|
| `SplitReveal` | `components/motion/SplitReveal.tsx` | Headlines rise line by line through masks (SplitText `mask: 'lines'`) |
| `ScrubWords` | `components/motion/ScrubWords.tsx` | The paragraph fills in at reading pace with scroll |
| `Cursor` | `components/motion/Cursor.tsx` | Accent follower: a dot on controls, a labelled disc on explorable imagery |
| `flyToCart` | `motion/flyToCart.ts` | Soap-bar token arcs to the bag and reveals the nav |
| `scroll.ts` | `motion/scroll.ts` | ScrollSmoother (desktop fine pointer only), anchor scrolling with focus management |
| Climate driver | `sections/Ingredients.tsx` | A single ScrollTrigger owns `--climate`, so stacked tweens can't conflict |

| Section | Motion, and why it's there |
|---|---|
| Preloader | Wordmark rises; the curtain lifts as a soap-bar arc (≈1.25s) while the hero decodes |
| Hero | Rose image opens through the bar mask; botanicals draw in; type and images drift at different depths on scroll |
| Story | Words fill at reading pace; images open from pill masks with inner parallax |
| Ingredients | Pinned horizontal Rose → Neem; climate blush → sage; giant words drift; organic blob mask breathes; Neem draws in with the travel |
| Showcase | Frame rises from a pill clip; pointer tilt plus a 2.4× botanical loupe for inspecting the petals and leaves |
| Making | Pinned horizontal steps; one hand-drawn thread draws with progress; pictograms draw on arrival |
| Collection | Cards rise; Flip shared-element transition from card image to the detail dialog |
| Finale | "ritual." is filled with rose-petal texture that pans with scroll; the campaign shot opens from the bar silhouette |

**Responsive motion modes** (`src/motion/gsap.ts` and `globals.css`, kept in sync):
- `MQ.pinned` / Tailwind `hz:`: at least 1024px wide, fine pointer, motion allowed. Ingredients and Making pin and travel horizontally.
- `hzs:`: the same, plus height ≤ 820px. This is the compact pinned layout for short laptops.
- `MQ.stacked`: everything else with motion. Chapters stack vertically, with scroll-triggered reveals and climate shifts. This covers phones and touch tablets.

**Reduced motion:** no preloader, no smoother, no pins or horizontal tracks (the chapters stack), no reveals, and the climate still changes per chapter. Verified in Playwright.
