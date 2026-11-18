"use client";

import Image from "next/image";
import { animate, AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { brand } from "@/lib/content";

/**
 * Opening "show" for the site, built around what Adverto does:
 * an event goes Concept → Design → Print → Build → Showtime,
 * a spotlight sweeps the stage, and the curtain rises on the page.
 *
 * Plays once per browser session (an inline script in app/layout.tsx adds
 * `intro-seen` to <html> on repeat visits and for reduced-motion users, so
 * the overlay is hidden before the first paint).
 */
const STEPS = ["Concept", "Design", "Print", "Build", "Showtime."];
const DURATION = 2.4; // seconds for the count to reach 100
export const INTRO_EVENT = "adverto:intro-done";
const KEY = "adverto-intro-seen";

export function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("intro-seen")) {
      const t = setTimeout(() => setShow(false), 0);
      return () => clearTimeout(t);
    }

    root.style.overflow = "hidden";
    const controls = animate(0, 100, {
      duration: DURATION,
      ease: [0.45, 0, 0.2, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setTimeout(() => {
          setShow(false);
          root.style.overflow = "";
          root.classList.add("intro-seen");
          try {
            sessionStorage.setItem(KEY, "1");
          } catch {}
          window.dispatchEvent(new Event(INTRO_EVENT));
        }, 350);
      },
    });
    return () => {
      controls.stop();
      root.style.overflow = "";
    };
  }, []);

  const step = Math.min(STEPS.length - 1, Math.floor((count / 100) * STEPS.length));
  const last = step === STEPS.length - 1;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          id="preloader"
          key="preloader"
          className="fixed inset-0 z-[100]"
          exit={{ pointerEvents: "none" }}
          aria-live="polite"
          aria-label="Loading Adverto Pakistan"
          role="status"
        >
          {/* red curtain: rises just behind the black one */}
          <motion.div
            className="absolute inset-0 bg-brand"
            exit={{ y: "-100%", transition: { duration: 0.9, delay: 0.12, ease: [0.76, 0, 0.24, 1] } }}
          />

          {/* black stage */}
          <motion.div
            className="absolute inset-0 overflow-hidden bg-ink text-white"
            exit={{ y: "-100%", transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] } }}
          >
            {/* sweeping spotlight */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 h-[120vh] w-[70vh] -translate-y-1/2 rounded-full"
              style={{ background: "radial-gradient(closest-side, rgba(255,255,255,0.10), rgba(255,255,255,0))" }}
              initial={{ left: "-40%" }}
              animate={{ left: ["-40%", "70%", "25%"] }}
              transition={{ duration: DURATION + 0.3, ease: "easeInOut", times: [0, 0.6, 1] }}
            />
            {/* stage floor line */}
            <div className="absolute inset-x-0 bottom-[22%] h-px bg-white/10" aria-hidden="true" />

            <div className="relative flex h-full flex-col items-center justify-center gap-8 px-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.85, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <Image src={brand.logoWhite} alt="" width={755} height={439} priority className="h-24 w-auto md:h-32" />
              </motion.div>

              {/* what goes into every event */}
              <div className="h-14 overflow-hidden text-center md:h-[76px]" aria-hidden="true">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={step}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
                    className={`block text-4xl leading-[1.2] font-semibold tracking-[-0.04em] md:text-6xl ${
                      last ? "accent text-brand" : "text-white"
                    }`}
                  >
                    {STEPS[step]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* footer of the loader */}
            <div className="absolute inset-x-0 bottom-0 px-6 pb-8 md:px-10 md:pb-10">
              <div className="mb-5 flex items-end justify-between gap-6">
                <span className="text-xs tracking-[0.18em] text-white/50 uppercase">
                  Events · Branding · Production
                  <br />
                  Lahore, since {brand.founded}
                </span>
                <span className="text-[clamp(3.5rem,10vw,8rem)] leading-none font-light tracking-[-0.06em] tabular-nums">
                  {String(count).padStart(3, "0")}
                  <span className="text-brand">%</span>
                </span>
              </div>
              <div className="h-[2px] w-full overflow-hidden bg-white/10">
                <div className="h-full origin-left bg-brand" style={{ transform: `scaleX(${count / 100})` }} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
