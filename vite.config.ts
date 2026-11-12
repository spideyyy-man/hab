import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  server: { port: 5178, strictPort: true },
  build: {
    // The prerender (SSR) build only needs the server entry, not another copy of public/.
    copyPublicDir: !isSsrBuild,
    rolldownOptions: {
      output: {
        // Long-lived vendor chunks: an app-code change doesn't invalidate the cached
        // React / GSAP downloads for returning visitors. Lazy plugins (ScrollSmoother,
        // Flip) stay in their own on-demand chunks.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/, priority: 2 },
            {
              name: 'gsap',
              test: (id: string) => /node_modules[\\/](gsap|@gsap)[\\/]/.test(id) && !/[\\/](ScrollSmoother|Flip)\./.test(id),
              priority: 1,
            },
          ],
        },
      },
    },
  },
  // Prerender build: bundle GSAP into the server entry rather than resolving it from Node.
  ssr: { noExternal: ['gsap', '@gsap/react'] },
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
}));
