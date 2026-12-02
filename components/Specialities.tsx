"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { specialities } from "@/lib/content";
import { ArrowRight, Eyebrow, Reveal, SplitReveal } from "./ui";

const ease = [0.2, 0.7, 0.2, 1] as const;

function useIsDesktop() {
  const [desktop, setDesktop] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

/**
 * Expanding panels: hover (desktop) or tap (mobile) a speciality to open it.
 */
export function Specialities() {
  const [active, setActive] = useState(0);
  const desktop = useIsDesktop();

  return (
    <section id="specialities" className="pt-24 pb-12 md:pt-32 md:pb-16">
      <div className="container-x flex flex-col gap-12 md:gap-14">
        <div className="grid items-end gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-6">
            <Reveal><Eyebrow>Our Specialities</Eyebrow></Reveal>
            <SplitReveal className="h-section" text="Three formats we've" accent="mastered." />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[480px] text-lg leading-relaxed text-muted md:justify-self-end">
              We stage all kinds of events, but these are the ones brands keep coming back to us for.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="flex flex-col gap-3 md:h-[600px] md:flex-row">
            {specialities.map((s, i) => {
              const on = i === active;
              return (
                <motion.article
                  key={s.title}
                  onMouseEnter={() => desktop && setActive(i)}
                  onClick={() => setActive(i)}
                  animate={desktop ? { flexGrow: on ? 3.2 : 1 } : { height: on ? 540 : 112 }}
                  transition={{ duration: 0.7, ease }}
                  className={`group relative min-w-0 shrink-0 overflow-hidden md:shrink md:basis-0 rounded-[24px] bg-ink-2 text-white shadow-[0_24px_60px_-30px_rgba(18,13,12,0.45)] ${on ? "" : "cursor-pointer"}`}
                  style={desktop ? { flexBasis: 0 } : undefined}
                >
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 70vw, 100vw"
                    style={s.imagePosition ? { objectPosition: s.imagePosition } : undefined}
                    className={`object-cover transition-all duration-[900ms] ${on ? "scale-100" : "scale-110 brightness-[0.55] grayscale"}`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-700 ${
                      s.darkOverlay ? "from-ink via-ink/80 to-ink/25" : "from-ink via-ink/50 to-ink/10"
                    } ${on ? "opacity-100" : "opacity-80"}`}
                    aria-hidden="true"
                  />

                  {/* number */}
                  <span className="absolute top-5 left-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-sm font-medium backdrop-blur-md md:top-6 md:left-6">
                    0{i + 1}
                  </span>

                  {/* collapsed title */}
                  <AnimatePresence>
                    {!on && (
                      <motion.span
                        key="collapsed"
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, transition: { delay: 0.3 } }}
                        exit={{ opacity: 0, transition: { duration: 0.15 } }}
                        className="absolute bottom-6 left-5 text-xl font-semibold tracking-[-0.02em] whitespace-nowrap max-md:top-1/2 max-md:bottom-auto max-md:left-20 max-md:right-16 max-md:-translate-y-1/2 max-md:text-lg max-md:leading-tight max-md:whitespace-normal md:left-6 md:origin-bottom-left md:translate-x-6 md:-rotate-90 md:text-2xl"
                      >
                        {s.title}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* expanded content: always in the HTML so search engines read every speciality */}
                  <motion.div
                    inert={!on}
                    initial={false}
                    animate={
                      on
                        ? { opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.6, ease } }
                        : { opacity: 0, y: 24, transition: { duration: 0.15 } }
                    }
                    className={`absolute bottom-0 left-0 flex flex-col gap-4 p-6 md:gap-5 md:p-10 ${
                      on ? "right-0 md:max-w-[640px]" : "w-[min(640px,80vw)]"
                    }`}
                  >
                    <span
                      className={`accent text-xl text-brand md:text-2xl ${
                        s.darkOverlay ? "[text-shadow:0_1px_14px_rgba(0,0,0,0.55)]" : ""
                      }`}
                    >
                      {s.tagline}
                    </span>
                    <h3 className="heading text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1] tracking-[-0.04em]">
                      {s.title}
                    </h3>
                    <p className="max-w-[520px] text-[15px] leading-relaxed text-white/75 md:text-base">{s.desc}</p>
                    <ul className="flex flex-wrap gap-2">
                      {s.points.map((p) => (
                        <li key={p} className="rounded-full bg-white/10 px-3 py-1.5 text-[13px] text-white/90 backdrop-blur-md">
                          {p}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.dispatchEvent(new CustomEvent("adverto:select-service", { detail: "Events" }));
                      }}
                      className="btn mt-1 self-start bg-white text-ink hover:bg-brand hover:text-white"
                    >
                      Let&apos;s Talk <ArrowRight />
                    </a>
                  </motion.div>

                  {/* open hint on collapsed panels */}
                  {!on && (
                    <span className="absolute right-5 bottom-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors group-hover:bg-brand max-md:top-1/2 max-md:bottom-auto max-md:-translate-y-1/2">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={on}
                    aria-label={`Show ${s.title}`}
                    className={`absolute inset-0 ${on ? "pointer-events-none" : ""}`}
                  />
                </motion.article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
