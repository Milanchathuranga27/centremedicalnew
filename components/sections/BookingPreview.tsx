"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { doctors } from "@/lib/data/doctors";
import { cx } from "@/lib/utils";

const STEP_MS = 3000;

const serviceChips = [
  "General consultation",
  "Physiotherapy",
  "Immunisation",
  "Dietitian",
  "Podiatry",
  "Health check",
];
const times = ["9:30", "10:15", "11:00", "1:30", "2:15", "3:45"];
const stepLabels = [
  "Step 1 — Choose a service",
  "Step 2 — Choose a doctor",
  "Step 3 — Pick a time",
];

/**
 * Signature hero element (CLAUDE.md §4 motion #6): a floating white card
 * running a 3-step booking preview on a loop. Decorative — the real path is
 * the Book button and the phone number, so it's hidden from assistive tech.
 */
export default function BookingPreview() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    timer.current = setInterval(
      () => setStep((s) => (s + 1) % stepLabels.length),
      STEP_MS,
    );
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused]);

  return (
    <div
      className="relative w-full max-w-[380px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-hidden
    >
      <div className="animate-floaty rounded-lg border border-white/50 bg-white p-6 shadow-lg">
        {/* head */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-base font-bold text-ink">Book your visit</p>
          <span className="flex items-center gap-1.5 rounded-full bg-green-100 px-2.5 py-1.5 text-[0.72rem] font-bold text-green">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping-ring rounded-full bg-green" />
              <span className="relative inline-flex size-1.5 rounded-full bg-green" />
            </span>
            Available today
          </span>
        </div>

        {/* progress rail — the active bar fills over one step interval */}
        <div className="mb-5 flex gap-1.5">
          {stepLabels.map((label, i) => (
            <span
              key={label}
              className="h-1 flex-1 overflow-hidden rounded-full bg-gray-200"
            >
              {i < step && (
                <span className="block h-full w-full rounded-full bg-primary" />
              )}
              {i === step && (
                <span
                  key={step}
                  className={cx(
                    "block h-full w-full origin-left animate-fill-x rounded-full bg-primary",
                    paused && "[animation-play-state:paused]",
                  )}
                />
              )}
            </span>
          ))}
        </div>

        {/* step track */}
        <div className="relative min-h-[212px]">
          {/* 1 — service */}
          <Step active={step === 0} label={stepLabels[0]}>
            <div className="flex flex-wrap gap-2">
              {serviceChips.map((c, i) => (
                <span
                  key={c}
                  className={cx(
                    "rounded-full border-[1.5px] px-3.5 py-2 text-[0.8rem] font-semibold transition-colors",
                    i === 0
                      ? "border-primary bg-primary-100 text-primary-700"
                      : "border-gray-200 text-ink-2",
                  )}
                >
                  {c}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[0.76rem] text-ink-3">
              Bulk billed for eligible Medicare and DVA card holders.
            </p>
          </Step>

          {/* 2 — doctor */}
          <Step active={step === 1} label={stepLabels[1]}>
            <div className="flex flex-col gap-2.5">
              {doctors.slice(0, 3).map((d, i) => (
                <div
                  key={d.slug}
                  className={cx(
                    "flex items-center gap-3 rounded-[14px] border-[1.5px] p-2.5 transition-colors",
                    i === 0
                      ? "border-primary bg-primary-50"
                      : "border-gray-200",
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={d.photo}
                    alt=""
                    loading="lazy"
                    className="size-9.5 shrink-0 rounded-full bg-gray-200 object-cover"
                  />
                  <span>
                    <span className="block text-[0.86rem] font-bold text-ink">
                      {d.short}
                    </span>
                    <span className="block text-[0.74rem] text-ink-3">
                      {d.quals}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </Step>

          {/* 3 — time */}
          <Step active={step === 2} label={stepLabels[2]}>
            <div className="mb-3.5 grid grid-cols-3 gap-2">
              {times.map((t, i) => (
                <span
                  key={t}
                  className={cx(
                    "rounded-[10px] border-[1.5px] py-2.5 text-center text-[0.78rem] font-semibold transition-colors",
                    i === 1
                      ? "border-primary bg-primary text-white"
                      : "border-gray-200 text-ink-2",
                  )}
                >
                  {t}
                </span>
              ))}
            </div>
            <span className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-[0.86rem] font-bold text-white">
              Confirm booking
              <ArrowRight className="size-4" />
            </span>
          </Step>
        </div>

        {/* dots */}
        <div className="mt-4 flex justify-center gap-1.5">
          {stepLabels.map((label, i) => (
            <span
              key={label}
              className={cx(
                "h-1.5 rounded-full transition-all duration-350",
                i === step ? "w-5 bg-primary" : "w-1.5 bg-gray-300",
              )}
            />
          ))}
        </div>
      </div>

      {/* floating badges — desktop only, they'd crowd the card once it goes
          full-width and would push past the viewport edge */}
      <div className="absolute -bottom-5 -left-6 hidden animate-floaty items-center gap-2.5 rounded-2xl bg-white p-3 pr-4 shadow-md [animation-delay:.4s] lg:flex">
        <span className="flex size-8.5 items-center justify-center rounded-[10px] bg-green-100 text-green">
          <CheckCircle2 className="size-4.5" />
        </span>
        <span>
          <span className="block text-[0.85rem] font-bold text-ink">
            Bulk billed
          </span>
          <span className="block text-[0.7rem] text-ink-3">
            Eligible Medicare card
          </span>
        </span>
      </div>

      <div className="absolute -top-6 -left-12 hidden animate-floaty items-center gap-2 rounded-2xl bg-white p-2.5 pr-3.5 shadow-md [animation-delay:1.2s] lg:flex">
        <span className="flex size-8 items-center justify-center rounded-[10px] bg-primary-100 text-primary-700">
          <ShieldCheck className="size-4" />
        </span>
        <span className="text-[0.78rem] font-bold text-ink">
          AGPAL accredited
        </span>
      </div>
    </div>
  );
}

function Step({
  active,
  label,
  children,
}: {
  active: boolean;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      /* the outgoing step clears faster than the incoming one arrives, so the
         two never sit on top of each other at full opacity */
      className={cx(
        "absolute inset-0 transition-all ease-entrance",
        active
          ? "translate-x-0 opacity-100 delay-150 duration-500"
          : "pointer-events-none translate-x-4 opacity-0 duration-200",
      )}
    >
      <p className="mb-3 text-[0.72rem] font-bold tracking-[0.08em] text-ink-3 uppercase">
        {label}
      </p>
      {children}
    </div>
  );
}
