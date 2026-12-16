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

## Editing the site

The easy way is **Site Studio** (`C:\Arbeit\SiteStudio`, the "Site Studio" shortcut on the Desktop).
Open this site in it, click any words or photos on the page to change them, move or hide
sections, then click **Publish**. It checks that the site still builds, commits only the content
files, pushes to `main`, and tells you when the change is live.

Everything Site Studio edits is plain JSON, so it can also be changed by hand:

| What                         | File                                   |
|------------------------------|----------------------------------------|
| Phone, email, name, service area, hours, Google/Facebook links | `src/data/business.json` |
| All the words on the page, services, reviews, slideshow photos, section order | `src/data/home.json` |
| Colors                       | `src/data/theme.json`                  |
| Job photo files              | `src/assets/jobs/` (Site Studio saves new ones in `src/assets/uploads/`) |
| Logo                         | `src/assets/brand/logo.png`            |
| What Site Studio's side panel shows | `site-studio.json`              |

Text in `home.json` can use `{owner}`, `{name}`, `{phone}`, `{city}`, `{state}`, `{area}` and
`{email}`; they're filled in from `business.json`. Commit and push to `main` and the site rebuilds
and redeploys on its own.

During `npm run dev` the page carries `data-edit` markers that Site Studio uses to find things;
production builds leave them out.

### Adding job photos

In Site Studio, click the slideshow (or open **Job photos** in the side panel) and drop photos in.
Full-size phone photos are fine: they're resized on upload and again at build time. (iPhone HEIC
photos need converting to JPG first.)

By hand: put the file in `src/assets/jobs/` and list it under `work.photos` in `src/data/home.json`:

```json
{ "image": "jobs/driveway-forest-acres-after.jpg", "title": "Driveway & walkway", "detail": "Forest Acres", "label": "After" }
```

`label` is `"Before"`, `"After"` or `""`. Photos show in the order listed. A typo in a file name
**fails the build** with a message naming the file, so a broken photo never goes live.

Until the list has photos, the slideshow shows one “job photo coming soon” card per service.

### Reviews

Each entry under `reviews.items` in `src/data/home.json` is one card (`quote`, `name`, `detail`).
The three placeholders have `"sample": true`, which shows a dashed border and a **SAMPLE** tag.
Replace the text and turn that off (a switch in Site Studio) once it's a real quote, with the
customer's OK. Remove every entry to hide the section and its menu link.

### Logo and preview images

`src/assets/brand/logo.png` was cut out of a photo of the business card, so it's a little soft.
If the original logo file exists (from whoever designed it), replace it: in Site Studio under
**Logo**, or by hand as `logo.png` (transparent PNG, roughly square) followed by:

```bash
npm run brand-images
```

That rebuilds the page's logo (`src/assets/brand/logo-on-black.jpg`), the browser tab icon,
the phone home-screen icon, the contact-card photo, and `public/share.jpg`, the preview image that
shows up when the link is texted or posted. The preview image has the phone number and service area
baked in, so it needs rebuilding when those change too. Site Studio does that on its own; by hand,
run the command again.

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
6. Change `liveUrl` in `site-studio.json` so Site Studio links to the new address.

## Before sending the link around

- [ ] Real job photos (**Job photos**)
- [ ] Real reviews, with **Sample** switched off (**Reviews**)
- [ ] Confirm the service area wording (**Business info**)
- [ ] List the renovation services (**Services**), or leave it as “ask us”
- [ ] Hours and a Google reviews link (**Business info**), if wanted
- [ ] Original logo file, if available (see above)

Names in bold are Site Studio's side-panel sections.

## Project structure

```
.
├── public/                    # copied as-is: icons, share.jpg, contact-photo.jpg
├── scripts/
│   └── make-brand-images.mjs  # npm run brand-images
├── site-studio.json           # what Site Studio shows and edits
├── src/
│   ├── assets/
│   │   ├── brand/             # logo.png (source), logo-on-black.jpg, brush.svg
│   │   ├── jobs/              # job photos
│   │   └── uploads/           # photos added with Site Studio (created on first upload)
│   ├── components/            # Hero, Slideshow, Services, Reviews, CallSection, ShareSection…
│   ├── data/                  # business.json, home.json, theme.json (+ business.ts helper)
│   ├── layouts/BaseLayout.astro
│   ├── lib/                   # content loading, links, share text, slideshow photos, edit markers
│   ├── pages/                 # index, 404, cola-home-renovation.vcf
│   ├── scripts/share.ts       # share sheet + copy link
│   └── styles/global.css      # type, buttons, default colors
├── .github/workflows/deploy.yml
└── astro.config.mjs
```

## Design notes

- **Palette:** the black business card plus the logo's sunset brush colors: sky blue `#4aa3f5`
  (the pressure-washing card), royal blue, violet, pink, orange and gold. Set in
  `src/data/theme.json` (the **Colors** section in Site Studio); `global.css` holds the defaults.
- **Type:** Bebas Neue for headings (like “PRESSURE WASHING” on the card), Barlow for text. Both
  are self-hosted from `@fontsource` (no Google Fonts requests).
- **Accessibility:** the slideshow can be paused, pauses itself for keyboard users and when off
  screen, and starts paused for people who've turned on reduced motion. Text colors meet WCAG AA
  contrast on their backgrounds.

## Credits

UI icons from [Feather](https://feathericons.com) (MIT). Fonts: Bebas Neue and Barlow (SIL Open
Font License).
