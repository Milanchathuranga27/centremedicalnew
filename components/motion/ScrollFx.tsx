"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * One global scroll listener drives every scroll-linked effect
 * (CLAUDE.md §4 motion #2, #5 + SITE-PLAN §2 "also global"):
 *   · parallax on [data-parallax] decorations — page-scroll driven by default,
 *     or viewport-relative with [data-parallax-mode="section"] so a decoration
 *     travels across its own section instead of drifting with absolute scroll
 *   · scroll-progress bar
 *   · sticky-header state via <html data-scrolled>
 *   · back-to-top visibility
 */
export default function ScrollFx() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = (sel: string) =>
      reduced ? [] : Array.from(document.querySelectorAll<HTMLElement>(sel));

    const layers = q("[data-parallax]:not([data-parallax-mode='section'])");
    const sectionLayers = q("[data-parallax-mode='section']");

    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;

      document.documentElement.dataset.scrolled = y > 40 ? "true" : "false";
      setShowTop(y > 600);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(y / max, 1) : 0);

      for (const el of layers) {
        const speed = parseFloat(el.dataset.parallax ?? "0");
        el.style.transform = `translate3d(0, ${(y * speed * 0.3).toFixed(2)}px, 0)`;
      }

      // section-relative — measure the untransformed parent (a transformed
      // element's own rect would feed its offset straight back in), and read
      // every rect before writing any transform to avoid layout thrash
      const vh = window.innerHeight;
      const rects = sectionLayers.map((el) =>
        (el.parentElement ?? el).getBoundingClientRect(),
      );
      sectionLayers.forEach((el, i) => {
        const speed = parseFloat(el.dataset.parallax ?? "0");
        const r = rects[i];
        // 0 when the host is centred in the viewport, ±1 a viewport away
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        const offset = -Math.max(-1, Math.min(1, p)) * speed * 100;
        el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <>
      <div
        aria-hidden
        className="fixed inset-x-0 top-0 z-200 h-[3px] origin-left bg-linear-to-r from-primary to-secondary transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed right-5 bottom-24 z-80 flex size-12 items-center justify-center rounded-full bg-primary text-white shadow-md transition-all duration-300 hover:bg-primary-600 lg:bottom-7 ${
          showTop
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-2.5 opacity-0"
        }`}
      >
        <ArrowUp className="size-5" />
      </button>
    </>
  );
}
