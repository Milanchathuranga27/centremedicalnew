/**
 * Dummy imagery only (CLAUDE.md §6).
 * Never source "correct" photos — these are placeholders with fixed aspect
 * ratios so swapping in real photography later needs no layout change.
 */
export const img = (w: number, h: number, seed: string | number) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const face = (n: number) => `https://i.pravatar.cc/400?img=${n}`;

/**
 * Real supplied headshots live in `public/images/doctors/<slug>.<ext>` (square).
 * Everyone without a supplied photo still falls back to `face()`.
 */
export const doctorPhoto = (slug: string, ext: "png" | "jpg" = "png") =>
  `/images/doctors/${slug}.${ext}`;
