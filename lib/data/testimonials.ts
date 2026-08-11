import { face } from "@/lib/images";

export type Testimonial = {
  quote: string;
  name: string;
  suburb: string;
  avatar: string;
};

/**
 * PLACEHOLDER CONTENT — the original site carries no patient reviews.
 * Kept clearly marked in the UI until real feedback is supplied.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Booking took a couple of minutes and I barely waited when I arrived. The doctor listened properly instead of rushing me through.",
    name: "Sarah M.",
    suburb: "Kings Langley",
    avatar: face(31),
  },
  {
    quote:
      "Having physio and my GP in the same centre saves me so much running around, and the pathology collection downstairs is a bonus.",
    name: "David L.",
    suburb: "Seven Hills",
    avatar: face(11),
  },
  {
    quote:
      "We’ve brought the kids here for years — immunisations, check-ups, everything. Always patient, always thorough with them.",
    name: "Priya R.",
    suburb: "Lalor Park",
    avatar: face(25),
  },
  {
    quote:
      "Bulk billing makes a real difference for our family, and being open on the weekend means I don’t have to take time off work.",
    name: "Michael T.",
    suburb: "Blacktown",
    avatar: face(13),
  },
];
