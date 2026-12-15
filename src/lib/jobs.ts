import type { ImageMetadata } from 'astro';
import { jobs, type JobPhoto } from '../data/jobs';

// Every image in src/assets/jobs/, found at build time.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/jobs/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true },
);

export interface Slide extends JobPhoto {
  image: ImageMetadata;
  alt: string;
}

const fileName = (path: string) => path.split('/').pop() ?? path;

/** "01-driveway-forest-acres-before.jpg" → { title: 'Driveway Forest Acres', label: 'Before' } */
function fromFileName(file: string): Pick<JobPhoto, 'title' | 'label'> {
  let stem = file.replace(/\.[^.]+$/, '').replace(/^\d+[\s_-]*/, '');
  let label: JobPhoto['label'];
  const tag = stem.match(/[\s_-]+(before|after)$/i);
  if (tag) {
    label = tag[1]!.toLowerCase() === 'before' ? 'Before' : 'After';
    stem = stem.slice(0, tag.index);
  }
  const title = stem
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((w) => w[0]!.toUpperCase() + w.slice(1))
    .join(' ');
  return { title: title || undefined, label };
}

function altText(job: JobPhoto): string {
  if (job.alt) return job.alt;
  const what = [job.title, job.detail].filter(Boolean).join(', ') || 'A recent job';
  return job.label ? `${what} (${job.label.toLowerCase()})` : what;
}

/** Slides for the "Recent work" slideshow: listed photos first, then the rest of the folder. */
export function getSlides(): Slide[] {
  const byName = new Map(Object.entries(files).map(([path, mod]) => [fileName(path), mod.default]));
  const slides: Slide[] = [];
  const listed = new Set<string>();

  for (const job of jobs) {
    const image = byName.get(job.file);
    if (!image) {
      throw new Error(
        `src/data/jobs.ts lists "${job.file}", but there's no such file in src/assets/jobs/. ` +
          `Check the spelling (it's case-sensitive) or remove the entry.`,
      );
    }
    const auto = fromFileName(job.file);
    const merged = { ...auto, ...job };
    slides.push({ ...merged, image, alt: altText(merged) });
    listed.add(job.file);
  }

  const rest = [...byName.keys()]
    .filter((name) => !listed.has(name))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  for (const name of rest) {
    const job: JobPhoto = { file: name, ...fromFileName(name) };
    slides.push({ ...job, image: byName.get(name)!, alt: altText(job) });
  }

  return slides;
}
