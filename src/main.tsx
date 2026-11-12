import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/instrument-sans/index.css';
import './styles/globals.css';
import './motion/gsap';
import { loadSmoothScroll } from './motion/scroll';
import App from './App';

/*
 * StrictMode is intentionally not used. Its dev-only double mount/unmount left a
 * stale ScrollTrigger pin-spacer around the pinned "Making" section, so dev
 * diverged from production (verified: production build was always correct).
 * Animation cleanup is still handled by useGSAP / gsap.matchMedia reverts.
 */
// Desktop only: fetch ScrollSmoother first (if it fails, the site falls back to native scroll).
await loadSmoothScroll().catch(() => undefined);

const container = document.getElementById('root')!;
// Production HTML is prerendered (scripts/prerender.mjs) → hydrate it; dev renders fresh.
if (container.firstElementChild) {
  hydrateRoot(container, <App />, {
    onRecoverableError: (error) => console.warn('HAB hydration:', error),
  });
} else {
  createRoot(container).render(<App />);
}
