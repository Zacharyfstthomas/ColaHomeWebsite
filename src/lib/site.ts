import { business } from '../data/business';

/** Site base path without a trailing slash: '/ColaHomeWebsite' or ''. */
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** A path inside the site, with the base path applied. */
export const href = (path = '') => `${base}/${path.replace(/^\//, '')}`;

/** Absolute URL of a path inside the site (for link previews, QR code, share text). */
export function absoluteUrl(site: URL | undefined, path = ''): string {
  const fallback = 'https://zacharyfstthomas.github.io';
  return new URL(href(path), site ?? fallback).href;
}

export const telHref = `tel:${business.phone.e164}`;

/**
 * sms: link. The `?&body=` form works on both iPhone and Android.
 * Pass `to` to text a specific number, or leave it empty to let the person pick.
 */
export function smsHref(body?: string, to = ''): string {
  return body ? `sms:${to}?&body=${encodeURIComponent(body)}` : `sms:${to}`;
}

/** What gets sent when someone passes the site along to a friend. */
export function shareMessage(url: string): string {
  return `You should call ${business.owner} at ${business.name} for pressure washing or renovation work: ${business.phone.display}. Here's the website: ${url}`;
}

/** Pre-filled text to the business, so a lead from the website is easy to spot. */
export const textOwnerHref = smsHref(
  `Hi ${business.owner}, I found ${business.name} through your website. I'm interested in: `,
  business.phone.e164,
);

/** "Sarah K." → "SK" for the review avatars. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('');
