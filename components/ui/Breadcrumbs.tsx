import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cx } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

/**
 * Trail for inner pages. The last crumb is the current page and never links —
 * it carries `aria-current="page"` instead.
 */
export default function Breadcrumbs({
  items,
  tone = "light",
  className,
}: {
  items: Crumb[];
  /** "light" = white text over the gradient banner */
  tone?: "light" | "dark";
  className?: string;
}) {
  const light = tone === "light";

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.82rem] font-medium">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {i > 0 && (
                <ChevronRight
                  aria-hidden
                  className={cx(
                    "size-3.5 shrink-0",
                    light ? "text-white/40" : "text-ink-3",
                  )}
                />
              )}
              {last || !item.href ? (
                <span
                  aria-current={last ? "page" : undefined}
                  className={light ? "text-white" : "text-ink"}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cx(
                    "transition-colors",
                    light
                      ? "text-white/65 hover:text-white"
                      : "text-ink-2 hover:text-primary-700",
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
