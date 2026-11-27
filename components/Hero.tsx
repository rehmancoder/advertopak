"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { hero, waLink } from "@/lib/content";
import { ArrowRight } from "./ui";

const ease = [0.2, 0.7, 0.2, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const radius = useTransform(scrollYProgress, [0, 1], [32, 64]);

  return (
    <section id="top" ref={ref} className="px-3 pt-[92px] md:px-4">
      <motion.div
        style={{ borderRadius: radius }}
        className="relative flex min-h-[calc(100svh-104px)] flex-col justify-between overflow-hidden bg-ink p-6 text-white md:min-h-[820px] md:p-12"
      >
        {/* Background photo: grayscale with slow zoom; swap for a showreel <video> when available */}
        <motion.div style={{ y: imgY }} className="absolute inset-0 -top-[10%] h-[120%]">
          <div className="absolute inset-0 animate-kenburns">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover grayscale"
            />
          </div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" aria-hidden="true" />
        <div className="absolute inset-0 bg-brand/10 mix-blend-multiply" aria-hidden="true" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="relative flex flex-wrap items-center justify-between gap-4"
        >
          {/* the page's H1: carries the main search phrase, shown as the top pill */}
          <h1 className="eyebrow bg-white/10 text-white backdrop-blur">
            <span className="h-2 w-2 shrink-0 animate-blink rounded-full bg-brand" aria-hidden="true" />
            {hero.h1}
          </h1>
          <span className="hidden text-xs uppercase tracking-[0.18em] text-white/70 md:block">
            Pakistan&apos;s one-roof event partner
          </span>
        </motion.div>

        <motion.div style={{ y: textY }} className="relative flex flex-col gap-10">
          <p className="text-[clamp(2.6rem,8vw,8rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
            {hero.headline.map((l, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.35 + i * 0.12, ease }}
                >
                  {l.text}
                  {l.accent && <span className="accent text-brand">{l.accent}</span>}
                </motion.span>
              </span>
            ))}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease }}
            className="flex flex-wrap items-end justify-between gap-8"
          >
            <div className="flex max-w-[540px] flex-col gap-6">
              <p className="text-lg leading-relaxed text-white/80">{hero.intro}</p>
              <div className="flex flex-wrap gap-3">
                <a href={waLink("Hi Adverto, I'd like to discuss an event.")} className="btn bg-brand text-white hover:bg-brand-dark">
                  Start a project on WhatsApp <ArrowRight />
                </a>
                <a href="#work" className="btn text-white ring-1 ring-white/40 ring-inset hover:bg-white hover:text-ink">
                  See our work
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
