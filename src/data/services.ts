import type { IconName } from '../components/icons';

export interface Service {
  name: string;
  blurb: string;
  icon: IconName;
}

/** Straight from the business card, in the same order. */
export const pressureWashing: Service[] = [
  {
    name: 'Exterior vinyl siding detail',
    icon: 'siding',
    blurb: 'Mildew, green streaks and built-up dirt washed off your siding.',
  },
  {
    name: 'Exterior brick washing',
    icon: 'brick',
    blurb: 'Dirt, algae and grime lifted out of exterior brick.',
  },
  {
    name: 'Driveways',
    icon: 'driveway',
    blurb: 'Concrete taken from gray and grimy back to clean.',
  },
  {
    name: 'Walkways',
    icon: 'walkway',
    blurb: 'Clean paths and steps from the curb to your front door.',
  },
  {
    name: 'Patios',
    icon: 'patio',
    blurb: 'Your outdoor space, ready for company again.',
  },
];

/**
 * Renovation work to list by name, e.g. 'Interior painting', 'Deck repair'.
 * Leave empty to show only the "ask us" note from the business card.
 */
export const renovationServices: string[] = [];
