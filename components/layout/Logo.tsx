import Link from "next/link";
import { cx } from "@/lib/utils";
import { routes } from "@/lib/nav";

/**
 * Both tones are always rendered and cross-faded so the header swap
 * (white over the hero → original once scrolled) is smooth, not a flicker.
 * The white variant is the same asset with `brightness(0) invert(1)`,
 * which keeps the PNG's alpha edges intact.
 */
export default function Logo({
  tone = "dark",
  className,
  imgClassName,
}: {
  tone?: "dark" | "light";
  className?: string;
  imgClassName?: string;
}) {
  const base =
    "absolute inset-0 size-full object-contain object-left transition-opacity duration-400";

  return (
    <Link
      href={routes.home}
      className={cx("block shrink-0", className)}
      aria-label="Centre Medical & Allied Health — home"
    >
      <span
        className={cx(
          "relative block aspect-[598/231] h-10 w-auto sm:h-11",
          imgClassName,
        )}
      >
        <img
          src="/images/logo.png"
          alt=""
          width={598}
          height={231}
          className={cx(base, tone === "light" ? "opacity-0" : "opacity-100")}
        />
        <img
          src="/images/logo.png"
          alt=""
          width={598}
          height={231}
          aria-hidden="true"
          className={cx(
            base,
            "[filter:brightness(0)_invert(1)]",
            tone === "light" ? "opacity-100" : "opacity-0",
          )}
        />
      </span>
    </Link>
  );
}
