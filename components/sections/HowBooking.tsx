import Link from "next/link";
import { CalendarCheck, CheckCircle2, ClipboardList, Phone } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { practice } from "@/lib/data/practice";
import { routes } from "@/lib/nav";
import { telHref } from "@/lib/utils";

const steps = [
  {
    icon: ClipboardList,
    title: "Choose a service & doctor",
    body: "Pick what you need — a GP consult, immunisation, physio or another allied health service — then choose your practitioner, or take whoever is available soonest.",
  },
  {
    icon: CalendarCheck,
    title: "Pick a time that suits",
    body: "See what’s free across the week, including Saturday and Sunday mornings. Ask for a longer appointment here if you need more than the standard 15 minutes.",
  },
  {
    icon: CheckCircle2,
    title: "Get your confirmation",
    body: "The booking system confirms your appointment straight away and reminds you what to bring — Medicare card, referrals, and a list of your current medications.",
  },
];

export default function HowBooking() {
  return (
    <section
      id="how-booking"
      className="section-pad relative isolate overflow-hidden bg-secondary-700"
    >
      {/* photographic ground — pinned to the viewport so the section scrolls
          over a stationary image. iOS ignores `fixed`, so mobile falls back to
          a normal scrolling cover; reduced motion opts out too. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-2 bg-[url(/images/parallax.png)] bg-cover bg-center bg-scroll md:bg-fixed motion-reduce:bg-scroll"
      />
      {/* dark overlay — near-black ink into deep secondary. Kept off full
          opacity so the photo behind it stays readable. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-1 bg-linear-160 from-ink/88 via-secondary-700/76 to-ink/90"
      />

      <div className="container-x">
        <SectionHead
          align="center"
          tone="light"
          eyebrow="How booking works"
          title="Three steps, about two minutes"
          body="Appointments are made through our secure online booking system, which shares the same live diary as reception — so book online whenever it suits you, or call and we'll do it for you."
          className="mb-12 lg:mb-16"
        />

        <ol className="relative grid gap-8 lg:grid-cols-3 lg:gap-6">
          {/* connecting rail */}
          <span
            aria-hidden
            className="absolute top-7 right-[16.6%] left-[16.6%] hidden h-px bg-linear-to-r from-white/0 via-white/45 to-white/0 lg:block"
          />

          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal variant="up" delay={i * 90}>
                <div className="text-center lg:px-4">
                  <span className="relative z-1 mx-auto mb-5 flex size-14 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white shadow-sm backdrop-blur-[6px]">
                    <s.icon className="size-6" />
                    <span className="absolute -top-1.5 -right-1.5 flex size-6 items-center justify-center rounded-full bg-white text-[0.7rem] font-extrabold text-secondary-700">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mb-2 text-[1.08rem] text-white">{s.title}</h3>
                  <p className="mx-auto max-w-[340px] text-[0.92rem] leading-[1.65] text-white/75">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal variant="fade" className="mt-12">
          <div className="mx-auto flex max-w-[820px] flex-col items-center gap-5 rounded-md border border-white/20 bg-white/10 p-6 text-center backdrop-blur-[6px] sm:flex-row sm:justify-between sm:text-left">
            <p className="text-[0.95rem] leading-[1.6] text-white/80">
              <strong className="font-bold text-white">
                Walk-ins welcome.
              </strong>{" "}
              Booking ahead just means less waiting — urgent needs always take
              priority.
            </p>
            <div className="flex shrink-0 flex-wrap justify-center gap-3">
              <Link href={routes.book} className="btn btn-white btn-sm">
                Book online
              </Link>
              <a href={telHref(practice.phone)} className="btn btn-glass btn-sm">
                <Phone className="size-4" />
                Call us
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
