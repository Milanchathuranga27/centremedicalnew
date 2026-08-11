"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { doctors } from "@/lib/data/doctors";
import { routes } from "@/lib/nav";
import { cx } from "@/lib/utils";

export default function DoctorsRail() {
  const railRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const scrollBy = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : 300;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="doctors" className="section-pad bg-gray-50">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <Reveal
            variant="fade"
            className="mx-auto max-w-[640px] text-center lg:mx-0 lg:text-left"
          >
            <p className="eyebrow mb-4">Meet the team</p>
            <h2 className="mb-4 text-[clamp(1.9rem,3vw,2.6rem)]">
              Doctors who listen first
            </h2>
            <p className="text-[1.05rem] leading-[1.7] text-ink-2">
              Six independent GPs, supported by our nurses Michelle, Gabby and
              Astha, and reception team Robyn, Leshini and Donna.
            </p>
          </Reveal>

          <Reveal variant="fade" delay={70}>
            <div className="flex items-center justify-center gap-3 lg:justify-start">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                disabled={atStart}
                aria-label="Previous doctors"
                className={cx(
                  "flex size-11 items-center justify-center rounded-full border-[1.5px] border-gray-300 bg-white transition-all duration-300",
                  atStart
                    ? "cursor-not-allowed opacity-40"
                    : "hover:border-primary hover:bg-primary hover:text-white",
                )}
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                disabled={atEnd}
                aria-label="Next doctors"
                className={cx(
                  "flex size-11 items-center justify-center rounded-full border-[1.5px] border-gray-300 bg-white transition-all duration-300",
                  atEnd
                    ? "cursor-not-allowed opacity-40"
                    : "hover:border-primary hover:bg-primary hover:text-white",
                )}
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </Reveal>
        </div>

        <ul
          ref={railRef}
          onScroll={sync}
          className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 [&::-webkit-scrollbar]:hidden"
        >
          {doctors.map((d, i) => (
            <li
              key={d.slug}
              className="w-[74%] shrink-0 snap-start sm:w-[46%] md:w-[calc((100%-40px)/3)] lg:w-[calc((100%-60px)/4)]"
            >
              <Reveal variant="scale" delay={(i % 4) * 70} className="h-full">
                <Link
                  href={routes.doctors}
                  className="card card-hover group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[3/3.2] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={d.photo}
                      alt={d.name}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-600 ease-entrance group-hover:scale-104"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-white/92 px-3 py-1.5 text-[0.7rem] font-bold text-secondary-700 backdrop-blur-sm">
                      General Practice
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col items-center p-5 text-center lg:items-start lg:text-left">
                    <h3 className="mb-1 text-[1.02rem]">{d.name}</h3>
                    <p className="mb-2 text-[0.8rem] text-ink-3">{d.quals}</p>
                    <p className="mb-5 text-[0.84rem] font-semibold text-primary-700">
                      {d.focus}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 text-[0.84rem] font-bold text-ink opacity-55 transition-all duration-300 group-hover:gap-2.5 group-hover:text-primary-700 group-hover:opacity-100">
                      Read more
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal variant="fade" className="mt-10 text-center">
          <Link
            href={routes.alliedHealth}
            className="group inline-flex items-center gap-2 text-[0.98rem] font-bold text-secondary-700"
          >
            View all doctors &amp; allied health professionals
            <ArrowRight className="size-4.5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
