/**
 * Centralised hrefs.
 *
 * Phase 2 of SITE-PLAN.md §7 builds the Home page only, so links point at
 * in-page anchors for now. When the inner routes land (phases 3–7) swap the
 * values here — nothing else references raw hrefs.
 */
export const routes = {
  home: "/#top",
  book: "/#book",
  services: "/services",
  doctors: "/doctors",
  alliedHealth: "/#doctors",
  about: "/about",
  appointments: "/#how-booking",
  fees: "/#hours",
  forms: "/#faq",
  patientInfo: "/#faq",
  feedback: "/contact#enquiry",
  contact: "/contact",
  privacy: "/contact",
  disclaimer: "/contact",
  faq: "/#faq",
} as const;

/** `/services/physiotherapy` — the only per-item route built so far. */
export const serviceHref = (slug: string) => `/services/${slug}`;

export const primaryNav = [
  { label: "Home", href: routes.home },
  { label: "Services", href: routes.services },
  { label: "Our Doctors", href: routes.doctors },
  { label: "About", href: routes.about },
  { label: "Patient Info", href: routes.faq },
  { label: "Contact", href: routes.contact },
];
