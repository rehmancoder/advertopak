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
    <section id="reach" className="px-3 md:px-4">
      <div className="relative overflow-hidden rounded-[32px] bg-ink py-20 text-white md:py-28">
        <div className="absolute inset-0 opacity-25" aria-hidden="true">
          <Image src={process.image} alt="" fill sizes="100vw" className="object-cover grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
        </div>

        <div className="container-x relative flex flex-col gap-16">
          <div className="grid items-end gap-10 md:grid-cols-[1.3fr_1fr] md:gap-16">
            <div className="flex flex-col gap-6">
              <Reveal><Eyebrow tone="light">{process.eyebrow}</Eyebrow></Reveal>
              <SplitReveal
                className="h-section"
                text={process.heading.text}
                accent={process.heading.accent}
                accentOnNewLine
              />
            </div>
            <Reveal delay={0.15} className="flex flex-col items-start gap-6 md:pb-2">
              <p className="max-w-[520px] text-lg leading-relaxed text-white/70">{process.intro}</p>
              <a href={waLink("Hi Adverto, I'd like to book a call about an event.")} className="btn bg-brand text-white hover:bg-brand-dark">
                Book a call <ArrowRight />
              </a>
            </Reveal>
          </div>

          <ol ref={ref} className="relative grid gap-10 md:grid-cols-4 md:gap-8">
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
                <h3 className="heading text-[21px] tracking-[-0.02em]">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-white/65">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
