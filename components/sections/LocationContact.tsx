import Link from "next/link";
import {
  AlertTriangle,
  Car,
  Mail,
  Navigation,
  Phone,
  Printer,
} from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { hours, hoursCaveat, practice } from "@/lib/data/practice";
import { routes } from "@/lib/nav";
import { telHref } from "@/lib/utils";

const mapsQuery = encodeURIComponent(
  `${practice.aka}, ${practice.address.line2}, ${practice.address.suburb}`,
);

/** Keyless Google Maps embed — swap for the Maps Embed API (with a key) in production. */
const mapEmbedSrc = `https://maps.google.com/maps?q=${mapsQuery}&z=17&hl=en&output=embed`;

export default function LocationContact() {
  return (
    <section id="contact" className="section-pad bg-gray-50">
      <div className="container-x">
        <SectionHead
          eyebrow="Visit us"
          title="Find us in Kings Langley"
          body="We’re in the Kings Langley Shopping Centre, with parking on site and level access from the car park."
          className="mb-12 lg:mb-14"
        />

        <Reveal variant="fade">
          <div className="grid overflow-hidden rounded-lg border border-gray-200 shadow-md lg:grid-cols-2">
            {/* map */}
            <div className="relative min-h-[360px] bg-primary-50 lg:min-h-[480px]">
              <iframe
                src={mapEmbedSrc}
                title={`Google Map showing ${practice.name}, ${practice.address.line2}, ${practice.address.suburb}`}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0"
              />

              <div className="pointer-events-none absolute inset-x-5 bottom-5 sm:right-auto sm:max-w-[290px]">
                <div className="pointer-events-auto rounded-[14px] bg-white p-4 shadow-md">
                  <address className="mb-3 text-[0.84rem] leading-[1.55] text-ink-2 not-italic">
                    {practice.address.line1},<br />
                    {practice.address.line2},<br />
                    {practice.address.suburb}
                  </address>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <Navigation className="size-4" />
                    Get directions
                  </a>
                </div>
              </div>
            </div>

            {/* info */}
            <div className="bg-white p-7 lg:p-11">
              <h3 className="mb-6 text-center text-[1.5rem] lg:text-left">
                Contact &amp; hours
              </h3>

              <ul className="mb-7 flex flex-col gap-3.5">
                <li className="flex items-center justify-center gap-3 lg:justify-start">
                  <span className="flex size-9.5 shrink-0 items-center justify-center rounded-[11px] bg-primary-100 text-primary-700">
                    <Phone className="size-4.5" />
                  </span>
                  <a
                    href={telHref(practice.phone)}
                    className="text-[0.95rem] font-semibold text-ink hover:text-primary-700"
                  >
                    {practice.phone}
                  </a>
                </li>
                <li className="flex items-center justify-center gap-3 lg:justify-start">
                  <span className="flex size-9.5 shrink-0 items-center justify-center rounded-[11px] bg-gray-100 text-ink-2">
                    <Printer className="size-4.5" />
                  </span>
                  <span className="text-[0.92rem] text-ink-2">
                    Fax {practice.fax}
                  </span>
                </li>
                <li className="flex items-start justify-center gap-3 text-left lg:justify-start">
                  <span className="flex size-9.5 shrink-0 items-center justify-center rounded-[11px] bg-gray-100 text-ink-2">
                    <Mail className="size-4.5" />
                  </span>
                  <span>
                    <a
                      href={`mailto:${practice.email}`}
                      className="block text-[0.92rem] font-medium text-ink hover:text-primary-700"
                    >
                      {practice.email}
                    </a>
                    <span className="mt-0.5 block text-[0.78rem] leading-[1.5] text-ink-3">
                      {practice.emailDisclaimer}
                    </span>
                  </span>
                </li>
                <li className="flex items-start justify-center gap-3 text-left lg:justify-start">
                  <span className="flex size-9.5 shrink-0 items-center justify-center rounded-[11px] bg-gray-100 text-ink-2">
                    <Car className="size-4.5" />
                  </span>
                  <span className="max-w-[38ch] text-[0.9rem] leading-[1.55] text-ink-2">
                    Parking is available at the shopping centre, with bus stops
                    on James Cook Drive.
                  </span>
                </li>
              </ul>

              <dl className="mb-3 border-t border-gray-100">
                {hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex justify-between gap-4 border-b border-gray-100 py-3 text-[0.92rem]"
                  >
                    <dt className="font-medium text-ink-2">{h.days}</dt>
                    <dd className="font-bold text-ink">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mb-7 text-[0.78rem] text-ink-3">{hoursCaveat}</p>

              <div className="mb-6 flex flex-wrap justify-center gap-3 lg:justify-start">
                <Link href={routes.book} className="btn btn-primary">
                  Book appointment
                </Link>
                <a href={telHref(practice.phone)} className="btn btn-outline">
                  Call now
                </a>
              </div>

              <p className="flex items-start gap-2.5 rounded-md bg-rose-100 p-4 text-[0.85rem] leading-[1.55] text-ink-2">
                <AlertTriangle className="mt-0.5 size-4.5 shrink-0 text-rose" />
                <span>
                  <strong className="font-bold text-ink">
                    In an emergency, call 000.
                  </strong>{" "}
                  After hours, call 13SICK on{" "}
                  <a href="tel:131425" className="font-semibold underline">
                    13 74 25
                  </a>{" "}
                  for a bulk billed home visit with a valid Medicare card.
                </span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
