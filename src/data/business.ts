/**
 * Business details, all in one place: edit src/data/business.json (or use Site Studio).
 *
 * Every section of the site, the "Save contact" card, the share text and the
 * search-engine data read from here. The link-preview image reads the phone
 * number and service area too, but only when you run `npm run brand-images`
 * (Site Studio runs it for you when you publish a change to them).
 */
import data from './business.json';

const digits = data.phone.replace(/\D/g, '');

export const business = {
  ...data,
  phone: {
    /** As written in business.json, e.g. '(803) 822-9843'. */
    display: data.phone,
    /** The same number in +1 format, used for tap-to-call and text links. */
    e164: `+${digits.length === 10 ? `1${digits}` : digits}`,
  },
};
