// @ts-check
import { defineConfig } from 'astro/config';

// Served as a GitHub Pages project site for now:
//   https://zacharyfstthomas.github.io/ColaHomeWebsite/
//
// To move to colahomerenovation.com later: set `site` to
// 'https://colahomerenovation.com', delete the `base` line, and add a
// public/CNAME file (see README → "Moving to colahomerenovation.com").
// `site` also feeds the link-preview image, the QR code and the share text,
// so those update on their own after the switch.
export default defineConfig({
  site: 'https://zacharyfstthomas.github.io',
  base: '/ColaHomeWebsite',
  trailingSlash: 'ignore',
});
