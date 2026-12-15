/**
 * Business details, all in one place.
 *
 * Every section of the site, the "Save contact" card, the share text and the
 * search-engine data read from here. The link-preview image reads the phone
 * number and service area from here too, but only when you run
 * `npm run brand-images`.
 */
export const business = {
  name: 'COLA Home Renovation',
  legalName: 'COLA Home Renovation LLC',

  /** First name used in buttons and copy ("Call Matthew"). */
  owner: 'Matthew',

  phone: {
    display: '(803) 822-9843',
    /** The same number in +1 format, used for tap-to-call and text links. */
    e164: '+18038229843',
  },

  /** Shown small in the contact section and footer. Calls are the main ask. */
  email: 'matthew@colahomerenovation.com',

  /** Where the work happens. Shown in the contact section and footer. */
  serviceArea: 'Columbia, SC & the Midlands',
  city: 'Columbia',
  state: 'SC',

  /** Optional, e.g. 'Mon–Sat, 8am–6pm'. Leave empty to hide. */
  hours: '',

  /** Optional profile links. Leave empty to hide. */
  links: {
    /** Google Business Profile link. Adds "Read more reviews on Google" under the reviews. */
    googleReviews: '',
    facebook: '',
    instagram: '',
  },
} as const;
