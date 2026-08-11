"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { practice } from "@/lib/data/practice";
import { telHref } from "@/lib/utils";

const subjects = [
  "General enquiry",
  "Appointments & bookings",
  "Fees & billing",
  "Patient feedback",
  "Something else",
];

const inputClass =
  "w-full rounded-[10px] border border-gray-300 bg-white px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink-3 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary-100";

const labelClass = "mb-1.5 block text-[0.85rem] font-semibold text-ink";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 900);
  };

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center rounded-lg border border-gray-200 bg-white p-8 text-center lg:p-10">
        <span className="mb-5 flex size-14 items-center justify-center rounded-full bg-green-100 text-green">
          <CheckCircle2 className="size-7" />
        </span>
        <h3 className="mb-2.5 text-[1.25rem] text-ink">Message sent</h3>
        <p className="max-w-[42ch] text-[0.95rem] leading-[1.65] text-ink-2">
          This is a prototype, so nothing was actually sent to the practice.
          In the real site, reception would reply within one business day —
          for anything today, please call{" "}
          <a
            href={telHref(practice.phone)}
            className="font-semibold text-primary-700 hover:underline"
          >
            {practice.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn btn-outline btn-sm mt-7"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone <span className="font-normal text-ink-3">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="04xx xxx xxx"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="subject" className={labelClass}>
            Subject
          </label>
          <select id="subject" name="subject" required className={inputClass}>
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="How can we help?"
          className={`${inputClass} resize-none`}
        />
      </div>

      <label className="flex items-start gap-3 text-[0.85rem] leading-[1.55] text-ink-2">
        <input
          type="checkbox"
          required
          className="mt-0.5 size-4.5 shrink-0 rounded-[5px] border-gray-300 accent-primary"
        />
        I understand this form is a prototype simulation and my message
        won&rsquo;t be sent to the practice.
      </label>

      <p className="text-[0.78rem] leading-[1.6] text-ink-3">
        For anything clinical, urgent or private, please call reception on{" "}
        {practice.phone} rather than using this form.
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary mt-1 self-start disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-4.5 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send className="size-4.5" />
            Send message
          </>
        )}
      </button>
    </form>
  );
}
