// "Save contact" card. Built once at build time into cola-home-renovation.vcf.
// Opening it on a phone offers to add the business to Contacts, which makes
// passing the number along later easy.
import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { business } from '../data/business';
import { absoluteUrl } from '../lib/site';

/** Escape a vCard text value. */
const esc = (value: string) =>
  value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

/** vCard lines must be folded at 75 characters (continuation lines start with a space). */
function fold(line: string): string {
  if (line.length <= 75) return line;
  const parts = [line.slice(0, 75)];
  for (let i = 75; i < line.length; i += 74) parts.push(' ' + line.slice(i, i + 74));
  return parts.join('\r\n');
}

export const GET: APIRoute = async ({ site }) => {
  let photo = '';
  try {
    // Made by `npm run brand-images`; the card still works without it.
    photo = (await readFile(path.join(process.cwd(), 'public', 'contact-photo.jpg'))).toString('base64');
  } catch {
    photo = '';
  }

  const e164 = business.phone.e164; // +18038229843
  const phone = `+1 ${e164.slice(2, 5)}-${e164.slice(5, 8)}-${e164.slice(8)}`;

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:;${esc(business.owner)};;;`,
    `FN:${esc(`${business.owner} - ${business.name}`)}`,
    `ORG:${esc(business.legalName)}`,
    `TEL;TYPE=WORK,VOICE:${phone}`,
    `EMAIL;TYPE=INTERNET,WORK:${business.email}`,
    `URL:${absoluteUrl(site)}`,
    `NOTE:${esc(`Pressure washing & home renovation. ${business.serviceArea}.`)}`,
    ...(photo ? [`PHOTO;ENCODING=b;TYPE=JPEG:${photo}`] : []),
    'END:VCARD',
  ];

  return new Response(lines.map(fold).join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  });
};
