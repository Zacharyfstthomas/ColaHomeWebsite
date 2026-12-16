/**
 * The site's words, lists and colors, typed.
 *
 * The text itself lives in src/data/*.json so Site Studio (or a person with a
 * text editor) can change it without touching the components.
 */
import homeJson from '../data/home.json';
import themeJson from '../data/theme.json';
import type { IconName } from '../components/icons';
import { business } from '../data/business';

export interface Section {
  /** Which block of the home page: hero, band, work, services, reviews, call, share. */
  id: string;
  visible: boolean;
}

export interface Service {
  name: string;
  icon: IconName;
  blurb: string;
}

export interface Review {
  /** The customer's own words. A sentence or two is plenty. */
  quote: string;
  /** How they'd like to be credited, e.g. 'Sarah K.' */
  name: string;
  /** Optional line under the name, e.g. 'Forest Acres · Driveway & patio' */
  detail?: string;
  /** Placeholder text: the card shows a "Sample" tag. */
  sample?: boolean;
}

export interface JobPhoto {
  /** Path inside src/assets/, e.g. 'jobs/smith-driveway-after.jpg' (case-sensitive). */
  image: string;
  /** Short caption, e.g. 'Driveway & walkway' */
  title?: string;
  /** Second line, e.g. 'Forest Acres' */
  detail?: string;
  /** Adds a Before / After badge. */
  label?: '' | 'Before' | 'After';
  /** What the photo shows, for screen readers. Defaults to the caption. */
  alt?: string;
}

export interface HomeContent {
  sections: Section[];
  seo: { title: string; description: string; shareTitle: string; shareDescription: string };
  header: { tagline: string };
  hero: { pill: string; title: string; highlight: string; lede: string; secondaryButton: string; note: string };
  band: { items: string[] };
  work: { navLabel: string; eyebrow: string; title: string; lede: string; cta: string; photos: JobPhoto[] };
  services: {
    navLabel: string;
    eyebrow: string;
    title: string;
    lede: string;
    pressureWashing: { title: string; items: Service[] };
    renovation: { title: string; ask: string; body: string; items: string[]; button: string };
  };
  reviews: { navLabel: string; eyebrow: string; title: string; lede: string; googleLinkText: string; items: Review[] };
  call: {
    eyebrow: string;
    title: string;
    lede: string;
    callButton: string;
    textButton: string;
    saveButton: string;
    areaLabel: string;
    hoursLabel: string;
    emailLabel: string;
    /** Pre-filled text message to the business. */
    textMessage: string;
  };
  share: {
    navLabel: string;
    eyebrow: string;
    title: string;
    lede: string;
    shareButton: string;
    textButton: string;
    copyButton: string;
    previewLabel: string;
    /** What gets sent when someone passes the site along. {url} is the website address. */
    message: string;
    qrTitle: string;
    qrText: string;
  };
  footer: { tagline: string };
}

export const home = homeJson as HomeContent;
export const theme = themeJson as { colors: Record<string, string> };

/**
 * Fills {owner}, {name}, {phone}, {city}, {state}, {area} and {email} from
 * business.json into a sentence, plus any extras such as {url}.
 */
export function fill(template: string, extra: Record<string, string> = {}): string {
  const values: Record<string, string> = {
    owner: business.owner,
    name: business.name,
    phone: business.phone.display,
    city: business.city,
    state: business.state,
    area: business.serviceArea,
    email: business.email,
    ...extra,
  };
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

/** Theme colors as CSS custom properties, for the <html> style attribute. */
export const themeStyle = Object.entries(theme.colors)
  .map(([name, value]) => `--${name}: ${value}`)
  .join('; ');
