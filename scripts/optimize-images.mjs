// Image pipeline: assets-src/*.jpg → public/images/<folder>/<name>-<w>.{avif,webp}
// Also writes src/data/image-manifest.json (intrinsic size + available widths) for <Picture>.
// Usage: npm run images
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'assets-src');
const OUT = path.join(root, 'public', 'images');
const WIDTHS = [480, 960, 1440, 1920];

/** key → source file, optional crop (in source pixels), optional tone treatment */
const JOBS = [
  { key: 'products/hab-rose', src: 'hab-rose.jpg' },
  { key: 'products/hab-neem', src: 'hab-neem.jpg' },
  { key: 'campaign/hab-campaign', src: 'hab-campaign.jpg' },
  // Portrait crop of the campaign shot for small screens (bars sit in the right third)
  { key: 'campaign/hab-campaign-portrait', src: 'hab-campaign.jpg', crop: { left: 880, top: 0, width: 760, height: 944 } },
  { key: 'ingredients/rose-macro', src: 'rose-macro.jpg' },
  // Second generation batch (Canva AI, 6 Nov 2026)
  { key: 'ingredients/neem-macro', src: 'neem-macro.jpg' },
  { key: 'ingredients/rose-composition', src: 'rose-composition.jpg' },
  { key: 'ingredients/neem-composition', src: 'neem-composition.jpg' },
  { key: 'textures/soap-texture', src: 'soap-texture.jpg' },
  { key: 'making/melt', src: 'making-melt.jpg' },
  { key: 'making/pour', src: 'making-pour.jpg' },
  { key: 'making/inclusions', src: 'making-inclusions.jpg' },
  // Third batch
  { key: 'making/finished', src: 'making-finished.jpg' },
  { key: 'backgrounds/botanical', src: 'botanical-background.jpg' },
  // Derived details (art-directed crops of the generated product shots)
  { key: 'textures/neem-bar-detail', src: 'hab-neem.jpg', crop: { left: 340, top: 640, width: 520, height: 370 } },
];

const manifest = {};

for (const job of JOBS) {
  let base = sharp(path.join(SRC, job.src)).rotate();
  if (job.crop) base = base.extract(job.crop);
  const buf = await base.toBuffer();
  const meta = await sharp(buf).metadata();
  const widths = [...new Set([...WIDTHS.filter((w) => w < meta.width), meta.width])];
  const outDir = path.join(OUT, path.dirname(job.key));
  await mkdir(outDir, { recursive: true });
  const name = path.basename(job.key);

  for (const w of widths) {
    const resized = sharp(buf).resize({ width: w, withoutEnlargement: true });
    await resized.clone().avif({ quality: 55, effort: 5 }).toFile(path.join(outDir, `${name}-${w}.avif`));
    await resized.clone().webp({ quality: 78 }).toFile(path.join(outDir, `${name}-${w}.webp`));
  }
  // Tiny blurred placeholder (inline data URI) to avoid empty boxes while loading
  const lqip = await sharp(buf).resize({ width: 24 }).blur(1.2).webp({ quality: 40 }).toBuffer();
  manifest[job.key] = {
    width: meta.width,
    height: meta.height,
    widths,
    lqip: `data:image/webp;base64,${lqip.toString('base64')}`,
  };
  console.log(`✓ ${job.key} ${meta.width}×${meta.height} → [${widths.join(', ')}]`);
}

await writeFile(path.join(root, 'src', 'data', 'image-manifest.json'), JSON.stringify(manifest, null, 2));
console.log('manifest written');
