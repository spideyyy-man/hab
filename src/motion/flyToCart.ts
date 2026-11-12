import { gsap, prefersReducedMotion } from './gsap';

/**
 * Add-to-bag micro-interaction: a tiny soap-bar token arcs from the button
 * to the bag in the nav. Purpose: confirms *where* the item went.
 */
export function flyToCart(from: Element | null, color: string) {
  const target = document.querySelector('[data-cart-target]');
  if (!from || !target || prefersReducedMotion()) return;
  const a = from.getBoundingClientRect();
  // Aim at the bag's resting position even if the nav is currently slid out of view.
  const header = target.closest('header');
  const shift = header ? header.getBoundingClientRect().top : 0;
  const r = target.getBoundingClientRect();
  const b = { left: r.left, top: r.top - shift, width: r.width, height: r.height };
  const token = document.createElement('div');
  token.setAttribute('aria-hidden', 'true');
  Object.assign(token.style, {
    position: 'fixed',
    left: `${a.left + a.width / 2 - 18}px`,
    top: `${a.top + a.height / 2 - 12}px`,
    width: '36px',
    height: '24px',
    borderRadius: '9px',
    background: color,
    boxShadow: '0 8px 20px -8px rgba(59,42,34,.5)',
    zIndex: '95',
    pointerEvents: 'none',
  });
  document.body.appendChild(token);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  gsap
    .timeline({ onComplete: () => token.remove() })
    .to(token, { x: dx, duration: 0.85, ease: 'power1.inOut' }, 0)
    .to(token, { y: Math.min(dy, -120) - 80, duration: 0.42, ease: 'power2.out' }, 0)
    .to(token, { y: dy, duration: 0.43, ease: 'power2.in' }, 0.42)
    .to(token, { scale: 0.3, rotate: -18, duration: 0.85, ease: 'power1.in' }, 0)
    .to(token, { autoAlpha: 0, duration: 0.15 }, 0.75)
    .fromTo(target, { scale: 1 }, { scale: 1.12, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.8);
}
