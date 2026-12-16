import type { ImageMetadata } from 'astro';

// Photos the content files can point at, found at build time. Only these folders,
// so the brand artwork (which components import directly) isn't bundled twice.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/{jobs,uploads}/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}',
  { eager: true },
);

/** An image by its path inside src/assets/, e.g. 'jobs/driveway-after.jpg'. */
export function findImage(path: string): ImageMetadata | undefined {
  return files[`../assets/${path.replace(/^\/+/, '')}`]?.default;
}
