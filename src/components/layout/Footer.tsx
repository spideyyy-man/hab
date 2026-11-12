import { scrollToId } from '../../motion/scroll';

const SOCIAL = ['Instagram', 'Pinterest', 'YouTube'];

/** Footer — every contact detail and social URL is a PLACEHOLDER until HAB supplies them. */
export function Footer() {
  const link = (id: string, label: string) => (
    <a
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault();
        scrollToId(id);
      }}
      className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
    >
      {label}
    </a>
  );

  return (
    <footer className="relative overflow-hidden bg-earth text-paper" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        About HAB
      </h2>
      <div className="container-x grid grid-cols-2 gap-x-8 gap-y-12 pt-24 md:grid-cols-12">
        <div className="col-span-2 md:col-span-5">
          <p className="display max-w-[18ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.02]">
            Thoughtfully crafted, <em>botanical by nature.</em>
          </p>
          <form className="mt-8 flex max-w-md flex-col gap-3" onSubmit={(e) => e.preventDefault()} aria-label="Newsletter (not connected)">
            <label htmlFor="newsletter" className="label text-paper/70">
              Newsletter: coming soon
            </label>
            <div className="flex gap-2">
              <input
                id="newsletter"
                type="email"
                disabled
                placeholder="Sign-up opens soon"
                className="h-12 flex-1 rounded-full border border-paper/25 bg-transparent px-5 text-paper placeholder:text-paper/60 disabled:cursor-not-allowed"
              />
            </div>
          </form>
        </div>

        <nav className="md:col-span-2 md:col-start-7" aria-label="Footer shop">
          <p className="label mb-4 text-paper/60">Shop</p>
          <ul>
            <li>{link('products', 'HAB Rose')}</li>
            <li>{link('products', 'HAB Neem')}</li>
            <li>{link('collection', 'Collection')}</li>
          </ul>
        </nav>
        <nav className="md:col-span-2" aria-label="Footer brand">
          <p className="label mb-4 text-paper/60">HAB</p>
          <ul>
            <li>{link('story', 'Our story')}</li>
            <li>{link('ingredients', 'Botanicals')}</li>
            <li>{link('making', 'The making')}</li>
          </ul>
        </nav>
        <div className="col-span-2 md:col-span-2">
          <p className="label mb-4 text-paper/60">Contact</p>
          <address className="not-italic">
            <p className="py-1.5">hello@[your-domain] <span className="text-paper/60">(placeholder)</span></p>
            <p className="py-1.5">+91 [phone] <span className="text-paper/60">(placeholder)</span></p>
          </address>
          {/* Social URLs not supplied yet: rendered as plain text, not dead links. */}
          <p className="mt-4 py-1.5 text-paper/80">
            {SOCIAL.join(' · ')} <span className="text-paper/60">(links to be added)</span>
          </p>
        </div>
      </div>

      <div className="container-x mt-20 flex flex-col gap-3 border-t border-paper/15 py-6 text-xs text-paper/60 md:flex-row md:justify-between">
        <p suppressHydrationWarning>© {new Date().getFullYear()} HAB. Placeholder legal entity.</p>
        <p>Concept site: prices are placeholders, checkout isn’t connected, imagery is AI-generated.</p>
      </div>

      <p aria-hidden className="display pointer-events-none -mb-[0.2em] select-none text-center text-[40vw] leading-[0.8] text-paper/[0.07]">
        HAB
      </p>
    </footer>
  );
}
