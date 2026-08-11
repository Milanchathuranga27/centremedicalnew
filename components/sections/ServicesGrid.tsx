import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { services } from "@/lib/data/services";
import { routes, serviceHref } from "@/lib/nav";
import { cx } from "@/lib/utils";

export default function ServicesGrid() {
  return (
    <section id="services" className="section-pad">
      <div className="container-x">
        <SectionHead
          align="center"
          eyebrow="Our Services"
          title="Comprehensive care, all in one centre"
          body="From everyday GP visits to specialist allied health support — our independent practitioners work alongside each other, so you don’t have to run between clinics."
          className="mb-12 lg:mb-14"
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Reveal variant="scale" delay={(i % 4) * 70} className="h-full">
                <Link
                  href={serviceHref(s.slug)}
                  className="card card-hover group flex h-full flex-col items-center p-6 text-center lg:items-start lg:p-7 lg:text-left"
                >
                  <span
                    className={cx(
                      "mb-5 flex size-13 items-center justify-center rounded-[15px] transition-transform duration-400 ease-entrance group-hover:scale-108 group-hover:-rotate-4",
                      s.iconClass,
                    )}
                  >
                    <s.icon className="size-6" />
                  </span>
                  <h3 className="mb-2 text-[1.08rem] text-ink">{s.name}</h3>
                  <p className="mb-5 flex-1 text-[0.9rem] leading-[1.6] text-ink-2">
                    {s.blurb}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[0.84rem] font-bold text-ink opacity-55 transition-all duration-300 group-hover:gap-2.5 group-hover:text-primary-700 group-hover:opacity-100">
                    Learn more
                    <ArrowRight className="size-4" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal variant="fade" delay={80} className="mt-11 text-center">
          <Link href={routes.services} className="btn btn-outline">
            View all services
            <ArrowRight className="btn-arrow size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
