import { useEffect } from 'react';
import { CartProvider } from './state/cart';
import { ProductDialogProvider } from './state/productDialog';
import { initSmoothScroll, killSmoothScroll, refreshWhenSettled, scrollToHashOnLoad, scrollToId } from './motion/scroll';
import { ErrorBoundary } from './components/layout/ErrorBoundary';
import { prefetchFlipWhenIdle } from './motion/flip';
import { Nav } from './components/layout/Nav';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/layout/CartDrawer';
import { ProductDialog } from './components/layout/ProductDialog';
import { Preloader } from './components/layout/Preloader';
import { Cursor } from './components/motion/Cursor';
import { Hero } from './sections/Hero';
import { Story } from './sections/Story';
import { Ingredients } from './sections/Ingredients';
import { Showcase } from './sections/Showcase';
import { Making } from './sections/Making';
import { Collection } from './sections/Collection';
import { Finale } from './sections/Finale';

export default function App() {
  useEffect(() => {
    initSmoothScroll();
    scrollToHashOnLoad();
    refreshWhenSettled();
    prefetchFlipWhenIdle();
    return () => killSmoothScroll();
  }, []);

  return (
    <CartProvider>
      <ProductDialogProvider>
        <a
          href="#main"
          className="skip-link"
          onClick={(e) => {
            // Native hash jumps can't move ScrollSmoother's transformed content.
            e.preventDefault();
            scrollToId('main', { updateHash: false });
          }}
        >
          Skip to content
        </a>
        <Preloader />
        <Nav />
        {/* Fixed UI lives outside the smoother so it isn't transformed. */}
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <main id="main">
              <ErrorBoundary>
                <Hero />
                <Story />
                <Ingredients />
                <Showcase />
                <Making />
                <Collection />
                <Finale />
              </ErrorBoundary>
            </main>
            <Footer />
          </div>
        </div>
        <CartDrawer />
        <ProductDialog />
        <Cursor />
      </ProductDialogProvider>
    </CartProvider>
  );
}
