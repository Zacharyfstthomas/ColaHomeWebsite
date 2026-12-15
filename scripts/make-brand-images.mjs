// Builds the brand images from src/assets/brand/logo.png (transparent PNG):
//
//   src/assets/brand/logo-on-black.jpg   the logo as shown on the page (see below)
//   public/favicon-32.png         browser tab icon
//   public/apple-touch-icon.png   icon when someone saves the site to a phone home screen
//   public/icon-512.png           large icon (Android / search results)
//   public/share.jpg              link-preview image shown when the site is texted or posted
//   public/contact-photo.jpg      photo embedded in the "Save contact" card
//
// Run after replacing the logo or changing the phone number:
//   npm run brand-images
//
// Text uses the same fonts as the site (Bebas Neue + Barlow from @fontsource).

import sharp from 'sharp';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { inflateSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => path.join(root, ...p);

// Pull the phone number + area straight from the site's business info so the
// preview image can't drift out of sync with the site.
const businessSrc = readFileSync(at('src/data/business.ts'), 'utf8');
const pick = (re, fallback) => (businessSrc.match(re) || [])[1] || fallback;
const PHONE = pick(/display:\s*'([^']+)'/, '(803) 822-9843');
const AREA = pick(/serviceArea:\s*'([^']+)'/, 'Columbia, SC');

const LOGO = at('src/assets/brand/logo.png');
const BG = '#07070b';

/**
 * The text renderer can't read WOFF, so unpack the @fontsource WOFF files into
 * plain TrueType files in a temp folder. (WOFF is just zlib-compressed tables.)
 */
function woffToTtf(woffPath) {
  const woff = readFileSync(woffPath);
  if (woff.toString('ascii', 0, 4) !== 'wOFF') throw new Error(`${woffPath} is not a WOFF file`);
  const flavor = woff.readUInt32BE(4);
  const numTables = woff.readUInt16BE(12);
  const tables = [];
  for (let i = 0; i < numTables; i++) {
    const e = 44 + i * 20;
    const offset = woff.readUInt32BE(e + 4), compLength = woff.readUInt32BE(e + 8), origLength = woff.readUInt32BE(e + 12);
    const raw = woff.subarray(offset, offset + compLength);
    tables.push({
      tag: woff.subarray(e, e + 4),
      checksum: woff.readUInt32BE(e + 16),
      data: compLength < origLength ? inflateSync(raw) : raw,
    });
  }
  const pow2 = 2 ** Math.floor(Math.log2(numTables));
  const header = Buffer.alloc(12 + numTables * 16);
  header.writeUInt32BE(flavor, 0);
  header.writeUInt16BE(numTables, 4);
  header.writeUInt16BE(pow2 * 16, 6);
  header.writeUInt16BE(Math.log2(pow2), 8);
  header.writeUInt16BE(numTables * 16 - pow2 * 16, 10);
  const chunks = [header];
  let offset = header.length;
  tables.forEach((t, i) => {
    const r = 12 + i * 16;
    t.tag.copy(header, r);
    header.writeUInt32BE(t.checksum, r + 4);
    header.writeUInt32BE(offset, r + 8);
    header.writeUInt32BE(t.data.length, r + 12);
    const padded = Buffer.alloc(Math.ceil(t.data.length / 4) * 4);
    t.data.copy(padded);
    chunks.push(padded);
    offset += padded.length;
  });
  const out = path.join(fontDir, path.basename(woffPath).replace(/\.woff$/, '.ttf'));
  writeFileSync(out, Buffer.concat(chunks));
  return out;
}

const fontDir = mkdtempSync(path.join(tmpdir(), 'cola-fonts-'));
const fontsource = (file) => at('node_modules/@fontsource', file);
const fonts = {
  bebas: woffToTtf(fontsource('bebas-neue/files/bebas-neue-latin-400-normal.woff')),
  barlow500: woffToTtf(fontsource('barlow/files/barlow-latin-500-normal.woff')),
  barlow600: woffToTtf(fontsource('barlow/files/barlow-latin-600-normal.woff')),
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Render one line of text to a transparent PNG buffer, shrunk to `maxWidth` if needed.
 * `family` is the name stored in the font file; the trailing comma stops Pango from
 * reading words like "SemiBold" as a style.
 */
async function text(str, { family, fontfile, size, color = '#ffffff', spacing = 0, maxWidth = Infinity }) {
  const markup = `<span foreground="${color}" letter_spacing="${Math.round(spacing * 1024)}">${esc(str)}</span>`;
  let { data, info } = await sharp({
    text: { text: markup, font: `${family}, ${size}`, fontfile, rgba: true, dpi: 72 },
  }).png().toBuffer({ resolveWithObject: true });
  if (info.width > maxWidth) {
    ({ data, info } = await sharp(data).resize({ width: Math.floor(maxWidth) }).png().toBuffer({ resolveWithObject: true }));
  }
  return { data, width: info.width, height: info.height };
}

/** Fill a text mask with the brand's sunset gradient. */
async function gradientText(t) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${t.width}" height="${t.height}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#4aa3f5"/><stop offset="0.3" stop-color="#7b5cf0"/>
      <stop offset="0.55" stop-color="#e6489a"/><stop offset="0.8" stop-color="#ff7a2e"/>
      <stop offset="1" stop-color="#ffcf3a"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/></svg>`;
  const data = await sharp(Buffer.from(svg)).composite([{ input: t.data, blend: 'dest-in' }]).png().toBuffer();
  return { ...t, data };
}

/** Logo centered on a black disc, as a square PNG of `size` px. */
async function badge(size, { pad = 0.06, background = 'transparent' } = {}) {
  const inner = Math.round(size * (1 - pad * 2));
  const logo = await sharp(LOGO).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const disc = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    ${background === 'transparent' ? '' : `<rect width="100%" height="100%" fill="${background}"/>`}
    <circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="${BG}"/></svg>`);
  const off = Math.round((size - inner) / 2);
  return sharp(disc).composite([{ input: logo, left: off, top: off }]).png().toBuffer();
}

// --- logo for the page ----------------------------------------------------------
// The logo flattened onto pure black. The site shows it with
// `mix-blend-mode: lighten`, so the black takes on the dark page behind it.
// Without the alpha channel the web-sized copies are about a fifth of the size.
// The linear() step pushes faint leftover haze from the card photo to true black.
await sharp(await sharp(LOGO).flatten({ background: '#000000' }).toBuffer())
  .linear(1.1, -26)
  .resize(1400, 1400, { fit: 'inside' })
  .jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: '4:4:4' })
  .toFile(at('src/assets/brand/logo-on-black.jpg'));

// --- icons -------------------------------------------------------------------
await sharp(await badge(256, { pad: 0.02 })).resize(32, 32).png().toFile(at('public/favicon-32.png'));
await sharp(await badge(180, { pad: 0.08, background: BG })).png().toFile(at('public/apple-touch-icon.png'));
await sharp(await badge(512, { pad: 0.08, background: BG })).png().toFile(at('public/icon-512.png'));
await sharp(await badge(256, { pad: 0.06, background: BG })).flatten({ background: BG }).jpeg({ quality: 86 }).toFile(at('public/contact-photo.jpg'));

// --- link preview (1200 x 630) -----------------------------------------------
const W = 1200, H = 630;
const bgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="a" cx="0.24" cy="0.3" r="0.55"><stop offset="0" stop-color="#3b63f0" stop-opacity="0.38"/><stop offset="1" stop-color="#3b63f0" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="0.3" cy="0.95" r="0.5"><stop offset="0" stop-color="#ff7a2e" stop-opacity="0.30"/><stop offset="1" stop-color="#ff7a2e" stop-opacity="0"/></radialGradient>
    <radialGradient id="c" cx="0.95" cy="0.05" r="0.45"><stop offset="0" stop-color="#e6489a" stop-opacity="0.16"/><stop offset="1" stop-color="#e6489a" stop-opacity="0"/></radialGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#4aa3f5"/><stop offset="0.3" stop-color="#7b5cf0"/><stop offset="0.55" stop-color="#e6489a"/><stop offset="0.8" stop-color="#ff7a2e"/><stop offset="1" stop-color="#ffcf3a"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="${BG}"/>
  <rect width="100%" height="100%" fill="url(#a)"/><rect width="100%" height="100%" fill="url(#b)"/><rect width="100%" height="100%" fill="url(#c)"/>
  <rect x="0" y="${H - 10}" width="${W}" height="10" fill="url(#bar)"/>
</svg>`;

const logoSize = 500;
const logo = await sharp(LOGO).resize(logoSize, logoSize).png().toBuffer();

const X = 590;
const maxWidth = W - X - 50;
const bebas = { family: 'Bebas Neue', fontfile: fonts.bebas, maxWidth };
const line1 = await text('PRESSURE WASHING', { ...bebas, size: 80, spacing: 1.5 });
const line2 = await text('& HOME RENOVATION', { ...bebas, size: 80, spacing: 1.5 });
const area = await text(AREA, { family: 'Barlow Medium', fontfile: fonts.barlow500, size: 32, color: '#c9c9d6', maxWidth });
const callLabel = await text('CALL OR TEXT', { family: 'Barlow SemiBold', fontfile: fonts.barlow600, size: 24, color: '#ffcf3a', spacing: 3, maxWidth });
const phone = await gradientText(await text(PHONE, { ...bebas, size: 112, spacing: 2 }));

let y = 128;
const layers = [{ input: logo, left: 60, top: Math.round((H - 10 - logoSize) / 2) }];
for (const [t, gap] of [[line1, 2], [line2, 20], [area, 46], [callLabel, 6], [phone, 0]]) {
  layers.push({ input: t.data, left: X, top: y });
  y += t.height + gap;
}
await sharp(Buffer.from(bgSvg)).composite(layers).jpeg({ quality: 88, mozjpeg: true }).toFile(at('public/share.jpg'));

console.log(`Brand images written to public/ (phone ${PHONE}, area "${AREA}").`);
