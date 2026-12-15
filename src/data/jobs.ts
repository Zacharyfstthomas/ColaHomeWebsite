/**
 * Slideshow photos ("Recent work").
 *
 * 1. Drop photos into src/assets/jobs/. JPG, PNG or WebP straight off a phone
 *    is fine: they're resized and compressed automatically when the site builds.
 *    (iPhone HEIC photos need converting to JPG first.)
 * 2. That's it. Photos show in file-name order, captioned from the file name:
 *      "01-driveway-forest-acres-before.jpg"  →  "Driveway Forest Acres" + a BEFORE badge
 *    A leading number sets the order and isn't shown. Ending the name in
 *    -before / -after adds the badge.
 * 3. For nicer captions or a custom order, list photos below. Listed photos come
 *    first, in this order; anything in the folder that isn't listed follows.
 *
 * While the folder is empty, the slideshow shows "photo coming soon" cards.
 */
export interface JobPhoto {
  /** File name inside src/assets/jobs/ (case-sensitive), e.g. 'smith-driveway-after.jpg' */
  file: string;
  /** Short caption, e.g. 'Driveway & walkway' */
  title?: string;
  /** Second line, e.g. 'Forest Acres' */
  detail?: string;
  /** Adds a Before / After badge. */
  label?: 'Before' | 'After';
  /** What the photo shows, for screen readers. Defaults to the caption. */
  alt?: string;
}

export const jobs: JobPhoto[] = [
  // { file: 'driveway-before.jpg', title: 'Driveway', detail: 'Forest Acres', label: 'Before' },
  // { file: 'driveway-after.jpg', title: 'Driveway', detail: 'Forest Acres', label: 'After' },
];
