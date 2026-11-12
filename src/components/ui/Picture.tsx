import type { CSSProperties, Ref } from 'react';
import manifest from '../../data/image-manifest.json';

type Entry = { width: number; height: number; widths: number[]; lqip: string };
const MANIFEST = manifest as Record<string, Entry>;

export type ImageKey = keyof typeof manifest;

interface PictureProps {
  src: ImageKey;
  alt: string;
  /** CSS sizes attribute — describe the rendered width so the browser picks the right file. */
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  style?: CSSProperties;
  imgRef?: Ref<HTMLImageElement>;
  flipId?: string;
}

const srcset = (key: string, ext: 'avif' | 'webp') =>
  MANIFEST[key].widths.map((w) => `/images/${key}-${w}.${ext} ${w}w`).join(', ');

/**
 * Responsive AVIF/WebP picture with intrinsic size (no layout shift)
 * and a blurred low-quality placeholder painted as background.
 */
export function Picture({ src, alt, sizes, priority, className, imgClassName, style, imgRef, flipId }: PictureProps) {
  const entry = MANIFEST[src];
  if (!entry) throw new Error(`Unknown image key: ${src}`);
  const largest = entry.widths[entry.widths.length - 1];
  return (
    <picture className={className} style={style}>
      <source type="image/avif" srcSet={srcset(src, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(src, 'webp')} sizes={sizes} />
      <img
        ref={imgRef}
        src={`/images/${src}-${largest}.webp`}
        alt={alt}
        width={entry.width}
        height={entry.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        data-flip-id={flipId}
        className={imgClassName}
        style={{ backgroundImage: `url(${entry.lqip})`, backgroundSize: 'cover' }}
        draggable={false}
      />
    </picture>
  );
}

export const imageSize = (key: ImageKey) => MANIFEST[key];
