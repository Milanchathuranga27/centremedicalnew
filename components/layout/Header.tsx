"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, PhoneCall, X } from "lucide-react";
import Logo from "@/components/layout/Logo";
import { practice } from "@/lib/data/practice";
import { services } from "@/lib/data/services";
import { primaryNav, routes, serviceHref } from "@/lib/nav";
import { cx, telHref } from "@/lib/utils";

const patientInfoLinks = [
  { label: "Appointments & after hours", href: routes.appointments },
  { label: "Fees & payments", href: routes.fees },
  { label: "Patient forms", href: routes.forms },
  { label: "FAQs", href: routes.faq },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cx(
          "sticky top-0 z-100 border-b transition-[background-color,box-shadow,border-color] duration-400",
          scrolled
            ? "border-gray-200 bg-white/92 shadow-sm backdrop-blur-[14px] backdrop-saturate-150"
            : "border-transparent bg-transparent",
        )}
      >
        <div
          className={cx(
            "container-x flex items-center justify-between transition-[height] duration-350",
            scrolled ? "h-18" : "h-21",
          )}
        >
          <Logo tone={scrolled ? "dark" : "light"} />

          {/* desktop nav */}
          <nav
            aria-label="Primary"
            className={cx(
              "hidden items-center gap-8 lg:flex",
              scrolled ? "text-ink-2" : "text-white/85",
            )}
          >
            {/* Services mega-panel */}
            <div className="group relative">
              <Link
                href={routes.services}
                className="link-underline flex items-center gap-1 py-1.5 text-[0.95rem] font-medium transition-colors hover:text-primary"
              >
                Services
                <ChevronDown className="size-4 transition-transform duration-300 group-hover:rotate-180" />
              </Link>
              <div className="invisible absolute top-full left-1/2 w-[520px] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-300 ease-entrance group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
                  <ul className="grid grid-cols-2 gap-1">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={serviceHref(s.slug)}
                          className="flex items-center gap-3 rounded-sm p-2.5 transition-colors hover:bg-gray-50"
                        >
                          <span
                            className={cx(
                              "flex size-9 shrink-0 items-center justify-center rounded-[11px]",
                              s.iconClass,
                            )}
                          >
                            <s.icon className="size-4.5" />
                          </span>
                          <span className="text-[0.88rem] font-semibold text-ink">
                            {s.name}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2 flex items-center justify-between border-t border-gray-100 px-2.5 pt-3">
                    <span className="text-[0.78rem] font-semibold text-green">
                      Bulk billing available
                    </span>
                    <Link
                      href={routes.services}
                      className="text-[0.82rem] font-bold text-primary-700 hover:underline"
                    >
                      View all services →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href={routes.doctors}
              className="link-underline py-1.5 text-[0.95rem] font-medium transition-colors hover:text-primary"
            >
              Doctors
            </Link>
            <Link
              href={routes.about}
              className="link-underline py-1.5 text-[0.95rem] font-medium transition-colors hover:text-primary"
            >
              About
            </Link>

            {/* Patient info dropdown */}
            <div className="group relative">
              <Link
                href={routes.patientInfo}
                className="link-underline flex items-center gap-1 py-1.5 text-[0.95rem] font-medium transition-colors hover:text-primary"
              >
                Patient Info
                <ChevronDown className="size-4 transition-transform duration-300 group-hover:rotate-180" />
              </Link>
              <div className="invisible absolute top-full left-1/2 w-64 -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-300 ease-entrance group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <ul className="rounded-lg border border-gray-200 bg-white p-2 shadow-lg">
                  {patientInfoLinks.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="block rounded-sm px-3 py-2.5 text-[0.88rem] font-medium text-ink-2 transition-colors hover:bg-gray-50 hover:text-ink"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Link
              href={routes.contact}
              className="link-underline py-1.5 text-[0.95rem] font-medium transition-colors hover:text-primary"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={telHref(practice.phone)}
              className={cx(
                "hidden items-center gap-2 text-[0.92rem] font-semibold transition-colors lg:flex",
                scrolled ? "text-secondary-700" : "text-white",
              )}
            >
              <PhoneCall className="size-4.5 text-primary" />
              {practice.phone}
            </a>
            {/* below lg the sticky MobileActionBar already carries Call + Book,
                so the header keeps its room for the wordmark */}
            <Link
              href={routes.book}
              className="btn btn-primary btn-sm hidden lg:inline-flex"
            >
              Book Appointment
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className={cx(
                "flex size-11 items-center justify-center rounded-xl transition-colors lg:hidden",
                scrolled ? "bg-gray-100 text-ink" : "bg-white/15 text-white",
              )}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {/* mobile overlay menu */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={cx(
          "fixed inset-0 z-200 flex flex-col bg-white px-4 py-6 transition-transform duration-450 ease-entrance lg:hidden",
          menuOpen ? "translate-x-0" : "pointer-events-none translate-x-full",
        )}
      >
        <div className="mb-8 flex items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="flex size-11 items-center justify-center rounded-xl bg-gray-100"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto">
          {primaryNav.map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: menuOpen ? `${120 + i * 60}ms` : "0ms" }}
              className={cx(
                "block border-b border-gray-100 py-4 text-2xl font-bold text-ink transition-all duration-500 ease-entrance",
                menuOpen
                  ? "translate-x-0 opacity-100"
                  : "translate-x-6 opacity-0",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-6 flex flex-col gap-3 pb-[env(safe-area-inset-bottom)]">
          <Link
            href={routes.book}
            onClick={() => setMenuOpen(false)}
            className="btn btn-primary w-full"
          >
            Book Appointment
          </Link>
          <a href={telHref(practice.phone)} className="btn btn-outline w-full">
            <PhoneCall className="size-4.5" />
            {practice.phone}
          </a>
        </div>
      </div>
    </>
  );
}
