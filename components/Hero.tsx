"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { hero, waLink } from "@/lib/content";
import { ArrowRight } from "./ui";

const ease = [0.2, 0.7, 0.2, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [slide, setSlide] = useState(0);
  const count = hero.slides.length;

  // Fade to the next background photo every few seconds (not for reduced motion).
  useEffect(() => {
    if (count < 2 || reduce) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % count), hero.slideInterval);
    return () => clearInterval(id);
  }, [count, reduce]);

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
        {/* Background photos: full colour with slow zoom, cross-fading from one to the next */}
        <motion.div style={{ y: imgY }} className="absolute inset-0 -top-[10%] h-[120%]">
          <div className="absolute inset-0 animate-kenburns">
            {hero.slides.map((s, i) => (
              <Image
                key={s.src}
                src={s.src}
                alt={i === slide ? s.alt : ""}
                aria-hidden={i !== slide}
                fill
                priority={i === 0}
                sizes="100vw"
                style={s.focus ? { objectPosition: s.focus } : undefined}
                className={`object-cover transition-opacity duration-[1600ms] ease-in-out ${
                  i === slide ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </motion.div>
        {/* Shade for readable text while keeping the photos' colour: darker on the
            left (headline) and at the bottom (intro + buttons), lighter on the right.
            On phones the text spans the full width, so the shade is even instead. */}
        <div className="absolute inset-0 bg-ink/60 md:hidden" aria-hidden="true" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-ink/85 via-ink/45 to-ink/5 md:block" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/40" aria-hidden="true" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="relative flex flex-wrap items-center justify-between gap-4"
        >
          <p className="eyebrow bg-white/10 tracking-[0.14em] text-white uppercase backdrop-blur">
            <span className="h-2 w-2 shrink-0 animate-blink rounded-full bg-brand" aria-hidden="true" />
            {hero.badge}
          </p>
          <span className="hidden text-xs uppercase tracking-[0.18em] text-white/85 [text-shadow:0_1px_10px_rgba(0,0,0,0.7)] md:block">
            Pakistan&apos;s one-roof event partner
          </span>
        </motion.div>

        <motion.div style={{ y: textY }} className="relative flex flex-col gap-10">
          {/* the page's main heading (H1) */}
          <h1 className="heading text-[clamp(2.4rem,7.2vw,7.2rem)] leading-[0.95] tracking-[-0.045em] [text-shadow:0_2px_30px_rgba(0,0,0,0.45)]">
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
          </h1>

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
