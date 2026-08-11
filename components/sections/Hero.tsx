"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BadgeCheck, CalendarDays, Phone, Users } from "lucide-react";
import BookingPreview from "@/components/sections/BookingPreview";
import GradientPanel from "@/components/ui/GradientPanel";
import { practice } from "@/lib/data/practice";
import { routes } from "@/lib/nav";
import { cx, telHref } from "@/lib/utils";

const chips = [
  { icon: BadgeCheck, label: "Bulk billing" },
  { icon: Users, label: "6 GPs on site" },
  { icon: CalendarDays, label: "Open 7 days" },
  { icon: BadgeCheck, label: "AGPAL accredited" },
];

const SLIDE_MS = 7000;
const SLIDES = 2;
/* below this many px of horizontal travel a touch is a tap/scroll, not a swipe */
const SWIPE_PX = 48;

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (next: number) => setSlide(((next % SLIDES) + SLIDES) % SLIDES),
    [],
  );

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => setSlide((s) => (s + 1) % SLIDES), SLIDE_MS);
    return () => clearInterval(id);
  }, [paused, slide]);

  return (
    <section
      id="top"
      className="-mt-21"
      aria-roledescription="carousel"
      aria-label="Centre Medical & Allied Health highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(slide + 1);
        if (e.key === "ArrowLeft") go(slide - 1);
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > SWIPE_PX) go(slide + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {/* CLAUDE.md §7 ratios expressed as a *minimum* height rather than a hard
          aspect box: 177.78vw is 9/16, 50vw is 2/1, each clamped to the stated
          min/max. Same geometry whenever the content fits, but the panel grows
          instead of clipping the card on small phones. */}
      <GradientPanel className="min-h-[clamp(640px,177.78vw,900px)] md:min-h-0 lg:min-h-[clamp(560px,50vw,800px)]">
        {/* slide 2 ground — the photo already fades into brand teal on its left,
            so the overlay only has to finish the job behind the copy */}
        <div
          aria-hidden
          className={cx(
            "absolute inset-0 transition-opacity duration-700 ease-hover",
            slide === 0 ? "opacity-100" : "opacity-0",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero.png"
            alt=""
            className={cx(
              "size-full object-cover object-[73%_center] lg:object-center",
              /* slow push-in while the slide is on screen */
              "scale-105 transition-transform duration-[8000ms] ease-out motion-reduce:transition-none",
              slide === 0 && "scale-100",
            )}
          />
          <div className="absolute inset-0 bg-linear-to-b from-secondary-700/70 via-secondary-700/10 to-secondary-700/80 lg:bg-linear-to-r lg:from-secondary-700/90 lg:via-secondary-700/25 lg:to-transparent" />
        </div>

        <div className="relative z-1 flex grow flex-col justify-start lg:justify-end">
          {/* ---- slide 1 — stays in flow so it sets the panel's height ---- */}
          <div
            role="group"
            aria-roledescription="slide"
            aria-label="2 of 2 — Quality care seven days a week"
            inert={slide !== 1}
            className={cx(
              "container-x flex grow flex-col justify-between gap-10 pt-28 pb-22 transition-all duration-700 ease-entrance lg:grid lg:grow-0 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:gap-10 lg:pt-21 lg:pb-28",
              slide === 1
                ? "opacity-100"
                : "-translate-x-6 opacity-0 motion-reduce:translate-x-0",
            )}
          >
            {/* copy */}
            <div className="hero-stagger text-center lg:mb-4 lg:text-left">
              <h1 className="mb-5 text-[clamp(2.3rem,4.3vw,3.6rem)] text-white">
                Book an appointment,{" "}
                <em className="bg-linear-to-r from-glow-sky to-glow-ice bg-clip-text not-italic text-transparent">
                  seven days a week
                </em>
                .
              </h1>
              <p className="mx-auto mb-8 max-w-[430px] text-[1.08rem] leading-[1.7] text-white/80 lg:mx-0">
                Bulk billed GP and allied health care in {practice.suburb} — book
                online in about a minute, or call reception. Walk-ins welcome.
              </p>

              <div className="mb-7 flex items-center justify-center gap-3 sm:gap-3.5 lg:mb-9 lg:justify-start">
                <Link
                  href={routes.book}
                  className="btn btn-primary flex-1 px-4 text-[0.88rem] sm:flex-none sm:px-7 sm:text-[0.95rem]"
                >
                  Book an appointment
                </Link>
                <a
                  href={telHref(practice.phone)}
                  className="btn btn-glass flex-1 px-4 text-[0.88rem] sm:flex-none sm:px-7 sm:text-[0.95rem]"
                >
                  <Phone className="size-4.5 shrink-0" />
                  <span className="sm:hidden">Call us</span>
                  <span className="hidden sm:inline">Call {practice.phone}</span>
                </a>
              </div>

              <ul className="flex flex-wrap justify-center gap-2 sm:gap-2.5 lg:justify-start">
                {chips.map((c, i) => (
                  <li
                    key={c.label}
                    className={cx("glass-chip", i === 3 && "hidden sm:inline-flex")}
                  >
                    <c.icon className="size-3.5 text-glow-sky" />
                    {c.label}
                  </li>
                ))}
              </ul>
            </div>

            {/* signature floating card */}
            <div className="flex justify-center lg:justify-end">
              <BookingPreview />
            </div>
          </div>

          {/* ---- slide 2 — overlays the same box; no chips, no booking card ---- */}
          <div
            role="group"
            aria-roledescription="slide"
            aria-label="1 of 2 — Care for every generation"
            inert={slide !== 0}
            className={cx(
              "absolute inset-x-0 top-0 flex h-[clamp(640px,177.78vw,900px)] items-end transition-all duration-700 ease-entrance lg:inset-0 lg:h-auto lg:items-center",
              slide === 0
                ? "opacity-100"
                : "translate-x-6 opacity-0 motion-reduce:translate-x-0",
            )}
          >
            <div className="container-x pt-10 pb-[calc(4rem+env(safe-area-inset-bottom))] text-center lg:pt-21 lg:pb-14 lg:text-left">
              <h2 className="mx-auto mb-5 max-w-[620px] text-[clamp(2.3rem,4.3vw,3.6rem)] leading-[1.12] font-bold tracking-[-0.02em] text-white lg:mx-0">
                Care for{" "}
                <em className="bg-linear-to-r from-glow-sky to-glow-ice bg-clip-text not-italic text-transparent">
                  every generation
                </em>{" "}
                of your family.
              </h2>
              <p className="mx-auto mb-8 max-w-[420px] text-[1.02rem] leading-[1.7] text-white/85 lg:mx-0">
                Childhood immunisations, women&rsquo;s and men&rsquo;s health,
                antenatal care and chronic disease management — one practice
                that knows all of you.
              </p>

              <div className="flex items-center justify-center gap-3 sm:gap-3.5 lg:justify-start">
                <Link
                  href={routes.book}
                  className="btn btn-primary flex-1 px-4 text-[0.88rem] sm:flex-none sm:px-7 sm:text-[0.95rem]"
                >
                  Book an appointment
                </Link>
                <a
                  href={telHref(practice.phone)}
                  className="btn btn-glass flex-1 px-4 text-[0.88rem] sm:flex-none sm:px-7 sm:text-[0.95rem]"
                >
                  <Phone className="size-4.5 shrink-0" />
                  <span className="sm:hidden">Call us</span>
                  <span className="hidden sm:inline">Call {practice.phone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* ---- indicators ---- */}
          <div className="pointer-events-none absolute inset-x-0 bottom-7 z-2 lg:bottom-10">
            <div className="container-x flex justify-center gap-2.5 lg:justify-start">
              {Array.from({ length: SLIDES }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === slide}
                  className="pointer-events-auto group flex h-11 items-center"
                >
                  <span
                    className={cx(
                      "h-1.5 overflow-hidden rounded-full transition-all duration-500 ease-entrance",
                      i === slide
                        ? "w-11 bg-white/30"
                        : "w-4 bg-white/35 group-hover:w-6 group-hover:bg-white/60",
                    )}
                  >
                    {i === slide && (
                      <span
                        key={slide}
                        className={cx(
                          "block h-full w-full origin-left animate-fill-hero rounded-full bg-white",
                          paused && "[animation-play-state:paused]",
                        )}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </GradientPanel>
    </section>
  );
}
