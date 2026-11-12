# HAB — Creative Strategy & Approval Package

Status: **Approved and built (6 Nov 2026).** All 13 planned images generated (in four batches due to Canva quota) — see asset-log.md; StrictMode removed — see qa-report.md.

---

## 1. Discovery findings

| Area | Finding |
|---|---|
| Workspace | `D:\spideyy\Software Development` is empty apart from `CLAUDE.md` and a project skill (`software-development`). Not a git repo. Greenfield build. |
| Toolchain | Node 22.18, npm 10.9, Python 3.13, Git 2.51, Playwright 1.65 (CLI), Windows 11. |
| Hardware | Intel Iris Xe iGPU, 16 GB RAM, no NVIDIA GPU → local diffusion models (FLUX / SD) are not practical. |
| Browser QA | Playwright MCP plugin connected; Claude built-in browser pane also available. |
| Image generation | See §6 — no free, unlimited generator. Canva connector (`generate-image`) is the best ₹0 candidate; Figma `generate_image` is paid credits on a Starter plan with a View seat; Weave is pay-per-run. |

## 2. Skills — mapping

| Responsibility | Skill | Status | Use |
|---|---|---|---|
| UI/UX, design system, a11y rules, GSAP presets | `ui-ux-pro-max` | Installed, read | Tokens validation, UX/a11y checklist, motion presets. Its auto-suggested "Liquid Glass + gold accent" style was **rejected** — it is an Apple-chrome style and reads generic for a botanical brand. |
| Engineering procedure, handoff | `software-development` (project) | Installed, read | Feature procedure, 1280/390 Playwright checks, handoff report. |
| GSAP / ScrollTrigger / React integration | `greensock/gsap-skills` (official GreenSock, MIT, free) | **Missing — recommended** | `gsap-scrolltrigger`, `gsap-react`, `gsap-performance`, `gsap-plugins`. |
| Distinctive frontend aesthetics | `frontend-design` (Anthropic official plugin) | In local marketplace, **not installed — optional** | Anti-template design guidance. |
| Design critique / accessibility audit | `design-skills` (cuellarfr, MIT) | Synced to this machine but **not enabled** in this session — optional | `design-critique`, `accessibility-audit` during QA. |
| Video skills (`hyperframes*`, `motion-graphics`, `media-use`) | Installed | **Not used** | They render video, not live web scroll. `media-use` images need HeyGen or Mac-only mflux. |

## 3. Creative concept — "The Specimen & The Ritual"

Each bar is treated like a botanical specimen from a contemporary herbarium: numbered plates, small specimen labels, pressed-botanical line art, generous paper-white space. The *ritual* half supplies warmth: soft daylight, water, slow motion.

The site's surface **changes climate as you scroll** — ivory paper → rose blush in the rose chapter → sage in the neem chapter → back to ivory for the finale. Colour is the narrative thread linking story, ingredients and product.

Brand shape: the **soap-bar silhouette** (rounded rectangle with soft shoulders) is the recurring mask for image reveals, product cards, buttons and transitions.

## 4. Design system (draft tokens)

### Colour

| Token | Hex | Role |
|---|---|---|
| `--paper` | `#F6F1E9` | Base background (warm ivory) |
| `--cream` | `#EDE4D6` | Raised surfaces, cards |
| `--ink` | `#1F1C1A` | Primary text (15.1:1 on paper) |
| `--ink-soft` | `#6B5F57` | Secondary text (5.5:1 on paper, 4.9:1 on cream) |
| `--earth` | `#3B2A22` | Deep brown, footer |
| `--rose-ink` | `#8E4B45` | Rose accent text and buttons (5.8:1) |
| `--rose-blush` | `#F2E1DA` | Rose chapter background |
| `--rose-petal` | `#D9B2A8` | Decorative fills only |
| `--neem-ink` | `#4A5636` | Neem accent text and buttons (7.0:1) |
| `--neem-sage` | `#E4E6D5` | Neem chapter background |
| `--neem-deep` | `#2E3923` | Dark neem panels (ivory on it 10.8:1) |

All text pairs verified at WCAG AA or better.

### Typography

- **Display:** *Instrument Serif* (regular + italic). Condensed, editorial, superb at huge sizes. Italics carry the emotional words ("*ritual*", "*natural*").
- **Text/UI:** *Instrument Sans* (variable 400–600). The same family DNA keeps the pairing coherent.
- Self-hosted via `@fontsource` packages (no Google request at runtime, better LCP and privacy).

| Level | Size (fluid) | Line-height | Notes |
|---|---|---|---|
| Display XXL | `clamp(3.75rem, 13vw, 12.5rem)` | 0.88 | Hero, finale |
| Display L | `clamp(2.75rem, 7vw, 6.5rem)` | 0.95 | Section headlines |
| H3 | `clamp(1.75rem, 3vw, 2.75rem)` | 1.05 | Product names |
| Body L | `1.1875rem` | 1.55 | Story copy |
| Body | `1rem` | 1.6 | Default |
| Label | `0.75rem`, uppercase, tracking `0.16em` | 1.3 | Specimen labels, eyebrow |
| Button | `0.8125rem`, uppercase, tracking `0.14em`, weight 500 | — | Min height 48px |

### Spacing, radius, borders

- Spacing scale (spacious): 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192 px; section padding `clamp(96px, 14vh, 192px)`.
- Grid: 12 columns desktop, 6 tablet, 4 mobile; 16px mobile gutter.
- Radius: `0` editorial images · `28px` "soap-bar" cards and masks · `999px` buttons and chips.
- Borders: hairline `1px` in `color-mix(var(--ink) 12%)`; no drop shadows except one soft product shadow.

## 5. Section plan and motion map

Every animation has a job. No generic fade-ins.

| # | Section | Layout | Motion (purpose) |
|---|---|---|---|
| 0 | Preloader (≤1.2s, only while hero image loads) | HAB wordmark | Stroke-drawn wordmark, then the screen lifts as a soap-bar shape. *Purpose: first brand impression while assets decode.* |
| 1 | Hero — "RETURN TO THE RITUAL." | Huge serif headline over the campaign shot; layered petal and leaf cut-outs | Line-masked headline rise (SplitText); hero image opens through an expanding soap-bar clip-path; foreground botanicals parallax at 3 depths; on scroll the headline tracks apart and the image scales down into the next section. Animated scroll indicator (falling droplet line). |
| 2 | Story — "LESS ORDINARY. MORE NATURAL." | Asymmetric 2-image collage plus copy | Pinned paragraph whose words fill from `--ink-soft` to `--ink` as you scroll (reading pace = scroll pace); images reveal with inset clip-paths at different speeds (depth). |
| 3 | Ingredients — Rose ⇄ Neem | Pinned, horizontal two-chapter track | Background climate shift (blush → sage); macro image scale-through; specimen labels type in; organic blob mask morphs between chapters. *Purpose: one continuous story, two personalities.* |
| 4 | Product showcase | Two large alternating product stages | Product rises onto its "plinth" shadow; pointer tilt (≤6°); hover reveals the ingredient macro behind via mask. |
| 5 | The Making | Horizontal scroll, 5 steps | SVG process line draws with scroll progress; step numbers count; each frame captioned **"Illustrative visualisation"**. |
| 6 | Collection & cart | Product cards, variant chips, qty stepper, cart drawer | Shared-element (GSAP Flip) transition from card to product detail dialog; add-to-cart micro-interaction (bar flies to cart icon, count ticks). |
| 7 | Finale — "MAKE EVERY DAY A RITUAL." | Both bars together; footer | Headline text-mask filled with the campaign image, slowly panning; magnetic CTA; footer with placeholder contact and socials. |

Global: custom cursor (desktop pointer only), magnetic primary buttons, ScrollSmoother on desktop only. With `prefers-reduced-motion` every scroll-scrubbed effect resolves to its final state and the pins are removed.

## 6. Image generation strategy

**Available routes**

| Route | Cost | Verdict |
|---|---|---|
| **A. Canva `generate-image` (connector already connected)** | Uses your existing Canva AI allowance. No new install. A free plan has a limited monthly quota. | **Recommended.** Run one test image first to check quality and quota. |
| B. Figma `generate_image` | Consumes Figma AI credits; the account is Starter tier with a View seat (likely blocked). | Fallback only |
| C. Figma Weave models | Pay-per-run, quoted per call | Breaks the ₹0 budget unless credits already exist |
| D. No AI | ₹0 | Art-directed SVG botanicals plus clearly labelled photo placeholders, to be replaced by real HAB photography |

**Art direction (applies to every prompt):** soft north-window daylight, warm ivory linen and travertine surfaces, shallow depth of field, 50–100mm commercial still-life look, muted palette.

**Product consistency:**
- Every bar has the same footprint: a rectangular bar with softly rounded edges, about 3:2, translucent glycerin (melt-and-pour) body.
- Rose bar: pale blush, with dried paneer rose petals suspended inside.
- Neem bar: pale green, with neem leaf fragments suspended inside.
- No lettering on the bars, because AI text renders garbled. The brand lives in the layout.

**Planned assets (12)** → `hab/public/images/<folder>/`

| # | Folder | Asset | Ratio |
|---|---|---|---|
| 1 | `products/` | HAB Rose hero bar | 4:5 |
| 2 | `products/` | HAB Neem hero bar | 4:5 |
| 3 | `campaign/` | Both bars together, wide campaign shot with negative space left | 16:9 |
| 4 | `ingredients/` | Extreme macro of rose petals | 3:2 |
| 5 | `ingredients/` | Extreme macro of neem leaves | 3:2 |
| 6 | `ingredients/` | Rose ingredient composition | 4:5 |
| 7 | `ingredients/` | Neem ingredient composition | 4:5 |
| 8 | `textures/` | Soap texture close-up (cut edge with suspended petal) | 1:1 |
| 9 | `making/` | Melting soap base in a double boiler | 3:2 |
| 10 | `making/` | Pouring into a silicone mould | 3:2 |
| 11 | `making/` | Adding petals and leaves to the poured base | 3:2 |
| 12 | `backgrounds/` | Botanical background with negative space for hero text | 16:9 |

Pipeline: originals are kept in `assets-src/` → `scripts/optimize-images.mjs` (sharp) → AVIF and WebP at 640, 1280 and 1920 px → `<picture>` with `srcset`, explicit width and height (no layout shift), lazy loading below the fold. The prompt and model for every image are logged in `docs/asset-log.md`.

**Honesty rules:** all generated imagery is labelled internally as AI-generated. The Making section carries a visible "Illustrative visualisation" caption. No image is presented as documentary photography of HAB.

## 7. Technology

| Choice | Why |
|---|---|
| **Vite + React 19 + TypeScript** | Single-page brand experience. No SSR or backend need, so Next.js isn't justified. |
| **Tailwind CSS v4** (`@tailwindcss/vite`) | Tokens defined once in CSS `@theme`, utilities for layout |
| **gsap** + **@gsap/react** | ScrollTrigger, SplitText, Flip and ScrollSmoother are all free in the public package, so no Lenis dependency is needed |
| **lucide-react** | SVG icons (cart, plus/minus, close, arrow) |
| **@fontsource/instrument-serif, @fontsource-variable/instrument-sans** | Self-hosted fonts |
| dev: **sharp** | Image optimisation script |
| dev: **vitest** | Cart reducer and price-math unit tests |
| QA: **Playwright MCP** (already installed) | Screenshots at 1440, 1024, 768 and 390 px, console errors, interaction tests |

All packages are free and open source (MIT / OFL / Apache-2.0) with Windows x64 support (sharp ships prebuilt win32 binaries). Total additional cost is ₹0.

## 8. Architecture

```
hab/
  index.html
  src/
    main.tsx, App.tsx
    styles/      tokens.css · globals.css
    motion/      gsap.ts (plugin registration) · presets.ts (eases, durations) · useReducedMotion.ts
    components/
      motion/    SplitReveal · MaskReveal · Parallax · PinnedHorizontal · ScrubWords · MagneticButton · Cursor · ClimateShift
      ui/        Button · Chip · QuantityStepper · Price · SpecimenLabel · Picture
      layout/    Nav · CartDrawer · ProductDialog · Footer · Preloader
    sections/    Hero · Story · Ingredients · Showcase · Making · Collection · Finale
    data/        products.ts  (PLACEHOLDER prices, sizes and stock, flagged in code and UI)
    state/       cart.tsx (useReducer + context + localStorage)
  public/images/ products · campaign · ingredients · textures · making · backgrounds
  assets-src/    original generated images
  scripts/       optimize-images.mjs
  tests/         cart.test.ts
  docs/          01-creative-strategy.md · design-system.md · asset-log.md · qa-report.md
```

**Commerce honesty:** prices render as "₹— (placeholder)". The checkout button opens a notice: "Checkout not connected — demo cart." No payment, inventory or order processing exists.

**Facts to confirm with the client:** price, weight, size, availability, and whether "paneer rose" should carry the botanical label *Rosa damascena*. Until then the site says "Paneer rose" only.

## 9. Implementation plan (after approval)

1. Scaffold the project, tokens, fonts and the motion utilities.
2. Generate one test image, review it, then generate the full set; optimise and log.
3. Build sections 1–7 statically and responsively, with real copy and placeholders.
4. Layer motion section by section, with reduced-motion fallbacks.
5. Cart: state, drawer, dialog, quantity, persistence, and unit tests.
6. Playwright QA at 4 breakpoints: scroll screenshots, console, overflow, keyboard, reduced motion.
7. Refine, then final delivery with screenshots and handoff report.
