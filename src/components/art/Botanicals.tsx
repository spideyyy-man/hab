/**
 * Original botanical line art for HAB (hand-authored SVG).
 * Every path is a stroke so it can be "drawn" with DrawSVGPlugin ([data-draw]).
 * Decorative: aria-hidden by default.
 */
import type { SVGProps } from 'react';

export type ArtProps = Omit<SVGProps<SVGSVGElement>, 'strokeWidth'> & { title?: string; strokeWidth?: number };

const base = (title?: string) =>
  title ? { role: 'img' as const, 'aria-label': title } : { 'aria-hidden': true as const, focusable: false as const };

/** Lanceolate leaflet pointing along +x from origin. */
const leaflet = (L: number, W: number) =>
  `M0 0 C${L * 0.28} ${-W} ${L * 0.72} ${-W * 0.85} ${L} 0 C${L * 0.7} ${W * 0.7} ${L * 0.3} ${W * 0.95} 0 0 Z`;

/** Pinnate neem leaf: curved rachis with alternating leaflets. */
export function NeemSprig({ title, strokeWidth = 1.1, ...props }: ArtProps) {
  const pairs = 7;
  const items = Array.from({ length: pairs * 2 + 1 }, (_, i) => {
    const t = (Math.floor(i / 2) + 1) / (pairs + 1.2);
    const x = 40 + t * 300;
    const y = 360 - t * 290 + Math.sin(t * Math.PI) * -30;
    const side = i % 2 === 0 ? -1 : 1;
    const isTip = i === pairs * 2;
    const angle = isTip ? -58 : -58 + side * (58 - t * 18);
    const L = isTip ? 92 : 104 - t * 34;
    return { x: isTip ? 335 : x, y: isTip ? 62 : y, angle, L, W: L * 0.2 };
  });
  return (
    <svg viewBox="0 0 420 420" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...props}>
      <path data-draw d="M30 400 C 120 330, 240 200, 338 60" />
      {items.map((it, i) => (
        <g key={i} transform={`translate(${it.x} ${it.y}) rotate(${it.angle})`}>
          <path data-draw d={leaflet(it.L, it.W)} />
          <path data-draw d={`M2 0 L${it.L * 0.9} 0`} strokeWidth={strokeWidth * 0.55} opacity={0.7} />
        </g>
      ))}
    </svg>
  );
}

/** Paneer rose: open bloom, curved stem, two leaves. */
export function RoseSprig({ title, strokeWidth = 1.1, ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 420 420" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...props}>
      {/* stem */}
      <path data-draw d="M210 404 C 214 340, 196 290, 206 236 C 210 214, 214 200, 212 186" />
      {/* leaves */}
      <path data-draw d="M206 316 C 170 300, 128 304, 104 326 C 136 344, 180 342, 206 316 Z" />
      <path data-draw d="M206 316 C 170 318, 136 322, 112 326" strokeWidth={strokeWidth * 0.55} opacity={0.7} />
      <path data-draw d="M204 262 C 236 236, 280 232, 306 244 C 284 270, 238 280, 204 262 Z" />
      <path data-draw d="M204 262 C 236 254, 270 248, 298 246" strokeWidth={strokeWidth * 0.55} opacity={0.7} />
      {/* sepals */}
      <path data-draw d="M212 188 C 196 182, 180 186, 168 196 M212 188 C 228 180, 246 184, 258 194" />
      {/* bloom — outer cup */}
      <path data-draw d="M150 150 C 140 108, 170 66, 212 62 C 256 60, 286 100, 276 146 C 268 176, 240 192, 212 190 C 182 190, 156 176, 150 150 Z" />
      {/* outer petals */}
      <path data-draw d="M150 150 C 120 136, 112 102, 136 84 C 146 104, 160 118, 176 124" />
      <path data-draw d="M276 146 C 304 130, 310 96, 288 80 C 278 100, 264 114, 248 120" />
      <path data-draw d="M170 182 C 160 204, 186 214, 212 204 C 238 214, 262 202, 254 180" />
      {/* inner spiral */}
      <path data-draw d="M212 150 C 190 150, 180 132, 188 116 C 196 100, 222 96, 236 110 C 250 124, 244 148, 226 156 C 206 164, 184 156, 176 138" />
      <path data-draw d="M214 136 C 206 134, 204 124, 210 118 C 218 112, 228 118, 228 128 C 228 138, 216 142, 210 136" />
    </svg>
  );
}

/* ——— Making pictograms (120×120, stroke) ——— */

const Pic = ({ children, title, ...props }: ArtProps & { children: React.ReactNode }) => (
  <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...props}>
    {children}
  </svg>
);

export const MakePrepare = (p: ArtProps) => (
  <Pic {...p}>
    <path data-draw d="M14 92 H106" />
    <path data-draw d="M24 92 V72 H46 V92" />
    <path data-draw d="M24 72 L32 64 H54 L46 72" />
    <path data-draw d="M54 64 V84 L46 92" />
    <path data-draw d="M60 92 V76 H78 V92" />
    <path data-draw d="M60 76 L66 70 H84 L78 76 M84 70 V86 L78 92" />
    <path data-draw d="M88 92 V82 H100 V92 M88 82 L92 78 H104 L100 82" />
  </Pic>
);

export const MakeMelt = (p: ArtProps) => (
  <Pic {...p}>
    <path data-draw d="M22 64 H98 L92 96 H28 Z" />
    <path data-draw d="M30 64 C 30 50, 90 50, 90 64" />
    <path data-draw d="M38 60 C 50 56, 70 56, 82 60" opacity={0.6} />
    <path data-draw d="M46 40 C 40 32, 52 28, 46 18 M60 42 C 54 34, 66 28, 60 16 M74 40 C 68 32, 80 28, 74 18" />
    <path data-draw d="M14 64 H22 M98 64 H106" />
  </Pic>
);

export const MakePour = (p: ArtProps) => (
  <Pic {...p}>
    <path data-draw d="M30 20 L62 34 L56 56 L28 46 Z" />
    <path data-draw d="M62 34 L70 34 L64 42" />
    <path data-draw d="M66 42 C 68 56, 66 70, 66 80" />
    <path data-draw d="M30 82 H102 V100 H30 Z" />
    <path data-draw d="M38 86 H58 V96 H38 Z M74 86 H94 V96 H74 Z" opacity={0.7} />
  </Pic>
);

export const MakeInclusions = (p: ArtProps) => (
  <Pic {...p}>
    <path data-draw d="M22 78 H98 V100 H22 Z" />
    <path data-draw d="M30 84 H56 V94 H30 Z M64 84 H90 V94 H64 Z" opacity={0.7} />
    {/* falling petal */}
    <path data-draw d="M40 30 C 30 40, 34 54, 44 58 C 54 50, 52 36, 40 30 Z" />
    {/* falling leaf */}
    <path data-draw d="M72 22 C 86 30, 90 46, 82 58 C 70 50, 66 36, 72 22 Z M72 22 L82 58" />
    <path data-draw d="M44 64 V72 M80 64 V72" strokeDasharray="2 4" opacity={0.6} />
  </Pic>
);

export const MakeFinished = (p: ArtProps) => (
  <Pic {...p}>
    <rect data-draw x="20" y="40" width="80" height="50" rx="14" />
    <path data-draw d="M40 58 C 34 66, 38 76, 46 76 C 52 70, 50 60, 40 58 Z" />
    <path data-draw d="M64 52 C 78 56, 84 68, 78 78 C 68 74, 62 62, 64 52 Z M64 52 L78 78" />
    <path data-draw d="M20 100 H100" opacity={0.5} />
  </Pic>
);

/** Soap-bar silhouette used as a decorative outline. */
export const BarOutline = (p: ArtProps) => (
  <svg viewBox="0 0 300 200" fill="none" stroke="currentColor" strokeWidth={1} {...base(p.title)} {...p}>
    <rect data-draw x="2" y="2" width="296" height="196" rx="46" />
  </svg>
);
