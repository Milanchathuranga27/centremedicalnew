import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Info,
  Phone,
  ShieldCheck,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/motion/Reveal";
import CtaGradient from "@/components/sections/CtaGradient";
import {
  getService,
  resolvePractitioners,
  services,
} from "@/lib/data/services";
import { practice } from "@/lib/data/practice";
import { routes, serviceHref } from "@/lib/nav";
import { cx, telHref } from "@/lib/utils";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.name,
    description: service.heroBody,
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const people = resolvePractitioners(service.practitioners);
  const related = service.related
    .map((s) => getService(s))
    .filter((s) => s !== undefined);

  return (
    <>
      <PageHero
        title={service.name}
        body={service.heroBody}
        image={service.banner}
        mobileImage={service.mobileBanner}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: routes.services },
          { label: service.name },
        ]}
      />

      {/* ---------- overview + at a glance ---------- */}
      <section className="section-pad">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal variant="left">
              <span
                className={cx(
                  "mb-6 flex size-14 items-center justify-center rounded-2xl",
                  service.iconClass,
                )}
              >
                <service.icon className="size-6.5" />
              </span>

              <p className="eyebrow mb-4">Overview</p>
              <h2 className="mb-6 text-[clamp(1.9rem,3vw,2.5rem)]">
                {service.overviewTitle}
              </h2>

              {service.intro.map((p) => (
                <p
                  key={p.slice(0, 24)}
                  className="mb-4 max-w-[62ch] text-[1.02rem] leading-[1.8] text-ink-2 last:mb-0"
                >
                  {p}
                </p>
              ))}

              <div className="mt-9 flex flex-wrap gap-3">
                <Link href={routes.book} className="btn btn-primary btn-sm">
                  Book an appointment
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
              <div className="relative">
                <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.photo}
                    alt={`${service.name} at ${practice.name}`}
                    loading="lazy"
                    className="aspect-4/3 w-full object-cover transition-transform duration-700 ease-entrance hover:scale-104"
                  />
                </div>

                {/* at a glance */}
                <div className="card -mt-10 p-6 shadow-md sm:-mt-14 sm:mx-6 lg:p-7">
                  <p className="mb-4 text-[0.78rem] font-bold tracking-[0.1em] text-ink-3 uppercase">
                    At a glance
                  </p>
                  <dl>
                    {service.facts.map((f) => (
                      <div
                        key={f.label}
                        className="flex flex-col gap-0.5 border-b border-gray-100 py-3 last:border-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                      >
                        <dt className="shrink-0 text-[0.86rem] font-semibold text-ink">
                          {f.label}
                        </dt>
                        <dd className="text-[0.86rem] leading-[1.5] text-ink-2 sm:max-w-[62%] sm:text-right">
                          {f.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- what we treat ---------- */}
      <section className="section-pad bg-gray-50">
        <div className="container-x">
          <SectionHead
            align="center"
            eyebrow="Scope of care"
            title={service.treats.title}
            body={service.treats.body}
            className="mb-11 lg:mb-12"
          />

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {service.treats.items.map((t, i) => (
              <li key={t}>
                <Reveal variant="up" delay={(i % 3) * 60}>
                  <div className="group flex items-center gap-3.5 rounded-md border border-gray-200 bg-white px-5 py-4 transition-all duration-400 ease-entrance hover:-translate-y-1 hover:border-primary hover:shadow-md">
                    <span
                      className={cx(
                        "flex size-7 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-entrance group-hover:scale-110",
                        service.iconClass,
                      )}
                    >
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-[0.94rem] leading-[1.45] font-medium text-ink">
                      {t}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal variant="fade" delay={120}>
            <p className="mx-auto mt-9 flex max-w-[62ch] items-start justify-center gap-2.5 text-center text-[0.86rem] leading-[1.65] text-ink-3">
              <Info className="mt-0.5 size-4 shrink-0" />
              <span>
                This list is a guide, not medical advice. If you’re unsure
                whether we can help, call reception on {practice.phone} and
                we’ll point you in the right direction.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- what's involved ---------- */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHead
            align="center"
            eyebrow="What’s involved"
            title={service.offer.title}
            body={service.offer.body}
            className="mb-11 lg:mb-12"
          />

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.offer.items.map((o, i) => (
              <li key={o.name}>
                <Reveal variant="scale" delay={(i % 3) * 70} className="h-full">
                  <div className="card card-hover group flex h-full flex-col p-6 lg:p-7">
                    <span
                      className={cx(
                        "mb-4 inline-flex w-fit rounded-full px-3 py-1 text-[0.72rem] font-bold tabular-nums",
                        service.iconClass,
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mb-2.5 text-[1.05rem] text-ink">{o.name}</h3>
                    <p className="text-[0.92rem] leading-[1.7] text-ink-2">
                      {o.body}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- how a visit works ---------- */}
      <section className="section-pad bg-secondary-50">
        <div className="container-x">
          <SectionHead
            align="center"
            eyebrow="Step by step"
            title="How a visit works"
            body="No surprises — here’s exactly what happens from the moment you get in touch."
            className="mb-12 lg:mb-14"
          />

          <ol className="relative grid gap-6 lg:grid-cols-4 lg:gap-5">
            {/* connector — desktop only, sits behind the numbers */}
            <span
              aria-hidden
              className="pointer-events-none absolute top-7 right-[12.5%] left-[12.5%] hidden border-t-2 border-dashed border-gray-300 lg:block"
            />

            {service.approach.map((step, i) => (
              <li key={step.name} className="relative">
                <Reveal variant="up" delay={i * 90}>
                  <div className="flex gap-4 lg:block">
                    <span
                      className={cx(
                        "flex size-14 shrink-0 items-center justify-center rounded-full border-4 border-secondary-50 bg-white text-[1.05rem] font-bold shadow-sm lg:mb-5",
                        service.textClass,
                      )}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="mb-2 text-[1.05rem] text-ink lg:pr-4">
                        {step.name}
                      </h3>
                      <p className="text-[0.92rem] leading-[1.7] text-ink-2 lg:pr-4">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- fees & rebates ---------- */}
      <section className="section-pad">
        <div className="container-x">
          <Reveal variant="scale">
            <div className="relative isolate overflow-hidden rounded-lg bg-linear-160 from-secondary-700 via-secondary-600 to-primary-700 px-6 py-12 lg:px-14 lg:py-16">
              <span
                aria-hidden
                data-parallax="0.12"
                className="pointer-events-none absolute -top-40 -right-24 size-[420px] rounded-full bg-primary opacity-40 blur-[70px]"
              />
              <span
                aria-hidden
                data-parallax="0.2"
                className="pointer-events-none absolute -bottom-44 -left-20 size-[340px] rounded-full bg-glow-mint opacity-20 blur-[70px]"
              />
              <div aria-hidden className="dot-grid absolute inset-0 opacity-30" />

              <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                <div>
                  <span className="mb-6 flex size-13 items-center justify-center rounded-[15px] bg-white/12 text-white ring-1 ring-white/20">
                    <ShieldCheck className="size-6" />
                  </span>
                  <p className="eyebrow mb-4 text-glow-ice">Fees & rebates</p>
                  <h2 className="text-[clamp(1.7rem,2.6vw,2.3rem)] text-white">
                    {service.billing.headline}
                  </h2>
                  <a
                    href={telHref(practice.phone)}
                    className="btn btn-white mt-8"
                  >
                    <Phone className="size-4.5" />
                    Check with reception
                  </a>
                </div>

                <ul className="space-y-4 lg:pt-2">
                  {service.billing.points.map((p) => (
                    <li
                      key={p.slice(0, 24)}
                      className="flex items-start gap-3.5 rounded-md border border-white/12 bg-white/8 p-4 backdrop-blur-[6px] transition-colors duration-300 hover:bg-white/14"
                    >
                      <span className="mt-0.5 flex size-5.5 shrink-0 items-center justify-center rounded-full bg-white/15 text-glow-ice">
                        <Check className="size-3" strokeWidth={3.5} />
                      </span>
                      <span className="text-[0.92rem] leading-[1.65] text-white/85">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- practitioners ---------- */}
      <section className="section-pad bg-gray-50">
        <div className="container-x">
          <SectionHead
            align="center"
            eyebrow="Who you’ll see"
            title={
              people.length
                ? `Practitioners providing ${service.name.toLowerCase()}`
                : "Ask reception about availability"
            }
            body={
              people.length
                ? "All practitioners at the centre are independent professionals working from the one location."
                : `This service runs on selected days with independent visiting practitioners. Call reception on ${practice.phone} and we’ll confirm who’s available and when.`
            }
            className="mb-11 lg:mb-12"
          />

          {people.length > 0 ? (
            <ul className="flex flex-wrap justify-center gap-5">
              {people.map((p, i) => (
                <li
                  key={p.name}
                  className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.333px)]"
                >
                  <Reveal variant="up" delay={(i % 3) * 70} className="h-full">
                    <div className="card card-hover flex h-full items-center gap-4 p-5">
                      <div className="size-18 shrink-0 overflow-hidden rounded-[16px] bg-gray-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.photo}
                          alt={p.name}
                          loading="lazy"
                          className="size-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-[1rem] text-ink">{p.name}</h3>
                        <p className="mt-1 text-[0.84rem] leading-[1.5] text-ink-2">
                          {p.role}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <Reveal variant="up" className="mx-auto max-w-[620px]">
              <div className="card flex flex-col items-center gap-5 p-8 text-center sm:flex-row sm:text-left">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary-100 text-primary-700">
                  <Phone className="size-6" />
                </span>
                <div>
                  <h3 className="mb-1.5 text-[1.05rem] text-ink">
                    Call us for the next available appointment
                  </h3>
                  <p className="mb-4 text-[0.92rem] leading-[1.65] text-ink-2">
                    Reception will confirm the current days, the practitioner
                    and the fee before you commit to anything.
                  </p>
                  <a
                    href={telHref(practice.phone)}
                    className="btn btn-primary btn-sm"
                  >
                    <Phone className="size-4" />
                    {practice.phone}
                  </a>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ---------- related services ---------- */}
      <section className="section-pad">
        <div className="container-x">
          <Reveal
            variant="fade"
            className="mb-9 flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <p className="eyebrow mb-4">Keep exploring</p>
              <h2 className="text-[clamp(1.7rem,2.6vw,2.2rem)]">
                Related services
              </h2>
            </div>
            <Link
              href={routes.services}
              className="group inline-flex items-center gap-1.5 text-[0.88rem] font-bold text-primary-700"
            >
              All services
              <ArrowUpRight className="size-4 transition-transform duration-300 ease-hover group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => (
              <li key={r.slug}>
                <Reveal variant="up" delay={i * 70} className="h-full">
                  <Link
                    href={serviceHref(r.slug)}
                    className="card card-hover group flex h-full flex-col p-6"
                  >
                    <span
                      className={cx(
                        "mb-5 flex size-12 items-center justify-center rounded-[14px] transition-transform duration-400 ease-entrance group-hover:scale-108 group-hover:-rotate-4",
                        r.iconClass,
                      )}
                    >
                      <r.icon className="size-5.5" />
                    </span>
                    <h3 className="mb-2 text-[1.05rem] text-ink">{r.name}</h3>
                    <p className="mb-5 flex-1 text-[0.9rem] leading-[1.6] text-ink-2">
                      {r.blurb}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[0.84rem] font-bold text-ink opacity-55 transition-all duration-300 group-hover:gap-2.5 group-hover:text-primary-700 group-hover:opacity-100">
                      View service
                      <ArrowRight className="size-4" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaGradient />
    </>
  );
}
