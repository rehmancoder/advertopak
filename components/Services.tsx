"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { services } from "@/lib/content";
import { ArrowRight, Eyebrow, Reveal, SplitReveal } from "./ui";

const GAP = 48;
const ease = [0.2, 0.7, 0.2, 1] as const;

/** Tells the contact form which service to pre-select, then scrolls to it. */
function talkAbout(service: string) {
  window.dispatchEvent(new CustomEvent("adverto:select-service", { detail: service }));
}

export function Services() {
  const [active, setActive] = useState(0);
  const [cardW, setCardW] = useState(760);
  const [viewW, setViewW] = useState(1440);
  const viewport = useRef<HTMLDivElement>(null);
  const count = services.length;

  const go = useCallback((i: number) => setActive(((i % count) + count) % count), [count]);

  // card width follows the viewport: big centred card with neighbours peeking in
  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      setViewW(w);
      setCardW(Math.min(780, Math.round(w * (w < 768 ? 0.86 : 0.56))));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const gap = viewW < 768 ? 16 : GAP;
  const x = viewW / 2 - cardW / 2 - active * (cardW + gap);

  function onTabKey(e: KeyboardEvent) {
    if (e.key === "ArrowRight") go(active + 1);
    if (e.key === "ArrowLeft") go(active - 1);
  }

  // keep the active tab visible when the tab bar scrolls (mobile)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    // scroll only the tab bar sideways (never the page)
    const tab = tabRefs.current[active];
    const bar = tab?.parentElement;
    if (!tab || !bar || bar.scrollWidth <= bar.clientWidth) return;
    bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <section id="services" className="px-3 md:px-4">
      <div className="overflow-hidden rounded-[32px] bg-ink py-20 text-white md:py-28">
        {/* Heading */}
        <div className="container-x flex flex-col items-center gap-6 text-center">
          <Reveal><Eyebrow tone="light">What We Do</Eyebrow></Reveal>
          <SplitReveal className="h-section max-w-[900px] text-center" text="Everything your event needs," accent="under one roof." />
          <Reveal delay={0.1}>
            <p className="max-w-[560px] text-lg leading-relaxed text-white/65">
              Six disciplines, one accountable team and one number to call.
            </p>
          </Reveal>
        </div>

        {/* Tabs */}
        <Reveal delay={0.15} className="container-x mt-10 flex justify-center md:mt-12">
          <div
            role="tablist"
            aria-label="Services"
            onKeyDown={onTabKey}
            className="relative flex max-w-full gap-1 overflow-x-auto rounded-full bg-white/[0.07] p-1.5 ring-1 ring-white/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {services.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.name}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`svc-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`svc-card-${i}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => go(i)}
                  className={`relative min-h-11 shrink-0 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors md:px-5 md:text-[15px] ${
                    on ? "text-ink" : "text-white/75 hover:text-white"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="svc-tab-pill"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative">{s.tab}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Carousel */}
        <div ref={viewport} className="relative mt-12 md:mt-14" aria-roledescription="carousel">
          <motion.ul
            className="flex cursor-grab items-stretch active:cursor-grabbing"
            style={{ gap }}
            animate={{ x }}
            transition={{ duration: 0.8, ease }}
            drag="x"
            dragElastic={0.18}
            dragMomentum={false}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80 || info.velocity.x < -400) go(active + 1);
              else if (info.offset.x > 80 || info.velocity.x > 400) go(active - 1);
            }}
          >
            {services.map((s, i) => {
              const on = i === active;
              return (
                <motion.li
                  key={s.name}
                  id={`svc-card-${i}`}
                  role="tabpanel"
                  aria-labelledby={`svc-tab-${i}`}
                  aria-hidden={!on}
                  onClick={() => !on && go(i)}
                  animate={{ opacity: on ? 1 : 0.32, scale: on ? 1 : 0.94 }}
                  transition={{ duration: 0.6, ease }}
                  style={{ width: cardW }}
                  className={`shrink-0 rounded-[28px] bg-ink-2 p-2.5 ring-1 ring-white/10 ${on ? "" : "cursor-pointer"}`}
                >
                  <div className="grid h-full grid-rows-[auto_1fr] gap-2.5 md:grid-cols-[1fr_1.05fr] md:grid-rows-none">
                    <div className="relative h-[300px] overflow-hidden rounded-[22px] md:h-auto md:min-h-[440px]">
                      <Image
                        src={s.image}
                        alt={s.alt}
                        fill
                        draggable={false}
                        sizes="(min-width: 768px) 400px, 86vw"
                        className={`pointer-events-none object-cover transition-transform duration-[1200ms] ${on ? "scale-100" : "scale-110"}`}
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-ink/60 px-3 py-1.5 text-xs font-medium tracking-wider text-white backdrop-blur-md">
                        0{i + 1} / 0{count}
                      </span>
                    </div>

                    <div className="flex flex-col gap-4 px-3 pt-3 pb-3 md:gap-5 md:p-7">
                      <div className="flex flex-col gap-1.5 md:gap-2.5">
                        <h3 className="heading text-[1.6rem] leading-[1.05] tracking-[-0.03em] md:text-[clamp(1.7rem,2.5vw,2.3rem)]">
                          {s.name}
                        </h3>
                        <p className="text-[17px] leading-snug font-medium text-white md:text-xl">{s.tagline}</p>
                      </div>
                      <p className="text-[15px] leading-relaxed text-white/70 md:text-base">{s.desc}</p>
                      <ul className="flex flex-wrap gap-1.5 md:gap-2">
                        {s.items.map((it) => (
                          <li
                            key={it}
                            className="rounded-full px-2.5 py-1 text-xs text-white/85 ring-1 ring-white/20 md:px-3 md:py-1.5 md:text-[13px]"
                          >
                            {it}
                          </li>
                        ))}
                      </ul>
                      <a
                        href="#contact"
                        tabIndex={on ? 0 : -1}
                        onClick={() => talkAbout(s.name)}
                        className="btn mt-auto self-start bg-white text-ink hover:bg-brand hover:text-white"
                      >
                        Let&apos;s Talk <ArrowRight />
                      </a>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>

        {/* Arrows */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Previous service"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
          </button>
          <span className="min-w-16 text-center text-sm tabular-nums text-white/60" aria-live="polite">
            0{active + 1} / 0{count}
          </span>
          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label="Next service"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
