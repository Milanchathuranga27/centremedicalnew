import { CalendarClock, CreditCard, Info, Phone } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { hours, hoursCaveat, paymentMethods, practice } from "@/lib/data/practice";
import { telHref } from "@/lib/utils";

export default function HoursBillingCall() {
  return (
    <section id="hours" className="section-pad bg-gray-50">
      <div className="container-x">
        <SectionHead
          eyebrow="Practical details"
          title="When we’re open, and what it costs"
          className="mb-12 lg:mb-14"
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {/* hours */}
          <Reveal variant="up">
            <div className="card card-hover flex h-full flex-col p-7">
              <span className="mx-auto mb-5 flex size-12 items-center justify-center rounded-[14px] bg-primary-100 text-primary-700 lg:mx-0">
                <CalendarClock className="size-6" />
              </span>
              <h3 className="mb-5 text-center text-[1.15rem] lg:text-left">
                Opening hours
              </h3>
              <dl className="mb-5">
                {hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex justify-between gap-4 border-b border-gray-100 py-3 text-[0.92rem] last:border-b-0"
                  >
                    <dt className="font-medium text-ink-2">{h.days}</dt>
                    <dd className="font-bold text-ink">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mb-6 flex items-start gap-2 rounded-sm bg-gray-50 p-3 text-[0.8rem] text-ink-3">
                <Info className="mt-0.5 size-4 shrink-0" />
                {hoursCaveat}
              </p>

              <div className="mt-auto border-t border-gray-100 pt-5 text-center lg:text-left">
                <p className="mb-2 text-[0.78rem] font-bold tracking-[0.08em] text-ink-3 uppercase">
                  Closed? After hours
                </p>
                <p className="mb-1 text-[0.95rem] font-bold text-ink">
                  {practice.afterHours.name}
                </p>
                <a
                  href="tel:131425"
                  className="mb-2 inline-block text-[1.15rem] font-extrabold text-primary-700 hover:underline"
                >
                  {practice.afterHours.phone}
                </a>
                <p className="text-[0.84rem] leading-[1.55] text-ink-2">
                  {practice.afterHours.detail}
                </p>
              </div>
            </div>
          </Reveal>

          {/* billing */}
          <Reveal variant="up" delay={70}>
            <div className="card card-hover h-full p-7">
              <span className="mx-auto mb-5 flex size-12 items-center justify-center rounded-[14px] bg-green-100 text-green lg:mx-0">
                <CreditCard className="size-6" />
              </span>
              <h3 className="mb-3 text-center text-[1.15rem] lg:text-left">
                Fees &amp; bulk billing
              </h3>
              <ul className="mb-5 flex flex-col gap-2.5 text-[0.9rem] leading-[1.6] text-ink-2">
                <li>
                  Our GPs and most allied health services{" "}
                  <strong className="font-semibold text-ink">bulk bill</strong> —
                  some allied health practitioners charge a fee.
                </li>
                <li>
                  Without a valid Medicare or DVA card, the full private fee
                  applies with no rebate.
                </li>
                <li>
                  Certain private medical examinations are{" "}
                  <strong className="font-semibold text-ink">$100.00</strong>;
                  some vaccines and services attract a fee.
                </li>
                <li>
                  Physiotherapy offers HICAPS on-the-spot claiming for private
                  health “Extras” cover — the gap is set by your fund.
                </li>
                <li>
                  Work-related injuries are billed to your employer or insurer —
                  tell the doctor at the consultation.
                </li>
              </ul>
              <p className="mb-2 text-center text-[0.78rem] font-bold tracking-[0.08em] text-ink-3 uppercase lg:text-left">
                We accept
              </p>
              <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
                {paymentMethods.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-[0.76rem] font-semibold text-ink-2"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* call */}
          <Reveal variant="up" delay={140}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-md bg-linear-135 from-secondary-700 via-secondary-600 to-primary-700 p-7">
              <span
                aria-hidden
                data-parallax="0.05"
                className="pointer-events-none absolute -right-16 -bottom-16 size-60 rounded-full bg-primary opacity-35 blur-[60px]"
              />
              <div className="relative flex h-full flex-col items-center text-center lg:items-start lg:text-left">
                <span className="mb-5 flex size-12 items-center justify-center rounded-[14px] bg-white/12 text-white ring-1 ring-white/25">
                  <Phone className="size-6" />
                </span>
                <h3 className="mb-3 text-[1.15rem] text-white">
                  Prefer to talk to someone?
                </h3>
                <p className="mb-6 text-[0.92rem] leading-[1.65] text-white/75">
                  Our reception team can confirm costs, check the next available
                  appointment, or book a longer consultation for you.
                </p>
                <a
                  href={telHref(practice.phone)}
                  className="mb-4 block text-[1.6rem] font-extrabold tracking-[-0.02em] text-white transition-opacity hover:opacity-85"
                >
                  {practice.phone}
                </a>
                <ul className="mb-6 flex w-full flex-col gap-2.5 text-[0.88rem] leading-[1.5] text-white/75">
                  <li className="flex justify-center gap-2.5 text-left lg:justify-start">
                    <span aria-hidden className="text-glow-sky">·</span>
                    Walk-ins are welcome — booking ahead just keeps your wait
                    short.
                  </li>
                  <li className="flex justify-center gap-2.5 text-left lg:justify-start">
                    <span aria-hidden className="text-glow-sky">·</span>
                    Prescriptions and referrals need a consultation; we can’t
                    issue them over the phone.
                  </li>
                  <li className="flex justify-center gap-2.5 text-left lg:justify-start">
                    <span aria-hidden className="text-glow-sky">·</span>
                    Please let us know in advance if you need to cancel, so the
                    slot can go to someone else.
                  </li>
                </ul>
                <p className="mt-auto w-full border-t border-white/15 pt-4 text-[0.8rem] text-white/60">
                  Fax {practice.fax} · In an emergency, call 000.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
