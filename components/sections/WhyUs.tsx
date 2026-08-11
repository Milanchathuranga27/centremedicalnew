import type { CSSProperties } from "react";
import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { features } from "@/lib/data/features";
import { cx } from "@/lib/utils";

/** blurred blob layers — negative drift delays desync the three animations */
const blobs = [
  {
    pos: "-top-44 -right-24 size-[560px]",
    tint: "bg-primary",
    speed: "0.6",
    opacity: 0.45,
    delay: "0s",
  },
  {
    pos: "-bottom-48 left-[6%] size-[460px]",
    tint: "bg-glow-mint",
    speed: "0.95",
    opacity: 0.25,
    delay: "-5s",
  },
  {
    pos: "top-[22%] -left-36 size-[380px]",
    tint: "bg-secondary",
    speed: "0.35",
    opacity: 0.5,
    delay: "-9s",
  },
];

export default function WhyUs() {
  return (
    <section className="section-pad relative isolate overflow-hidden bg-linear-175 from-secondary-700 via-secondary-600 to-primary-700">
      {/* two tinted gradient layers cross-fade on different periods, so the
          ground slowly shifts colour without ever repeating the same blend */}
      <div aria-hidden className="aurora aurora-a -z-10" />
      <div aria-hidden className="aurora aurora-b -z-10" />
      <div aria-hidden className="dot-grid absolute inset-0 -z-10 opacity-30" />

      {/* gaussian-blurred blobs: parallax on the wrapper, slow drift inside */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {blobs.map((b) => (
          <span
            key={b.pos}
            data-parallax={b.speed}
            data-parallax-mode="section"
            className={cx("absolute", b.pos)}
          >
            <span
              style={
                {
                  "--blob-o": String(b.opacity),
                  opacity: b.opacity,
                  animationDelay: b.delay,
                } as CSSProperties
              }
              className={cx(
                "blob-drift absolute inset-0 rounded-full blur-[90px]",
                b.tint,
              )}
            />
          </span>
        ))}
      </div>

      <div className="container-x">
        <SectionHead
          align="center"
          tone="light"
          eyebrow="Why patients choose us"
          title="Care that fits around your life"
          body="Practical things that make a real difference when you actually need a doctor."
          className="mb-12 lg:mb-14"
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <li key={f.title}>
              <Reveal variant="fade" delay={(i % 3) * 70} className="h-full">
                <div className="card card-hover group flex h-full flex-col items-center border-white/20 bg-white/10 p-6 text-center shadow-none backdrop-blur-md hover:bg-white/15 lg:p-7">
                  <span
                    className={cx(
                      "mb-5 flex size-14 items-center justify-center rounded-2xl transition-transform duration-500 ease-entrance group-hover:scale-108 group-hover:rotate-10",
                      f.iconClass,
                    )}
                  >
                    <f.icon className="size-6.5" />
                  </span>
                  <h3 className="mb-2 text-[1.05rem] text-white">{f.title}</h3>
                  <p className="text-[0.92rem] leading-[1.65] text-white/80">
                    {f.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
