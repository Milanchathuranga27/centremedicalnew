import { ShieldCheck } from "lucide-react";
import CountUp from "@/components/motion/CountUp";
import Reveal from "@/components/motion/Reveal";
import { practice } from "@/lib/data/practice";

const stats = [
  { to: 6, suffix: "", label: "Independent GPs" },
  { to: 8, suffix: "", label: "Services under one roof" },
  { to: 7, suffix: "", label: "Days a week open" },
  { to: 5, suffix: "", label: "Allied health professionals" },
];

export default function TrustStrip() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="container-x">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              variant="fade"
              delay={i * 70}
              className={[
                "px-3 py-8 text-center lg:px-5 lg:py-11",
                i % 2 !== 0 ? "border-l border-gray-200" : "",
                i < 2 ? "border-b border-gray-200 lg:border-b-0" : "",
                i === 2 ? "lg:border-l lg:border-gray-200" : "",
              ].join(" ")}
            >
              <p className="text-[clamp(2rem,3.4vw,2.7rem)] font-extrabold tracking-[-0.02em] text-secondary-700">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-1.5 text-[0.86rem] font-medium text-ink-2">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal variant="fade" className="flex justify-center pb-8 lg:pb-10">
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {practice.accreditation.map((a) => (
              <li
                key={a}
                className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-[0.8rem] font-semibold text-ink-2"
              >
                <ShieldCheck className="size-4 text-primary" />
                {a}
              </li>
            ))}
            <li className="flex items-center gap-2 rounded-full border border-green-100 bg-green-100 px-4 py-2 text-[0.8rem] font-semibold text-green">
              Bulk billing available
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
