"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { services, serviceGroups, type ServiceGroup } from "@/lib/data/services";
import { serviceHref } from "@/lib/nav";
import { cx } from "@/lib/utils";

type Filter = "All" | ServiceGroup;

const filters: Filter[] = ["All", ...serviceGroups];

const countFor = (f: Filter) =>
  f === "All" ? services.length : services.filter((s) => s.group === f).length;

export default function ServiceFilterGrid() {
  const [active, setActive] = useState<Filter>("All");

  const shown =
    active === "All" ? services : services.filter((s) => s.group === active);

  return (
    <>
      {/* filter chips */}
      <Reveal variant="fade" className="mb-9 lg:mb-11">
        <ul className="flex flex-wrap justify-center gap-2.5">
          {filters.map((f) => {
            const isActive = f === active;
            return (
              <li key={f}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(f)}
                  className={cx(
                    "flex min-h-11 items-center gap-2 rounded-full border px-5 text-[0.88rem] font-semibold transition-all duration-300 ease-hover",
                    isActive
                      ? "border-primary bg-primary text-white shadow-[0_10px_24px_-10px_rgba(2,179,255,0.7)]"
                      : "border-gray-200 bg-white text-ink-2 hover:-translate-y-0.5 hover:border-primary hover:text-primary-700",
                  )}
                >
                  {f}
                  <span
                    className={cx(
                      "text-[0.72rem] font-bold tabular-nums",
                      isActive ? "text-white/70" : "text-ink-3",
                    )}
                  >
                    {countFor(f)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </Reveal>

      {/* remounting on filter change re-runs the staggered reveal */}
      <ul key={active} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((s, i) => (
          <li key={s.slug}>
            <Reveal variant="scale" delay={(i % 3) * 70} className="h-full">
              <Link
                href={serviceHref(s.slug)}
                className="card card-hover group flex h-full flex-col items-center p-6 text-center lg:items-start lg:p-7 lg:text-left"
              >
                <div className="mb-5 flex w-full items-center justify-center gap-3 lg:justify-between">
                  <span
                    className={cx(
                      "flex size-13 items-center justify-center rounded-[15px] transition-transform duration-400 ease-entrance group-hover:scale-108 group-hover:-rotate-4",
                      s.iconClass,
                    )}
                  >
                    <s.icon className="size-6" />
                  </span>
                  <span className="rounded-full bg-gray-100 px-3 py-1.5 text-[0.7rem] font-bold tracking-[0.06em] text-ink-3 uppercase">
                    {s.group}
                  </span>
                </div>

                <h3 className="mb-2 text-[1.12rem] text-ink">{s.name}</h3>
                <p className="mb-5 text-[0.92rem] leading-[1.65] text-ink-2">
                  {s.blurb}
                </p>

                <ul className="mb-6 flex flex-1 flex-wrap content-start justify-center gap-1.5 lg:justify-start">
                  {s.treats.items.slice(0, 3).map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-gray-200 px-2.5 py-1 text-[0.72rem] font-medium text-ink-2"
                    >
                      {t}
                    </li>
                  ))}
                  <li className="px-1 py-1 text-[0.72rem] font-bold text-ink-3">
                    +{s.treats.items.length - 3} more
                  </li>
                </ul>

                <span className="inline-flex items-center gap-1.5 text-[0.84rem] font-bold text-ink opacity-55 transition-all duration-300 group-hover:gap-2.5 group-hover:text-primary-700 group-hover:opacity-100">
                  View service
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}
