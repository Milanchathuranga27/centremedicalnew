import Link from "next/link";
import { Phone } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { practice } from "@/lib/data/practice";
import { routes } from "@/lib/nav";
import { telHref } from "@/lib/utils";

export default function CtaGradient() {
  return (
    <section id="book" className="pt-5 pb-14 lg:pb-24">
      <div className="container-x">
        <Reveal variant="scale">
          <div className="relative isolate overflow-hidden rounded-lg bg-linear-120 from-primary-700 via-primary to-secondary px-6 py-14 text-center lg:px-10 lg:py-20">
            <span
              aria-hidden
              data-parallax="0.1"
              className="pointer-events-none absolute -top-40 -left-20 size-90 rounded-full bg-white opacity-35 blur-[60px]"
            />
            <span
              aria-hidden
              data-parallax="0.15"
              className="pointer-events-none absolute -right-16 -bottom-36 size-75 rounded-full bg-secondary-700 opacity-55 blur-[60px]"
            />
            <div className="relative">
              <h2 className="mx-auto mb-4 max-w-[640px] text-[clamp(1.9rem,3.5vw,2.9rem)] text-white">
                Ready to see a doctor who really listens?
              </h2>
              <p className="mx-auto mb-8 max-w-[520px] text-[1.05rem] leading-[1.65] text-white/85">
                Book online in about two minutes, or call our reception team —
                we’re here seven days a week.
              </p>
              <div className="flex flex-wrap justify-center gap-3.5">
                <Link href={routes.book} className="btn btn-white">
                  Book appointment online
                </Link>
                <a href={telHref(practice.phone)} className="btn btn-glass">
                  <Phone className="size-4.5" />
                  Call {practice.phone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
