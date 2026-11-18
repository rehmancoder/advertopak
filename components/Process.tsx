"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { process, waLink } from "@/lib/content";
import { ArrowRight, Eyebrow, Reveal, SplitReveal } from "./ui";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const line = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="px-3 md:px-4">
      <div className="relative overflow-hidden rounded-[32px] bg-ink py-20 text-white md:py-28">
        <div className="absolute inset-0 opacity-25" aria-hidden="true">
          <Image src={process.image} alt="" fill sizes="100vw" className="object-cover grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
        </div>

        <div className="container-x relative flex flex-col gap-16">
          <div className="grid items-end gap-10 md:grid-cols-2">
            <div className="flex flex-col gap-6">
              <Reveal><Eyebrow tone="light">How We Work</Eyebrow></Reveal>
              <SplitReveal className="h-section" text="From first brief to" accent="final bow." />
            </div>
            <Reveal delay={0.15} className="flex flex-col items-start gap-6">
              <p className="max-w-[520px] text-lg leading-relaxed text-white/70">
                A clear five-step process, so you always know what&apos;s happening, who&apos;s handling it and what
                comes next.
              </p>
              <a href={waLink("Hi Adverto, I'd like to book a call about an event.")} className="btn bg-brand text-white hover:bg-brand-dark">
                Book a call <ArrowRight />
              </a>
            </Reveal>
          </div>

          <ol ref={ref} className="relative grid gap-10 md:grid-cols-5 md:gap-6">
            {/* progress line */}
            <span className="absolute top-0 left-0 hidden h-px w-full bg-white/15 md:block" aria-hidden="true" />
            <motion.span style={{ width: line }} className="absolute top-0 left-0 hidden h-px bg-brand md:block" aria-hidden="true" />
            {process.steps.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 0.1}
                className="flex flex-col gap-4 border-t border-white/15 pt-6 md:border-0 md:pt-8"
              >
                <span className="text-6xl font-light tracking-[-0.05em] text-white/90">0{i + 1}</span>
                <h3 className="text-[22px] font-semibold">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-white/65">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
