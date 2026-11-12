import { useEffect, useRef, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../../motion/gsap';
import { scrollToId, setScrollLocked } from '../../motion/scroll';
import { useCart } from '../../state/cart';

export const NAV_LINKS = [
  { id: 'story', label: 'Story' },
  { id: 'ingredients', label: 'Ingredients' },
  { id: 'products', label: 'Soaps' },
  { id: 'making', label: 'The Making' },
  { id: 'collection', label: 'Shop' },
] as const;

export function Nav() {
  const { count, open } = useCart();
  const bar = useRef<HTMLElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const prevCount = useRef(count);

  // Hide on scroll down, reveal on scroll up — gives the imagery the full frame.
  useGSAP(() => {
    const st = ScrollTrigger.create({
      start: 'top -120',
      end: 'max',
      onUpdate(self) {
        gsap.to(bar.current, {
          yPercent: self.direction === 1 ? -110 : 0,
          duration: 0.5,
          ease: 'hab.silk',
          overwrite: true,
        });
      },
      onLeaveBack: () => gsap.to(bar.current, { yPercent: 0, duration: 0.4, overwrite: true }),
      // Past the hero the nav gets a soft backdrop so it never sits on top of body text.
      onToggle: (self) => {
        if (bar.current) bar.current.dataset.scrolled = String(self.isActive);
      },
    });
    return () => st.kill();
  });

  // Count tick micro-interaction
  useEffect(() => {
    // Reveal the nav when something is added, so the bag (and its count) is visible.
    if (count > prevCount.current) gsap.to(bar.current, { yPercent: 0, duration: 0.5, overwrite: true });
    if (count !== prevCount.current && countRef.current) {
      gsap.fromTo(countRef.current, { yPercent: count > prevCount.current ? 60 : -60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5 });
    }
    prevCount.current = count;
  }, [count]);

  useEffect(() => {
    const d = menuRef.current;
    if (!d) return;
    if (menuOpen && !d.open) {
      d.showModal();
      setScrollLocked(true);
      gsap.fromTo(d.querySelectorAll('[data-menu-item]'), { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.06, duration: 0.8 });
    } else if (!menuOpen && d.open) {
      d.close();
      setScrollLocked(false);
    }
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <>
      <header ref={bar} data-scrolled="false" className="hab-nav fixed inset-x-0 top-0 z-50">
        <nav aria-label="Primary" className="container-x flex h-[72px] items-center justify-between gap-6 md:h-[84px]">
          <button
            type="button"
            onClick={() => go('top')}
            className="display inline-flex min-h-11 items-center text-[2rem] leading-none tracking-[0.02em]"
            aria-label="HAB — back to top"
            data-cursor="hover"
          >
            HAB
          </button>
          <ul className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.id);
                  }}
                  className="label group relative inline-flex min-h-11 items-center"
                  data-cursor="hover"
                >
                  {l.label}
                  <span className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={open}
              className="label inline-flex min-h-11 items-center gap-2 rounded-full px-3 hover:bg-ink/5"
              aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`}
              data-cart-target
              data-cursor="hover"
            >
              <ShoppingBag size={18} strokeWidth={1.4} aria-hidden />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-block min-w-[1.5ch] overflow-hidden tabular-nums">
                <span ref={countRef} className="inline-block">
                  {count}
                </span>
              </span>
            </button>
            <button
              type="button"
              className="inline-grid size-11 place-items-center rounded-full hover:bg-ink/5 lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <Menu size={20} strokeWidth={1.4} aria-hidden />
            </button>
          </div>
        </nav>
      </header>

      <dialog
        ref={menuRef}
        className="hab-dialog fixed inset-0 h-dvh w-screen bg-paper"
        aria-label="Menu"
        onClose={() => {
          setMenuOpen(false);
          setScrollLocked(false);
        }}
      >
        <div className="container-x flex h-full flex-col pb-10">
          <div className="flex h-[72px] items-center justify-between">
            <span className="display text-[2rem]">HAB</span>
            <button type="button" className="inline-grid size-11 place-items-center" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X size={22} strokeWidth={1.4} aria-hidden />
            </button>
          </div>
          <ul className="mt-10 flex flex-col gap-2">
            {NAV_LINKS.map((l, i) => (
              <li key={l.id} className="overflow-hidden">
                <a
                  data-menu-item
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.id);
                  }}
                  className="display flex items-baseline gap-4 py-1 text-[clamp(2.75rem,12vw,4.5rem)]"
                >
                  <span className="label text-ink-soft">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="label mt-auto text-ink-soft">Handmade botanical soap — Rose &amp; Neem</p>
        </div>
      </dialog>
    </>
  );
}
