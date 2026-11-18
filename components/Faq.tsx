"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { faqs } from "@/lib/content";
import { ArrowRight, Eyebrow, Reveal, SplitReveal } from "./ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container-x flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <Reveal><Eyebrow>FAQs</Eyebrow></Reveal>
          <SplitReveal className="h-section text-center" text="Clear answers," accent="before we begin." accentOnNewLine />
        </div>

        <div className="flex w-full max-w-[760px] flex-col gap-3">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05} y={20}>
                <div
                  className={`overflow-hidden rounded-2xl bg-white ring-1 transition-shadow duration-300 ${
                    on ? "shadow-[0_12px_40px_-20px_rgba(18,13,12,0.35)] ring-ink/10" : "ring-line hover:ring-ink/20"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(on ? null : i)}
                      aria-expanded={on}
                      aria-controls={`faq-${i}`}
                      className="flex min-h-[60px] w-full items-center justify-between gap-6 px-5 py-4 text-left text-[16px] font-medium md:px-6 md:text-[17px]"
                    >
                      {f.q}
                      <motion.svg
                        viewBox="0 0 24 24"
                        className={`h-5 w-5 shrink-0 transition-colors ${on ? "text-brand" : "text-ink/60"}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.6}
                        aria-hidden="true"
                        animate={{ rotate: on ? 45 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <path d="M12 4v16M4 12h16" />
                      </motion.svg>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        id={`faq-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                      >
                        <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted md:px-6 md:pr-16">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}

          <Reveal delay={0.2} y={20}>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand/[0.08] px-5 py-5 ring-1 ring-brand/15 md:px-6">
              <div className="flex flex-col gap-1">
                <span className="text-[17px] font-medium">Still have questions?</span>
                <span className="text-sm text-muted">Reach out and we&apos;ll get back to you within a day.</span>
              </div>
              <a href="#contact" className="btn min-h-12 bg-white px-5 text-ink ring-1 ring-line hover:bg-ink hover:text-white hover:ring-ink">
                Get in Touch <ArrowRight />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
