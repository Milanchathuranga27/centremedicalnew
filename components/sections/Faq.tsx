"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { faqs } from "@/lib/data/faqs";
import { cx } from "@/lib/utils";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section-pad bg-gray-50">
      <div className="container-x">
        <Reveal variant="fade" className="mx-auto mb-12 max-w-[640px] text-center">
          <p className="eyebrow mb-4 justify-center">Good to know</p>
          <h2 className="text-[clamp(1.9rem,3vw,2.6rem)]">
            Frequently asked questions
          </h2>
        </Reveal>

        <Reveal variant="fade" className="mx-auto max-w-[820px]">
          <ul>
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="border-b border-gray-200">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-trigger-${i}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-[1.02rem] font-semibold text-ink transition-colors hover:text-primary-700"
                    >
                      {f.q}
                      <span
                        className={cx(
                          "flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-400 ease-entrance",
                          isOpen
                            ? "rotate-135 bg-primary-100 text-primary-700"
                            : "bg-gray-100 text-ink-2",
                        )}
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>
                  </h3>
                  {/* height animates via grid-template-rows 0fr → 1fr, so no
                      measurement is needed and content stays in the DOM */}
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    className={cx(
                      "grid transition-[grid-template-rows,opacity] duration-450 ease-entrance",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[680px] pb-6 text-[0.94rem] leading-[1.7] text-ink-2">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
