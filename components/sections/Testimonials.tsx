"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { testimonials } from "@/lib/data/testimonials";
import { cx } from "@/lib/utils";

const ROTATE_MS = 6000;

export default function Testimonials() {
  const [perView, setPerView] = useState(1);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const measure = () => {
      const w = window.innerWidth;
      setPerView(w >= 960 ? 3 : w >= 620 ? 2 : 1);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - perView);
  /* clamp during render — a resize can shrink maxIndex below the stored index */
  const active = Math.min(index, maxIndex);

  const next = useCallback(
    () => setIndex((i) => (Math.min(i, maxIndex) >= maxIndex ? 0 : i + 1)),
    [maxIndex],
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(next, ROTATE_MS);
    return () => clearInterval(id);
  }, [next]);

  return (
    <section className="section-pad">
      <div className="container-x">
        <Reveal variant="fade" className="mx-auto mb-12 max-w-[640px] text-center">
          <p className="eyebrow mb-4 justify-center">Patient stories</p>
          <h2 className="mb-4 text-[clamp(1.9rem,3vw,2.6rem)]">
            Trusted by the Kings Langley community
          </h2>
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-100 bg-amber-100 px-4 py-2 text-[0.78rem] font-semibold text-amber">
            Sample content — placeholder reviews pending real patient feedback
          </p>
        </Reveal>

        <div className="overflow-hidden">
          <ul
            className="flex gap-5 transition-transform duration-600 ease-entrance"
            style={{
              transform: `translateX(calc(-${active} * (100% + 20px) / ${perView}))`,
            }}
          >
            {testimonials.map((t) => (
              <li
                key={t.name}
                className="shrink-0"
                style={{ width: `calc((100% - ${(perView - 1) * 20}px) / ${perView})` }}
              >
                <figure className="card h-full p-7">
                  <div className="mb-4 flex gap-0.5" aria-label="5 out of 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="size-4 fill-[#F5A623] text-[#F5A623]"
                      />
                    ))}
                  </div>
                  <blockquote className="mb-6 text-[0.96rem] leading-[1.7] text-ink-2">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={t.avatar}
                      alt=""
                      loading="lazy"
                      className="size-10.5 shrink-0 rounded-full bg-gray-200 object-cover"
                    />
                    <span>
                      <span className="block text-[0.9rem] font-bold text-ink">
                        {t.name}
                      </span>
                      <span className="block text-[0.78rem] text-ink-3">
                        {t.suburb}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setIndex(Math.max(0, active - 1))}
            aria-label="Previous testimonial"
            className="flex size-11 items-center justify-center rounded-full border-[1.5px] border-gray-300 transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex gap-1.5">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial group ${i + 1}`}
                aria-current={i === active}
                className="flex h-11 items-center px-1"
              >
                <span
                  className={cx(
                    "block h-1.5 rounded-full transition-all duration-350",
                    i === active ? "w-6 bg-primary" : "w-1.5 bg-gray-300",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIndex(Math.min(maxIndex, active + 1))}
            aria-label="Next testimonial"
            className="flex size-11 items-center justify-center rounded-full border-[1.5px] border-gray-300 transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
