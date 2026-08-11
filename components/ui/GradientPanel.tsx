import { cx } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * The "premium" gradient ground from the reference prototype:
 * 3-stop gradient + blurred radial blobs (parallaxed) + masked dot grid.
 */
export default function GradientPanel({
  children,
  className,
  blobs = true,
}: {
  children: ReactNode;
  className?: string;
  blobs?: boolean;
}) {
  return (
    <div
      className={cx(
        // flex column so the content wrapper can `grow` into the panel's
        // min-height — a percentage `h-full` would collapse against it
        "relative isolate flex flex-col overflow-hidden bg-linear-175 from-secondary-700 via-secondary-600 to-primary-700",
        className,
      )}
    >
      <div aria-hidden className="dot-grid absolute inset-0 opacity-35" />
      {blobs && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <span
            data-parallax="0.15"
            className="absolute -top-40 -right-20 size-[520px] rounded-full bg-primary opacity-50 blur-[70px]"
          />
          <span
            data-parallax="0.25"
            className="absolute -bottom-44 left-[8%] size-[420px] rounded-full bg-glow-mint opacity-30 blur-[70px]"
          />
          <span
            data-parallax="0.1"
            className="absolute top-[18%] -left-32 size-[340px] rounded-full bg-secondary opacity-50 blur-[70px]"
          />
        </div>
      )}
      <div className="relative z-1 flex grow flex-col">{children}</div>
    </div>
  );
}
