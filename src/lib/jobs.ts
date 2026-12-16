import type { ImageMetadata } from 'astro';
import { home, type JobPhoto } from './content';
import { findImage } from './images';

export interface Slide {
  image: ImageMetadata;
  title?: string;
  detail?: string;
  label?: 'Before' | 'After';
  alt: string;
}

function altText(job: JobPhoto): string {
  if (job.alt) return job.alt;
  const what = [job.title, job.detail].filter(Boolean).join(', ') || 'A recent job';
  return job.label ? `${what} (${job.label.toLowerCase()})` : what;
}

/** Slides for the "Recent work" slideshow, in the order listed in src/data/home.json (work.photos). */
export function getSlides(): Slide[] {
  return home.work.photos.map((job) => {
    const image = findImage(job.image);
    if (!image) {
      throw new Error(
        `src/data/home.json lists the photo "${job.image}", but there's no such file in src/assets/. ` +
          `Check the spelling (it's case-sensitive) or remove the entry.`,
      );
    }
    return {
      image,
      title: job.title || undefined,
      detail: job.detail || undefined,
      label: job.label || undefined,
      alt: altText(job),
    };
  });
}
