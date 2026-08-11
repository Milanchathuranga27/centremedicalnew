import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { practice } from "@/lib/data/practice";
import { routes } from "@/lib/nav";

const points = [
  "Bulk billing for GP visits, open 7 days a week",
  "GPs and allied health professionals working side by side",
  "Onsite Laverty pathology collection, no second trip",
  "15-minute standard appointments, longer on request",
];

export default function AboutBento() {
  return (
    <section id="about" className="section-pad bg-gray-50">
      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* image + floating accreditation card */}
          <Reveal variant="left">
            <div className="relative pb-14 sm:pb-0">
              <div className="relative overflow-hidden rounded-lg border border-gray-200 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  data-parallax="0.06"
                  src="/images/about.png"
                  alt="A doctor talking with a patient in a consulting room at Centre Medical & Allied Health"
                  loading="lazy"
                  className="aspect-4/5 w-full scale-110 object-cover sm:aspect-square lg:aspect-4/5"
                />
              </div>

              <div className="absolute right-0 bottom-0 left-6 rounded-md border border-gray-200 bg-white p-4 shadow-md sm:right-5 sm:bottom-5 sm:left-auto sm:max-w-[19rem] sm:p-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/award.png"
                  alt="Proudly AGPAL accredited — our commitment to your safety and care"
                  width={600}
                  height={167}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </Reveal>

          {/* copy */}
          <Reveal
            variant="right"
            delay={70}
            className="text-center lg:text-left"
          >
            <p className="eyebrow mb-4">About our centre</p>
            <h2 className="mb-5 text-[clamp(1.9rem,3vw,2.6rem)]">
              Everything your family needs, under one roof.
            </h2>
            <p className="mx-auto max-w-[62ch] text-[1.05rem] leading-[1.75] text-ink-2 lg:mx-0">
              The doctors and allied health professionals at {practice.name}{" "}
              share one passion: excellence. We provide personalised,
              professional care across a wide range of medical and support
              services, in a modern facility built around the Kings Langley
              community.
            </p>

            <ul className="mt-8 space-y-4">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex items-start justify-center gap-3.5 text-left lg:justify-start"
                >
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span className="max-w-[46ch] text-[0.98rem] leading-[1.6] text-ink-2">
                    {p}
                  </span>
                </li>
              ))}
            </ul>

            <Link href={routes.about} className="btn btn-outline btn-sm mt-9">
              More about us
              <ArrowRight className="btn-arrow size-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
