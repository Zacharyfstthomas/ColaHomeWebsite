import { business } from '../data/business';
import { fill, home } from './content';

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

/** What gets sent when someone passes the site along to a friend (share.message in home.json). */
export function shareMessage(url: string): string {
  return fill(home.share.message, { url });
}

/** Pre-filled text to the business, so a lead from the website is easy to spot (call.textMessage). */
export const textOwnerHref = smsHref(fill(home.call.textMessage), business.phone.e164);

/** "Sarah K." → "SK" for the review avatars. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('');
