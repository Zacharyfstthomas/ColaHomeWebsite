export interface Testimonial {
  /** The customer's own words. A sentence or two is plenty. */
  quote: string;
  /** How they'd like to be credited, e.g. 'Sarah K.' */
  name: string;
  /** Optional line under the name, e.g. 'Forest Acres · Driveway & patio' */
  detail?: string;
  /**
   * Marks placeholder text: the card shows a "Sample" tag.
   * Delete this line once the entry is a real customer quote.
   */
  sample?: boolean;
}

// Shown in this order. Remove every entry to hide the Reviews section entirely.
export const testimonials: Testimonial[] = [
  {
    sample: true,
    quote:
      'Replace this with a real quote from a customer. One or two sentences about the job and how it turned out reads best.',
    name: 'Customer name',
    detail: 'Neighborhood · Driveway & walkway',
  },
  {
    sample: true,
    quote:
      'Ask happy customers if you can quote them here. Specific beats general: “the green was gone off our siding by lunch” says more than “great job.”',
    name: 'Customer name',
    detail: 'Neighborhood · Vinyl siding',
  },
  {
    sample: true,
    quote:
      'First name and last initial is plenty. Naming the neighborhood helps people nearby trust it. That’s how word of mouth works online.',
    name: 'Customer name',
    detail: 'Neighborhood · Brick washing',
  },
];
