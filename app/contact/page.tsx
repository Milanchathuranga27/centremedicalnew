import type { Metadata } from "next";
import { PhoneCall } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import FacebookIcon from "@/components/ui/FacebookIcon";
import Reveal from "@/components/motion/Reveal";
import ContactForm from "@/components/sections/ContactForm";
import LocationContact from "@/components/sections/LocationContact";
import { practice } from "@/lib/data/practice";
import { telHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Centre Medical & Allied Health in Kings Langley — call (02) 9624 4449, visit us in person, or send an enquiry online.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        body="Call reception, drop by the Kings Langley Shopping Centre, or send a message below — for anything clinical or urgent, the phone is always fastest."
        image="/images/contactus/baner.png"
        mobileImage="/images/contactus/bannerm.png"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <LocationContact />

      {/* ---------- enquiry form ---------- */}
      <section id="enquiry" className="section-pad">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div>
              <SectionHead
                eyebrow="Send a message"
                title="Have a question? Get in touch"
                body="Fill in the form and reception will get back to you — this is a prototype, so it won’t actually send, but it shows how the real enquiry flow would feel."
                className="mb-10"
              />
              <Reveal variant="up">
                <ContactForm />
              </Reveal>
            </div>

            <Reveal variant="left" delay={80}>
              <div className="flex flex-col gap-5 lg:sticky lg:top-28">
                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <span className="mb-4 flex size-11 items-center justify-center rounded-[13px] bg-primary-100 text-primary-700">
                    <PhoneCall className="size-5" />
                  </span>
                  <h3 className="mb-2 text-[1.05rem] text-ink">
                    Prefer to talk?
                  </h3>
                  <p className="mb-5 text-[0.9rem] leading-[1.65] text-ink-2">
                    Our reception team can usually answer questions faster
                    than a form — and it&rsquo;s the only way to book urgent
                    or same-day appointments.
                  </p>
                  <a
                    href={telHref(practice.phone)}
                    className="btn btn-primary btn-sm w-full"
                  >
                    <PhoneCall className="size-4" />
                    Call {practice.phone}
                  </a>
                </div>

                <a
                  href={practice.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-6 transition-colors duration-300 hover:border-primary"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[13px] bg-primary-100 text-primary-700 transition-transform duration-300 group-hover:scale-108">
                    <FacebookIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-[0.98rem] font-bold text-ink">
                      Follow us on Facebook
                    </span>
                    <span className="block text-[0.84rem] text-ink-2">
                      News, reminders and community updates
                    </span>
                  </span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
