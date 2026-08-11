import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Check,
  CreditCard,
  FileText,
  FlaskConical,
  HeartPulse,
  Phone,
  Stethoscope,
  Users,
  Wallet,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/motion/Reveal";
import ServiceFilterGrid from "@/components/sections/ServiceFilterGrid";
import CtaGradient from "@/components/sections/CtaGradient";
import { getService, gpServices } from "@/lib/data/services";
import { hours, hoursCaveat, paymentMethods, practice } from "@/lib/data/practice";
import { routes, serviceHref } from "@/lib/nav";
import { telHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Eight medical and allied health services under one roof in Kings Langley — bulk billing GPs, physiotherapy, podiatry, exercise physiology, dietetics, pharmacy, audiology and onsite Laverty pathology.",
};

const highlights = [
  {
    icon: BadgeCheck,
    label: "Bulk billing",
    body: "Our GPs bulk bill with a valid Medicare card.",
    tint: "bg-green-100 text-green",
  },
  {
    icon: Users,
    label: "One roof",
    body: "GPs and allied health working side by side.",
    tint: "bg-primary-100 text-primary-700",
  },
  {
    icon: CalendarClock,
    label: "Open 7 days",
    body: "Weekends included, with walk-ins welcome.",
    tint: "bg-orange-100 text-orange",
  },
  {
    icon: FlaskConical,
    label: "Onsite pathology",
    body: "Laverty collects inside the practice.",
    tint: "bg-amber-100 text-amber",
  },
];

const billingCards = [
  {
    icon: BadgeCheck,
    title: "Bulk billed GP care",
    body: "Our GPs and most allied health services bulk bill patients with a valid Medicare or DVA card. Without one, the full private fee applies and no rebate can be claimed.",
    tint: "bg-green-100 text-green",
  },
  {
    icon: Wallet,
    title: "Where fees apply",
    body: "Some allied health practitioners charge a fee, certain private medical examinations are $100.00, and some vaccines and services attract a fee. Always check with reception first.",
    tint: "bg-orange-100 text-orange",
  },
  {
    icon: CreditCard,
    title: "Claiming & payment",
    body: "Physiotherapy is claimed on the spot through HICAPS for private health “Extras” cover. Work-related injuries are billed to your employer or insurer.",
    tint: "bg-indigo-100 text-indigo",
  },
];

const policies = [
  {
    icon: CalendarClock,
    title: "15-minute appointments",
    body: "Standard consultations run for 15 minutes. Ask for a longer appointment at booking if you have several concerns or need a procedure.",
  },
  {
    icon: Users,
    title: "Walk-ins welcome",
    body: "You don’t need an appointment, but booking keeps your wait short. Tell reception if more than one family member needs to be seen.",
  },
  {
    icon: FileText,
    title: "Scripts & referrals",
    body: "Prescriptions and referrals require an examination, so they can’t be issued over the phone — you’ll need to book a consultation.",
  },
  {
    icon: HeartPulse,
    title: "Urgent needs come first",
    body: "Urgent medical needs always take priority, which can occasionally delay booked appointments. Thank you for your patience when it happens.",
  },
];

export default function ServicesPage() {
  const pathology = getService("pathology-collection")!;

  return (
    <>
      <PageHero
        title="Our Services"
        body="Eight medical and allied health services, all delivered from one practice in Kings Langley — so your GP, your physio and your pathology test are never more than a few steps apart."
        image="/images/services/banner.png"
        mobileImage="/images/services/bannerm.png"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {/* ---------- highlights strip ---------- */}
      <section className="border-b border-gray-200 bg-white py-10 lg:py-12">
        <div className="container-x">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => (
              <li key={h.label}>
                <Reveal variant="up" delay={i * 60}>
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`flex size-11 shrink-0 items-center justify-center rounded-[13px] ${h.tint}`}
                    >
                      <h.icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-[0.95rem] font-bold text-ink">
                        {h.label}
                      </p>
                      <p className="mt-1 text-[0.86rem] leading-[1.55] text-ink-2">
                        {h.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- the 8 services ---------- */}
      <section id="all-services" className="section-pad">
        <div className="container-x">
          <SectionHead
            align="center"
            eyebrow="What we offer"
            title="Care that covers the whole family"
            body="Filter by the kind of care you’re after, then open a service to see what it treats, how a visit works and what it costs."
            className="mb-11 lg:mb-12"
          />
          <ServiceFilterGrid />
        </div>
      </section>

      {/* ---------- what's included in GP care ---------- */}
      <section className="section-pad bg-gray-50">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal variant="left">
              <p className="eyebrow mb-4">General practice</p>
              <h2 className="mb-5 text-[clamp(1.9rem,3vw,2.6rem)]">
                What’s included in GP care
              </h2>
              <p className="max-w-[52ch] text-[1.02rem] leading-[1.75] text-ink-2">
                The centre is fully computerised and equipped to provide general
                medical care — everything below is available from our six
                independent GPs, and bulk billed with a valid Medicare card.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={serviceHref("general-practice")}
                  className="btn btn-primary btn-sm"
                >
                  About general practice
                  <ArrowRight className="btn-arrow size-4" />
                </Link>
                <a
                  href={telHref(practice.phone)}
                  className="btn btn-outline btn-sm"
                >
                  <Phone className="size-4" />
                  {practice.phone}
                </a>
              </div>
            </Reveal>

            <Reveal variant="right" delay={70}>
              <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
                {gpServices.map((g) => (
                  <li
                    key={g}
                    className="group flex items-start gap-3 border-b border-gray-200 py-3.5"
                  >
                    <span className="mt-0.5 flex size-5.5 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700 transition-transform duration-300 ease-entrance group-hover:scale-110">
                      <Check className="size-3" strokeWidth={3.5} />
                    </span>
                    <span className="text-[0.94rem] leading-[1.5] text-ink-2">
                      {g}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- onsite pathology highlight ---------- */}
      <section className="section-pad">
        <div className="container-x">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal variant="left">
              <div className="relative overflow-hidden rounded-lg border border-gray-200 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/services/onsite-diagnostics.png"
                  alt="Pathology collection room at the centre"
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover transition-transform duration-700 ease-entrance hover:scale-104"
                />
              </div>
            </Reveal>

            <Reveal variant="right" delay={70}>
              <p className="eyebrow mb-4">Onsite diagnostics</p>
              <h2 className="mb-5 text-[clamp(1.9rem,3vw,2.6rem)]">
                Laverty pathology, inside the practice
              </h2>
              <p className="max-w-[58ch] text-[1.02rem] leading-[1.75] text-ink-2">
                When your GP orders tests, you can have them collected here —
                straight after your consultation. No second appointment, no
                second carpark, and results go directly back to the doctor who
                ordered them.
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {pathology.treats.items.slice(0, 6).map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex size-5.5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber">
                      <Check className="size-3" strokeWidth={3.5} />
                    </span>
                    <span className="text-[0.92rem] leading-[1.5] text-ink-2">
                      {t}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={serviceHref("pathology-collection")}
                className="btn btn-outline btn-sm mt-9"
              >
                How collection works
                <ArrowRight className="btn-arrow size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- fees & billing ---------- */}
      <section className="section-pad bg-secondary-50">
        <div className="container-x">
          <SectionHead
            align="center"
            eyebrow="Fees & billing"
            title="What you’ll pay, in plain English"
            body="Most visits cost nothing out of pocket — but a few services do attract a fee, so here’s the honest picture before you book."
            className="mb-11 lg:mb-12"
          />

          <ul className="grid gap-5 lg:grid-cols-3">
            {billingCards.map((c, i) => (
              <li key={c.title}>
                <Reveal variant="up" delay={i * 70} className="h-full">
                  <div className="card card-hover flex h-full flex-col p-6 lg:p-7">
                    <span
                      className={`mb-5 flex size-12 items-center justify-center rounded-[14px] ${c.tint}`}
                    >
                      <c.icon className="size-5.5" />
                    </span>
                    <h3 className="mb-2.5 text-[1.05rem] text-ink">{c.title}</h3>
                    <p className="text-[0.92rem] leading-[1.7] text-ink-2">
                      {c.body}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal variant="fade" delay={100}>
            <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-md border border-gray-200 bg-white px-6 py-5 sm:flex-row">
              <p className="text-[0.92rem] font-semibold text-ink">
                Accepted payment methods
              </p>
              <ul className="flex flex-wrap items-center gap-2">
                {paymentMethods.map((m) => (
                  <li
                    key={m}
                    className="rounded-full bg-gray-100 px-3.5 py-1.5 text-[0.8rem] font-semibold text-ink-2"
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- appointment policy + hours ---------- */}
      <section className="section-pad">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
            <div>
              <SectionHead
                eyebrow="Before you book"
                title="A few things worth knowing"
                className="mb-9"
              />
              <ul className="grid gap-5 sm:grid-cols-2">
                {policies.map((p, i) => (
                  <li key={p.title}>
                    <Reveal variant="up" delay={(i % 2) * 70} className="h-full">
                      <div className="card card-hover flex h-full flex-col p-6">
                        <span className="mb-4 flex size-11 items-center justify-center rounded-[13px] bg-primary-100 text-primary-700">
                          <p.icon className="size-5" />
                        </span>
                        <h3 className="mb-2 text-[1rem] text-ink">{p.title}</h3>
                        <p className="text-[0.9rem] leading-[1.65] text-ink-2">
                          {p.body}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>

            {/* hours + call card */}
            <Reveal variant="right" delay={80}>
              <div className="relative isolate overflow-hidden rounded-lg bg-linear-160 from-secondary-700 via-secondary-600 to-primary-700 p-7 text-white lg:sticky lg:top-28">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full bg-primary opacity-40 blur-[60px]"
                />
                <div className="relative">
                  <span className="mb-5 flex size-12 items-center justify-center rounded-[14px] bg-white/12 text-white ring-1 ring-white/20">
                    <Stethoscope className="size-5.5" />
                  </span>
                  <h3 className="mb-1.5 text-[1.25rem] text-white">
                    Opening hours
                  </h3>
                  <p className="mb-6 text-[0.9rem] leading-[1.6] text-white/70">
                    Every service runs during practice hours. Allied health days
                    vary — reception will confirm the next available time.
                  </p>

                  <ul className="mb-4">
                    {hours.map((h) => (
                      <li
                        key={h.days}
                        className="flex items-center justify-between gap-4 border-b border-dashed border-white/15 py-3 text-[0.9rem]"
                      >
                        <span className="text-white/70">{h.days}</span>
                        <span className="font-semibold text-white">
                          {h.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mb-7 text-[0.78rem] text-white/50">
                    {hoursCaveat}
                  </p>

                  <div className="flex flex-col gap-3">
                    <a
                      href={telHref(practice.phone)}
                      className="btn btn-white w-full"
                    >
                      <Phone className="size-4.5" />
                      {practice.phone}
                    </a>
                    <Link href={routes.book} className="btn btn-glass w-full">
                      Book an appointment
                      <ArrowRight className="btn-arrow size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaGradient />
    </>
  );
}
