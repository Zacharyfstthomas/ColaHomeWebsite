# COLA Home Renovation — Website

A one-page Astro site for COLA Home Renovation LLC (pressure washing & home renovation,
Columbia, SC). Built to be passed around by word of mouth: every section pushes toward
a phone call, and sharing it with a friend takes one tap.

- **Calls first.** Tap-to-call in the header, hero, services and contact sections, plus a call
  bar pinned to the bottom of phones. Email is shown, but small.
- **Recent work slideshow.** Autoplays, swipes, pauses on hover, and drops in any photos you add.
- **Reviews.** Customer quotes in a simple list.
- **Pass it on.** Share sheet, text-a-friend with a pre-written message, copy link, a QR code,
  and a link-preview image that shows the logo and number when the link is texted.
- **Save contact.** A vCard download, so people can add the number to their phone.

## Quick start

```bash
npm install          # one-time
npm run dev          # → http://localhost:4321/ColaHomeWebsite/
npm run build        # type-check + production build into dist/
```

Needs Node 22.23 or newer (Astro 7).

## Where to change things

| What                         | File                                   |
|------------------------------|----------------------------------------|
| Phone, email, name, area, hours, Google/Facebook links | `src/data/business.ts` |
| Pressure washing list + renovation services | `src/data/services.ts`  |
| Reviews / testimonials       | `src/data/testimonials.ts`             |
| Job photos                   | drop files in `src/assets/jobs/`       |
| Photo captions / order       | `src/data/jobs.ts` (optional)          |
| Logo                         | `src/assets/brand/logo.png`            |
| Colors and fonts             | top of `src/styles/global.css`         |

Commit and push to `main`; the site rebuilds and redeploys on its own.

### Adding job photos

1. Put JPG, PNG or WebP photos in `src/assets/jobs/`. Full-size phone photos are fine: the build
   resizes and compresses them. (iPhone HEIC photos need converting to JPG first.)
2. Name them so the caption writes itself:
   - `01-driveway-forest-acres-before.jpg` → “Driveway Forest Acres” with a **BEFORE** badge
   - `02-driveway-forest-acres-after.jpg` → same caption with an **AFTER** badge
   - The leading number sets the order and isn't shown.
3. Want nicer captions? List the photo in `src/data/jobs.ts`:
   ```ts
   { file: '02-driveway-forest-acres-after.jpg', title: 'Driveway & walkway', detail: 'Forest Acres', label: 'After' },
   ```
   A typo in a listed file name **fails the build** with a message naming the file, so a broken
   photo never goes live.

Until the folder has photos, the slideshow shows one “job photo coming soon” card per service.

### Reviews

Each entry in `src/data/testimonials.ts` is one card. The three placeholders are marked
`sample: true`, which shows a dashed border and a **SAMPLE** tag. Replace the text and delete that
line once it's a real quote (get the customer's OK first). Remove every entry to hide the section
and its menu link.

### Logo and preview images

`src/assets/brand/logo.png` was cut out of a photo of the business card, so it's a little soft.
If the original logo file exists (from whoever designed it), drop it in as `logo.png`
(transparent PNG, roughly square) and run:

```bash
npm run brand-images
```

That rebuilds the page's logo (`src/assets/brand/logo-on-black.jpg`), the browser tab icon,
the phone home-screen icon, the contact-card photo, and `public/share.jpg`, the preview image that
shows up when the link is texted or posted. Run it again whenever the phone number or service area
changes, since the preview image has them baked in.

## Deploying to GitHub Pages

One-time setup on GitHub:

1. Create a repository named **ColaHomeWebsite** and push this folder to `main`.
2. In the repo: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes the site.

It goes live at **https://zacharyfstthomas.github.io/ColaHomeWebsite/**.
(Different repo name? Change `base` in `astro.config.mjs` to match.)

### Moving to colahomerenovation.com

The business email already uses this domain, so the site can live there too:

1. In `astro.config.mjs`, set `site: 'https://colahomerenovation.com'` and delete the `base` line.
2. Add a file `public/CNAME` containing just `colahomerenovation.com`.
3. At the domain registrar, add DNS records. **Only add or replace the A / AAAA / `www` records;
   leave the MX and other email records alone or the email will stop working.**
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` for `www`: `zacharyfstthomas.github.io`
4. In **Settings → Pages**, enter the custom domain, wait for the DNS check, then tick **Enforce HTTPS**.
5. Run `npm run brand-images` and push. The QR code, share text and link previews pick up the new
   address on that build.

## Before sending the link around

- [ ] Real job photos in `src/assets/jobs/`
- [ ] Real reviews in `src/data/testimonials.ts` (and `sample: true` lines removed)
- [ ] Confirm the service area wording in `src/data/business.ts`
- [ ] Fill in `renovationServices` in `src/data/services.ts` (or leave it as “ask us”)
- [ ] Hours and a Google reviews link in `src/data/business.ts`, if wanted
- [ ] Original logo file, if available (see above)

## Project structure

```
.
├── public/                    # copied as-is: icons, share.jpg, contact-photo.jpg
├── scripts/
│   └── make-brand-images.mjs  # npm run brand-images
├── src/
│   ├── assets/
│   │   ├── brand/             # logo.png (source), logo-on-black.jpg, brush.svg
│   │   └── jobs/              # ← job photos go here
│   ├── components/            # Hero, Slideshow, Services, Reviews, CallSection, ShareSection…
│   ├── data/                  # business.ts, services.ts, testimonials.ts, jobs.ts
│   ├── layouts/BaseLayout.astro
│   ├── lib/                   # helpers (links, share text, slideshow photo loader)
│   ├── pages/                 # index, 404, cola-home-renovation.vcf
│   ├── scripts/share.ts       # share sheet + copy link
│   └── styles/global.css      # colors, type, buttons
├── .github/workflows/deploy.yml
└── astro.config.mjs
```

## Design notes

- **Palette:** the black business card plus the logo's sunset brush colors: sky blue `#4aa3f5`
  (the pressure-washing card), royal blue, violet, pink, orange and gold. Defined as CSS variables
  at the top of `global.css`.
- **Type:** Bebas Neue for headings (like “PRESSURE WASHING” on the card), Barlow for text. Both
  are self-hosted from `@fontsource` (no Google Fonts requests).
- **Accessibility:** the slideshow can be paused, pauses itself for keyboard users and when off
  screen, and starts paused for people who've turned on reduced motion. Text colors meet WCAG AA
  contrast on their backgrounds.

## Credits

UI icons from [Feather](https://feathericons.com) (MIT). Fonts: Bebas Neue and Barlow (SIL Open
Font License).
