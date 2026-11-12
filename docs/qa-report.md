# HAB — QA Report (6 Nov 2026, updated after the second image batch)

Tooling: Playwright MCP (Chromium) against `npm run dev` on port 5178, plus a production `vite preview` check. Screenshots are in `docs/screens/`.

## Verified

| Area | Result |
|---|---|
| Unit tests | `vitest`: 10/10 pass (cart add, merge, cap, clamp, remove, subtotal, persisted-data sanitising) |
| Type-check + build | `tsc -b` clean; `vite build` OK. JS ≈ 156 kB gzip, CSS ≈ 10 kB gzip. Images are 4.1 MB across all sizes and formats; each viewer downloads only one size per image. |
| Second image batch | 7 new images wired in. All 14 image keys decode (0 broken), and a headless Chromium pass at 1440×900 and 390×844 showed 0 console errors. Screenshots were refreshed for Story, Ingredients, Making and Collection. |
| Final image batch | Finished-bars photo (Making 05) and botanical banner (Collection) added; all 15 image keys decode at 1440 and 390 px. The Making step-05 reveal now completes before the pin ends. |
| Console | 0 errors across load, full scroll and every interaction run |
| Layout | 1440×900, 1280×720, 1920×1080 and 390×844. No horizontal overflow (mobile `scrollWidth` 375). Hero type never collides with the copy at any of those sizes. |
| Scroll story | Climate goes paper → blush → sage → paper in the right places. Both pins have correct spacing; the Collection follows Making without overlap. |
| Navigation | Desktop nav links land exactly at the section top (0px); the mobile menu opens and navigates |
| Commerce | Variant radio, quantity stepper and live price; add from showcase, collection and dialog; bag count; drawer qty ±, remove and subtotal maths; checkout shows the "not connected" notice; Esc closes; bag persists across reload |
| Product dialog | Opens with a Flip transition; focus moves inside; Esc closes and focus returns to the trigger |
| Reduced motion | No preloader, smoother or pins; 0 hidden content; chapters stack |
| Accessibility basics | 1 `h1` and a logical h2/h3 outline; every `img` has alt text; every control has an accessible name; touch targets ≥ 40px; skip link; visible focus rings; text contrast ≥ 4.5:1 (see design-system.md) |

## Bugs found and fixed during QA

1. **Every display headline rendered at body size.** In Tailwind v4, `text-[var(--x)]` is read as a colour. Fixed to `text-[length:var(--x)]`.
2. **The page loaded with the rose background.** Stacked scrubbed `--climate` tweens rendered their start values on refresh. Replaced them with one scroll-position driver.
3. **The Making section overlapped the Collection in dev.** React StrictMode's double mount left a stale pin-spacer. Production was unaffected. StrictMode was removed, with a comment explaining why.
4. **Keyboard users couldn't tab to unrevealed controls**, because reveals used `autoAlpha` (`visibility:hidden`). Switched to opacity.
5. **Anchor navigation overshot by 260–360px** when focus moved mid-scroll under ScrollSmoother. Focus now moves first, then the scroll runs.
6. **The add-to-bag token flew to a hidden nav.** The nav now reveals when the count increases, and the token targets the bag's resting position.
7. Hero headline collided with the supporting copy at 1440×900, and the plate label hit the nav. Restructured into one flow column with viewport-height-aware sizing.
8. The screen-reader headline read "Returnto theRitual." Added word spaces.
9. Small fixes: Checkout button not full width; mobile finale overlay washing out the image; cursor disc covering button labels; mobile neem frame bleeding off-screen.

## Not verified or known limitations

- After the second image batch, I re-checked only the sections that changed (Story, Ingredients, Making, Collection). The full cart flow was not re-run, because it doesn't touch the changed code.

- **Real touch devices** were not tested. Phones are emulated by viewport width only, so ScrollSmoother and the cursor were active in the 390px screenshots (on real touch devices both are disabled by the `pointer: fine` check).
- Safari and Firefox were not tested (Chromium only).
- No Lighthouse or automated axe audit was run. Accessibility checks were scripted DOM checks plus manual review.
- Frame-rate profiling was not done. Animations use transforms, clip-path and opacity only, with no layout-thrashing properties.

## Quality audit 2 (6 Nov 2026)

Headless Chromium covered 7 viewports: 1920×1080, 1440×900, 1280×720, tablet 1024×768 (touch), tablet 768×1024 (touch), 390×844 and 360×740. The script scrolls the whole page in viewport steps. At each step it checks for clipped content in the pinned sections and overlapping text. It also checks for horizontal overflow, text under 12px, tap targets under 40px, console errors and layout shift (CLS). Separate scripted checks covered production-build load performance, keyboard flows and deep links.

| Found | Fix | Result |
|---|---|---|
| Tablet 1024×768: CLS **2.5**. Pinning under native touch scroll jumps and jitters. | Horizontal pinning only runs with a fine pointer. A new `hz:` Tailwind variant and `MQ.pinned`/`MQ.stacked` in GSAP share one definition. Touch tablets get the stacked chapters. | CLS 0.006 |
| 1280×720: the Making header was pushed above the screen and the cards cut off | `hzs:` variant (pinned and height ≤ 820px) compacts the cards | No clipping |
| The nav had no backdrop, so on scroll-up it sat on top of headings and body text | The nav gets a `--climate`-tinted blurred backdrop once past the hero, so it follows the blush and sage chapters | Verified |
| `/#collection` deep link landed 190px off, and nav clicks didn't update the URL | The jump is re-applied through the settle refreshes and stops on user input. `scrollToId` replaces the hash. | 0px; `#story` etc. shareable |
| The skip link used a native hash jump, which can't move ScrollSmoother content | Skip link calls `scrollToId('main')` | Focus on `main`, top 0 |
| Variant chips were duplicated in two places, and the dialog copy had no arrow keys | One `VariantPicker` (WAI-ARIA radio group: arrows, Home/End, one tab stop) | Verified by keyboard |
| The card price multiplied by quantity next to the name (confusing) | The name row shows the unit "sample" price; the button shows the total | ₹949 / "Add to bag · ₹1,898" |
| 11px labels; footer links 38px tall; wordmark 32px; nav links 39.6px | 12px minimum; 44px targets | Verified |
| Footer social links were dead `href="#"` | Plain text "(links to be added)" | — |
| Newsletter placeholder contrast was 4.25:1 | paper/60, which is 5.38:1 | — |
| LCP waited for the hero image reveal before the copy faded in | The copy fades in alongside the image | Desktop LCP 2.28s → **1.72s** first visit, 1.13s → **0.56s** repeat |
| The preloader played on every visit | Once per browser session | Skipped on reload |
| No social or `color-scheme` meta, no `noscript`, no hero preload | Open Graph/Twitter meta, `color-scheme: light`, `noscript` message, AVIF preload of the hero bar | Present |
| No error boundary, so a render error meant a blank page | `ErrorBoundary` around the sections, with a reload fallback | — |
| Only the cart had tests | +5 tests: catalogue integrity, image keys exist, INR formatting | 15/15 pass |

**Still open:**
- Mobile first-visit LCP was about 4.4s on simulated slow 4G. Code-splitting and prerendering (below) brought it to 2.0s.
- `og:image` needs an absolute URL once a domain exists.
- Production hosting should serve Brotli or gzip; `vite preview` doesn't compress.

## Code-splitting (6 Nov 2026)

| Change | Effect |
|---|---|
| ScrollSmoother is loaded only on desktop (fine pointer + motion), before the first render | Phones and tablets never request it (verified by network log) |
| Flip is prefetched when the browser is idle; the dialog falls back to its slide-in if Flip hasn't arrived | Off the critical path on all devices |
| CustomEase replaced by `src/motion/bezier.ts` (the CSS cubic-bezier maths, 5 unit tests) | −3.6 kB gzip |
| Vendor chunks: `react`, `gsap` (Rolldown `codeSplitting.groups`) | App changes don't invalidate the cached vendor files |

The JavaScript loaded up front on phones went from **152.6 → 140.3 kB gzip** (−8%): react 65.9 + gsap 49.7 + app 24.7. Desktop also loads ScrollSmoother (5.1 kB) up front; both device types fetch Flip (7.3 kB) when idle.

**Bug found while verifying:** the card → dialog Flip morph had never actually run. The dialog image lacked the source image's `data-flip-id`, so Flip had no pair and silently skipped. Fixed by passing the source flip id to the dialog image. Verified in the production build: the image morphs from the card (648×713) to the dialog frame (590×828) over about 0.9s.

Measured on the production build: desktop LCP 1.70s first visit / 0.56s repeat. Mobile (slow 4G, 4× CPU) LCP 4.36s. Unit tests 20/20, interaction flow passes, 0 console errors.

## Prerendering (6 Nov 2026)

`npm run build` now runs three steps: the client build, an SSR build of `src/entry-server.tsx`, and `scripts/prerender.mjs`. The last step injects the fully rendered page (≈80 kB of HTML) into `dist/index.html`, and `main.tsx` hydrates it. Dev still renders client-side. `npm run build:spa` keeps the old client-only build.

**Hydration-safety changes**
- The bag starts empty on both server and client, then restores from `localStorage` after mount. The first save run is skipped, so it never overwrites the saved bag.
- The Preloader renders nothing on the first pass, then switches on in a layout effect before first paint.
- The footer year is marked `suppressHydrationWarning`.
- **Intro hold:** an inline `<head>` script adds `intro-pending` only for a fine pointer with motion allowed, and CSS hides the hero while it's set. Hero releases the hold in the same tick its entrance tweens start, so the prerendered final state never flashes. The hold fails open after 3s.
- Phones, tablets and reduced-motion visitors get the prerendered hero on first paint, with no entrance animation. All their scroll animations remain.
- The `<noscript>` message is now a small bottom banner, since the content shows without JavaScript.

**Bonus fix found by tracing:** the Showcase loupe's full-size photo (1136px) loaded on page load via an inline background style. It now loads on first hover.

**Verified (production build, headless Chromium)**
- JavaScript disabled: hero, all 7 sections and both products render.
- No hydration warnings or console errors on desktop or phone.
- Desktop: hero held hidden at 150ms, released at hydration, curtain, then entrance. Phone: hero visible from the first frame.
- A saved bag restores after hydration (3 items, storage intact).
- Full interaction flow passes; 20/20 unit tests pass.

| Production build | FCP | LCP before → after |
|---|---|---|
| Mobile first visit (slow 4G, 4× CPU) | 2.8s → **1.96s** | 4.36s → **2.00s** |
| Mobile repeat | 1.06s → **0.76s** | 3.63s → **0.76s** |
| Desktop repeat | 0.18s → **0.11s** | 0.56s → 0.82s |
| Desktop first visit | 0.30s | 1.70s → 2.63s |

The desktop first visit is choreography-bound: the once-per-session brand curtain (1.25s) plus the entrance fade decide when the hero copy appears, even though the HTML is painted at about 130ms. Repeat desktop visits skip the curtain.

**Decision (owner, 6 Nov 2026): keep the curtain.** The brand opening is worth about 1.8s of desktop first-visit LCP. It plays once per browser session and only on desktop with motion allowed. Phones, tablets and reduced-motion visitors never see it. Revisit if search ranking or Core Web Vitals reports become a priority.
