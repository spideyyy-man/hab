import { forwardRef, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { gsap, MQ, useGSAP } from '../../motion/gsap';

type Variant = 'solid' | 'outline' | 'ghost';
type Tone = 'ink' | 'rose' | 'neem' | 'paper';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  tone?: Tone;
  magnetic?: boolean;
  icon?: ReactNode;
  size?: 'md' | 'lg';
  fullWidth?: boolean;
}

const toneVar: Record<Tone, string> = {
  ink: 'var(--ink)',
  rose: 'var(--rose-ink)',
  neem: 'var(--neem-ink)',
  paper: 'var(--paper)',
};

/**
 * Pill button. Micro-interaction: a fill wipes up from the bottom on hover (CSS),
 * and `magnetic` buttons lean toward a fine pointer (GSAP quickTo).
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'solid', tone = 'ink', magnetic = false, icon, size = 'md', fullWidth = false, className = '', children, style, ...rest },
  forwarded,
) {
  const wrap = useRef<HTMLSpanElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      if (!magnetic || !wrap.current || !contextSafe) return;
      const mm = gsap.matchMedia();
      mm.add(`${MQ.finePointer} and ${MQ.motion}`, () => {
        const el = wrap.current!;
        const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
        const move = contextSafe((e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.36);
        });
        const leave = contextSafe(() => {
          xTo(0);
          yTo(0);
        });
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        return () => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
        };
      });
    },
    { dependencies: [magnetic] },
  );

  const c = toneVar[tone];
  const fg = tone === 'paper' ? 'var(--ink)' : 'var(--paper)';
  const vars =
    variant === 'solid'
      ? { '--btn-bg': c, '--btn-fg': fg, '--btn-border': c, '--btn-hover-bg': 'var(--earth)', '--btn-hover-fg': 'var(--paper)' }
      : variant === 'outline'
        ? { '--btn-bg': 'transparent', '--btn-fg': c, '--btn-border': c, '--btn-hover-bg': c, '--btn-hover-fg': fg }
        : { '--btn-bg': 'transparent', '--btn-fg': c, '--btn-border': 'transparent', '--btn-hover-bg': 'transparent', '--btn-hover-fg': c };

  return (
    <span ref={wrap} className={`${fullWidth ? 'flex w-full' : 'inline-flex'} will-change-transform`}>
      <button
        ref={forwarded}
        data-cursor="hover"
        className={`hab-btn ${fullWidth ? 'w-full' : ''} ${size === 'lg' ? 'hab-btn--lg' : ''} ${variant === 'ghost' ? 'hab-btn--ghost' : ''} ${className}`}
        style={{ ...(vars as React.CSSProperties), ...style }}
        {...rest}
      >
        <span className="hab-btn__fill" aria-hidden />
        <span className="relative z-[1] inline-flex items-center gap-3">
          {children}
          {icon}
        </span>
      </button>
    </span>
  );
});
