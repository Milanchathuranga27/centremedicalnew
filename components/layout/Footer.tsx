import Link from "next/link";
import { Phone } from "lucide-react";
import FacebookIcon from "@/components/ui/FacebookIcon";
import Logo from "@/components/layout/Logo";
import { hours, hoursCaveat, practice } from "@/lib/data/practice";
import { services } from "@/lib/data/services";
import { routes, serviceHref } from "@/lib/nav";
import { telHref } from "@/lib/utils";

const quickLinks = [
  { label: "Home", href: routes.home },
  { label: "Our Doctors", href: routes.doctors },
  { label: "Allied Health", href: routes.alliedHealth },
  { label: "About Us", href: routes.about },
  { label: "Book Online", href: routes.book },
];

export default function Footer() {
  return (
    <footer className="bg-secondary-700 text-secondary-100">
      {/* emergency strip — hidden for now */}

      <div className="container-x pt-16">
        <div className="grid gap-10 border-b border-white/12 pb-14 text-center md:grid-cols-2 md:text-left lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="flex flex-col items-center md:items-start">
            <Logo tone="light" imgClassName="h-13 sm:h-14" />
            <p className="mt-4 mb-5 max-w-[300px] text-[0.9rem] leading-[1.7] text-white/65">
              Independent GPs and allied health professionals sharing one
              passion — excellence in patient care. Our Centre is You.
            </p>
            <div className="flex gap-2.5">
              <a
                href={practice.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex size-9 items-center justify-center rounded-full bg-white/8 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary"
              >
                <FacebookIcon className="size-4" />
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
              {practice.accreditation.map((a) => (
                <li
                  key={a}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-[0.72rem] font-semibold text-white/75"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h2 className="mb-5 text-[0.86rem] font-bold tracking-[0.08em] text-white uppercase">
              Quick links
            </h2>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="inline-block text-[0.9rem] text-white/65 transition-all duration-250 hover:pl-1 hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h2 className="mb-5 text-[0.86rem] font-bold tracking-[0.08em] text-white uppercase">
              Services
            </h2>
            <ul className="flex flex-col gap-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={serviceHref(s.slug)}
                    className="inline-block text-[0.9rem] text-white/65 transition-all duration-250 hover:pl-1 hover:text-white"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h2 className="mb-5 text-[0.86rem] font-bold tracking-[0.08em] text-white uppercase">
              Visit us
            </h2>
            <address className="mb-4 text-[0.9rem] leading-[1.7] text-white/65 not-italic">
              {practice.address.line1}
              <br />
              {practice.address.line2}
              <br />
              {practice.address.suburb}
            </address>
            <ul className="mb-4 w-full max-w-[240px] md:max-w-none">
              {hours.map((h) => (
                <li
                  key={h.days}
                  className="flex justify-between gap-4 border-b border-dashed border-white/10 py-1.5 text-[0.86rem] text-white/65"
                >
                  <span>{h.days}</span>
                  <span className="text-white/85">{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="mb-4 text-[0.76rem] text-white/45">{hoursCaveat}</p>
            <a
              href={telHref(practice.phone)}
              className="flex items-center gap-2 text-[0.95rem] font-bold text-white"
            >
              <Phone className="size-4 text-primary" />
              {practice.phone}
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-6 text-center text-[0.8rem] text-white/50 sm:flex-row sm:items-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {practice.name}, {practice.suburb}.
            Prototype design — not the live site.
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            <Link href={routes.privacy} className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href={routes.disclaimer} className="transition-colors hover:text-white">
              Disclaimer
            </Link>
            <Link href={routes.feedback} className="transition-colors hover:text-white">
              Feedback
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
