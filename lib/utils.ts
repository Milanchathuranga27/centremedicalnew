/** Tiny class-name joiner — no need for a dependency at this size. */
export const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(" ");

/** (02) 9624 4449 → tel:+61296244449 */
export const telHref = (display: string) =>
  `tel:${display.replace(/[^\d]/g, "").replace(/^0/, "+61")}`;
