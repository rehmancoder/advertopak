"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { about } from "@/lib/content";
import { FallbackImage } from "./FallbackImage";
import { ArrowRight, CountUp, Eyebrow, Reveal, SplitReveal } from "./ui";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yLeft = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const yRight = useTransform(scrollYProgress, [0, 1], ["-4%", "10%"]);

  return (
    <section id="about" ref={ref} className="py-24 md:py-32">
      <div className="container-x flex flex-col items-center gap-14 md:gap-16">
        {/* Heading */}
        <div className="flex max-w-[820px] flex-col items-center gap-6 text-center">
          <Reveal><Eyebrow>{about.eyebrow}</Eyebrow></Reveal>
          <SplitReveal className="h-section text-center" text={about.heading.text} accent={about.heading.accent} />
        </div>

        {/* Image · text + stats · image */}
        <div className="grid w-full items-start gap-8 lg:grid-cols-[1fr_1.05fr_1fr] lg:gap-10">
          <motion.div style={{ y: yLeft }}>
            <Reveal>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[24px] bg-ink shadow-[0_24px_60px_-30px_rgba(18,13,12,0.45)]">
                <FallbackImage
                  sources={[about.image, about.imageRemote]}
                  alt={about.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Reveal>
          </motion.div>

          <div className="flex flex-col gap-8">
            <Reveal className="flex flex-col gap-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink" aria-hidden="true">
                <span className="h-4 w-4 rounded-full bg-brand" />
              </span>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 20)} className="text-[16px] leading-relaxed text-muted">{p}</p>
              ))}
              <a href="#contact" className="group inline-flex items-center gap-2 self-start font-medium text-ink">
                <span className="relative">
                  Start a project with us
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left bg-brand transition-transform duration-300 group-hover:scale-x-0" />
                </span>
                <ArrowRight className="h-4 w-4 text-brand transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Reveal>

            <div className="grid grid-cols-2 gap-3">
              {about.stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className={s.wide ? "col-span-2" : ""}>
                  <div
                    className={`group flex h-full min-h-[124px] flex-col justify-between gap-3 rounded-[20px] p-5 transition-all duration-500 hover:-translate-y-1 ${
                      s.wide ? "bg-ink text-white hover:bg-brand" : "bg-white hover:bg-ink hover:text-white"
                    }`}
                  >
                    <span className="text-[clamp(1.75rem,2.4vw,2.25rem)] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap">
                      {s.text ?? (
                        <>
                          {s.prefix}
                          <CountUp from={s.from} to={s.value ?? 0} />
                          <span className="text-brand transition-colors group-hover:text-current">{s.suffix}</span>
                        </>
                      )}
                    </span>
                    <span
                      className={`text-[13px] transition-colors ${s.wide ? "text-white/70" : "text-muted group-hover:text-white/70"}`}
                    >
                      {s.label}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <motion.div style={{ y: yRight }}>
            <Reveal delay={0.15}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[24px] bg-ink shadow-[0_24px_60px_-30px_rgba(18,13,12,0.45)]">
                <Image
                  src={about.sideImage}
                  alt={about.sideImageAlt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute right-4 bottom-4 left-4 rounded-2xl bg-white/90 p-4 backdrop-blur-md">
                  <p className="text-sm leading-snug text-ink">
                    <strong className="block font-semibold">Based in Lahore</strong>
                    Delivering across Pakistan since 2016
                  </p>
                </div>
              </div>
            </Reveal>
          </motion.div>
        </div>

        {/* Founding story */}
        <Reveal className="w-full">
          <div className="grid w-full gap-8 rounded-[28px] bg-white p-8 md:grid-cols-[auto_1fr] md:items-center md:gap-14 md:p-12">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-medium tracking-[0.12em] text-brand uppercase">{about.story.eyebrow}</span>
              <span className="text-[clamp(3rem,6vw,5.5rem)] leading-none font-semibold tracking-[-0.05em] tabular-nums">
                {about.story.date.split(".").map((part, i) => (
                  <span key={i}>
                    {i > 0 && <span className="text-brand">.</span>}
                    {part}
                  </span>
                ))}
              </span>
              <span className="text-sm tracking-[0.18em] text-muted uppercase">{about.story.dateLabel}</span>
            </div>
            <p className="max-w-[640px] text-lg leading-relaxed text-muted md:border-l md:border-line md:pl-14 md:text-xl">
              {about.story.body}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
