import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck, Users } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/motion/Reveal";
import { doctors, nurses, adminTeam } from "@/lib/data/doctors";
import { practice } from "@/lib/data/practice";
import { routes } from "@/lib/nav";
import { telHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet the six independent GPs, nurses and administration team at Centre Medical & Allied Health in Kings Langley — bulk billing, open seven days.",
};

const staffGroups = [
  { title: "Nursing team", role: "Nurse", people: nurses, tint: "primary" },
  {
    title: "Administration team",
    role: "Administration",
    people: adminTeam,
    tint: "secondary",
  },
] as const;

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        title="Independent Doctors & Our Team"
        body="Six independent GPs, supported by our nursing and administration teams — bulk billing, open seven days, right here in Kings Langley."
        image="/images/doctors/banner.png"
        mobileImage="/images/doctors/bannerm.png"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Doctors" }]}
      />

      {/* ---------- independent doctors ---------- */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHead
            align="center"
            eyebrow="Independent doctors"
            title="Six GPs, one shared standard of care"
            body="Every doctor runs their own independent practice, but all share the same commitment to bulk billed, unhurried patient care."
            className="mb-12 lg:mb-14"
          />

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((d, i) => (
              <li key={d.slug}>
                <Reveal variant="scale" delay={(i % 3) * 70} className="h-full">
                  <div className="card card-hover group flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-4/5 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={d.photo}
                        alt={d.name}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-600 ease-entrance group-hover:scale-104"
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-white/92 px-3 py-1.5 text-[0.72rem] font-bold text-secondary-700 backdrop-blur-sm">
                        {d.focus}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="mb-1 text-[1.08rem] text-ink">{d.name}</h3>
                      <p className="mb-4 text-[0.84rem] font-semibold text-ink-3">
                        {d.quals}
                      </p>
                      <ul className="mb-6 flex flex-wrap gap-2">
                        {d.tags.map((t) => (
                          <li
                            key={t}
                            className="rounded-full bg-primary-100 px-3 py-1 text-[0.72rem] font-semibold text-primary-700"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto flex gap-2.5">
                        <Link
                          href={routes.book}
                          className="btn btn-primary btn-sm flex-1 justify-center"
                        >
                          Book
                          <ArrowRight className="btn-arrow size-4" />
                        </Link>
                        <a
                          href={telHref(practice.phone)}
                          aria-label={`Call about an appointment with ${d.name}`}
                          className="btn btn-outline btn-sm px-3.5!"
                        >
                          <Phone className="size-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- nursing + administration ---------- */}
      <section className="section-pad bg-gray-50">
        <div className="container-x">
          <SectionHead
            align="center"
            eyebrow="Supporting our GPs"
            title="Nursing & administration"
            body="The team behind reception and the treatment room, keeping every visit running smoothly."
            className="mb-12 lg:mb-14"
          />

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            {staffGroups.map((group, gi) => (
              <div key={group.title}>
                <h3 className="mb-5 text-[0.98rem] font-bold text-ink">
                  {group.title}
                </h3>
                <ul className="grid gap-4 sm:grid-cols-3">
                  {group.people.map((name, i) => (
                    <li key={name}>
                      <Reveal
                        variant="up"
                        delay={gi * 40 + i * 70}
                        className="h-full"
                      >
                        <div className="card flex h-full flex-col items-center gap-3 p-5 text-center">
                          <span
                            className={
                              group.tint === "primary"
                                ? "flex size-14 items-center justify-center rounded-full bg-primary-100 text-[1.05rem] font-bold text-primary-700"
                                : "flex size-14 items-center justify-center rounded-full bg-secondary-100 text-[1.05rem] font-bold text-secondary-700"
                            }
                          >
                            {name[0]}
                          </span>
                          <div>
                            <p className="text-[0.94rem] font-bold text-ink">
                              {name}
                            </p>
                            <p className="text-[0.78rem] text-ink-3">
                              {group.role}
                            </p>
                          </div>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- independent practitioners explainer ---------- */}
      <section className="pt-14 pb-4 lg:pt-18 lg:pb-6">
        <div className="container-x">
          <Reveal variant="fade">
            <div className="mx-auto flex max-w-[760px] flex-col items-center gap-4 rounded-lg border border-gray-200 bg-white px-6 py-8 text-center sm:flex-row sm:text-left">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-primary-100 text-primary-700">
                <ShieldCheck className="size-5.5" />
              </span>
              <p className="text-[0.94rem] leading-[1.7] text-ink-2">
                All GPs and allied health professionals at {practice.name} are{" "}
                <strong className="text-ink">independent practitioners</strong>,
                each running their own practice under one roof — united by the
                same standard of patient care.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- want to join us ---------- */}
      <section className="section-pad">
        <div className="container-x">
          <Reveal variant="scale">
            <div className="relative isolate overflow-hidden rounded-lg bg-linear-160 from-secondary-700 via-secondary-600 to-primary-700 px-6 py-14 text-center lg:px-14 lg:py-18">
              <span
                aria-hidden
                data-parallax="0.1"
                className="pointer-events-none absolute -top-32 -left-16 size-80 rounded-full bg-primary opacity-35 blur-[70px]"
              />
              <span
                aria-hidden
                data-parallax="0.16"
                className="pointer-events-none absolute -right-16 -bottom-32 size-72 rounded-full bg-glow-mint opacity-20 blur-[70px]"
              />
              <div aria-hidden className="dot-grid absolute inset-0 opacity-30" />

              <div className="relative mx-auto max-w-[620px]">
                <span className="mb-6 inline-flex size-13 items-center justify-center rounded-[15px] bg-white/12 text-white ring-1 ring-white/20">
                  <Users className="size-6" />
                </span>
                <h2 className="mb-4 text-[clamp(1.7rem,2.6vw,2.3rem)] text-white">
                  Want to join our team?
                </h2>
                <p className="mb-8 text-[1rem] leading-[1.7] text-white/80">
                  We&rsquo;re always glad to hear from independent GPs and
                  allied health professionals interested in practising from
                  Kings Langley. Get in touch and we&rsquo;ll take it from
                  there.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link href={routes.contact} className="btn btn-white">
                    Get in touch
                    <ArrowRight className="btn-arrow size-4" />
                  </Link>
                  <a href={telHref(practice.phone)} className="btn btn-glass">
                    <Phone className="size-4.5" />
                    {practice.phone}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
