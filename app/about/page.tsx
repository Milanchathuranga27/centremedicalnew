import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Phone, ShieldCheck } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/motion/Reveal";
import CountUp from "@/components/motion/CountUp";
import WhyUs from "@/components/sections/WhyUs";
import CtaGradient from "@/components/sections/CtaGradient";
import { doctors, nurses, adminTeam, alliedHealth } from "@/lib/data/doctors";
import { services } from "@/lib/data/services";
import { practice } from "@/lib/data/practice";
import { routes } from "@/lib/nav";
import { telHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Independent GPs and allied health professionals sharing one passion — excellence in patient care. AGPAL accredited, JAS-ANZ registered, open seven days in Kings Langley.",
};

const stats = [
  { to: doctors.length, label: "Independent GPs" },
  { to: alliedHealth.length, label: "Allied health professionals" },
  { to: services.length, label: "Services under one roof" },
  { to: 7, label: "Days open every week" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Passion for excellence"
        body="Centre Medical & Allied Health brings independent GPs and allied health professionals together under one roof in Kings Langley — united by one standard of care."
        image="/images/about/banner.png"
        mobileImage="/images/about/bannerm.png"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* ---------- our story ---------- */}
      <section className="section-pad">
        <div className="container-x">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal variant="left" delay={70} className="lg:order-2">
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

            <Reveal variant="right" className="lg:order-1">
              <p className="eyebrow mb-4">Our story</p>
              <h2 className="mb-5 text-[clamp(1.9rem,3vw,2.6rem)]">
                Our Centre is You.
              </h2>
              <div className="max-w-[58ch] space-y-4 text-[1.02rem] leading-[1.75] text-ink-2">
                <p>
                  Every doctor and allied health professional at{" "}
                  {practice.name} runs their own independent practice — but we
                  share one passion: excellence in patient care. That shared
                  standard is what turns a shopping-centre suite into a
                  genuine medical home for the Kings Langley community.
                </p>
                <p>
                  We built the centre around a simple idea: your GP,
                  your physiotherapist and your pathology test shouldn&rsquo;t
                  need three different addresses. So we bulk bill, we open
                  seven days, and we keep GPs and allied health under the same
                  roof — with Laverty pathology collecting onsite so results
                  go straight back to the doctor who ordered them.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={routes.services} className="btn btn-primary btn-sm">
                  Explore our services
                  <ArrowRight className="btn-arrow size-4" />
                </Link>
                <a href={telHref(practice.phone)} className="btn btn-outline btn-sm">
                  <Phone className="size-4" />
                  {practice.phone}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- stats ---------- */}
      <section className="border-y border-gray-200 bg-gray-50 py-10 lg:py-12">
        <div className="container-x">
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <li key={s.label}>
                <Reveal variant="up" delay={i * 70} className="text-center">
                  <p className="text-[clamp(2.1rem,3.6vw,2.8rem)] font-bold tracking-[-0.02em] text-primary-700">
                    <CountUp to={s.to} />
                  </p>
                  <p className="mt-1 text-[0.9rem] font-medium text-ink-2">
                    {s.label}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WhyUs />

      {/* ---------- meet the team ---------- */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHead
            align="center"
            eyebrow="Meet the team"
            title="The people behind your care"
            body="Six independent GPs and five allied health professionals, supported by our nursing and administration teams."
            className="mb-12 lg:mb-14"
          />

          {/* doctors */}
          <ul className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((d, i) => (
              <li key={d.slug}>
                <Reveal variant="up" delay={(i % 3) * 70} className="h-full">
                  <div className="card card-hover flex h-full flex-col items-center p-6 text-center">
                    <div className="mb-4 size-20 overflow-hidden rounded-full border-2 border-primary-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={d.photo}
                        alt={d.name}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                    <h3 className="text-[1.02rem] text-ink">{d.name}</h3>
                    <p className="mt-1 text-[0.82rem] font-semibold text-ink-3">
                      {d.quals}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-3 py-1 text-[0.76rem] font-semibold text-primary-700">
                      {d.focus}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          {/* allied health */}
          <ul className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {alliedHealth.map((a, i) => (
              <li key={a.name}>
                <Reveal variant="up" delay={(i % 3) * 70} className="h-full">
                  <div className="card card-hover flex h-full flex-col items-center p-6 text-center">
                    <div className="mb-4 size-20 overflow-hidden rounded-full border-2 border-teal-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={a.photo}
                        alt={a.name}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                    <h3 className="text-[1.02rem] text-ink">{a.name}</h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-[0.76rem] font-semibold text-teal">
                      {a.role}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          {/* nurses + admin */}
          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal variant="up">
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
                <h3 className="mb-3 text-[0.95rem] font-bold text-ink">
                  Nursing team
                </h3>
                <p className="text-[0.92rem] leading-[1.6] text-ink-2">
                  {nurses.join(", ")}
                </p>
              </div>
            </Reveal>
            <Reveal variant="up" delay={70}>
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
                <h3 className="mb-3 text-[0.95rem] font-bold text-ink">
                  Administration team
                </h3>
                <p className="text-[0.92rem] leading-[1.6] text-ink-2">
                  {adminTeam.join(", ")}
                </p>
              </div>
            </Reveal>
          </div>

          <p className="mt-8 max-w-[68ch] text-[0.85rem] leading-[1.6] text-ink-3">
            All GPs and allied health professionals at {practice.name} are
            independent practitioners.
          </p>
        </div>
      </section>

      {/* ---------- accreditation ---------- */}
      <section className="section-pad bg-secondary-50">
        <div className="container-x">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal variant="left">
              <p className="eyebrow mb-4">Accreditation</p>
              <h2 className="mb-5 text-[clamp(1.9rem,3vw,2.6rem)]">
                Held to a national standard
              </h2>
              <p className="max-w-[52ch] text-[1.02rem] leading-[1.75] text-ink-2">
                {practice.name} is AGPAL accredited and JAS-ANZ registered —
                independent recognition that our facilities, clinical
                governance and patient safety systems meet the national
                standard for general practice in Australia.
              </p>
            </Reveal>

            <Reveal variant="right" delay={70}>
              <ul className="grid gap-5 sm:grid-cols-2">
                {practice.accreditation.map((a, i) => (
                  <li key={a}>
                    <div className="card p-6">
                      <span
                        className={
                          i === 0
                            ? "mb-4 flex size-12 items-center justify-center rounded-[14px] bg-primary-100 text-primary-700"
                            : "mb-4 flex size-12 items-center justify-center rounded-[14px] bg-green-100 text-green"
                        }
                      >
                        {i === 0 ? (
                          <ShieldCheck className="size-5.5" />
                        ) : (
                          <BadgeCheck className="size-5.5" />
                        )}
                      </span>
                      <h3 className="text-[1rem] text-ink">{a}</h3>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaGradient />
    </>
  );
}
