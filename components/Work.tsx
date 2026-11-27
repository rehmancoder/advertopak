"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { categories, work, type CategoryId } from "@/lib/content";
import { ArrowRight, Eyebrow, Reveal, SplitReveal } from "./ui";

const PAGE = 3;
const ease = [0.2, 0.7, 0.2, 1] as const;
const label = Object.fromEntries(categories.map((c) => [c.id, c.label])) as Record<CategoryId, string>;
type Project = (typeof work)[number];

/** Pause / resume Lenis smooth scrolling and lock the page while a pop-up is open. */
function lockScroll(lock: boolean) {
  const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
  if (lock) lenis?.stop();
  else lenis?.start();
  document.documentElement.style.overflow = lock ? "hidden" : "";
}

function Gallery({ project, onClose }: { project: Project; onClose: () => void }) {
  const [i, setI] = useState(0);
  const n = project.images.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (n > 1 && e.key === "ArrowRight") go(1);
      if (n > 1 && e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [go, n, onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.client}: ${project.project}`}
      data-lenis-prevent
    >
      <motion.button
        type="button"
        aria-label="Close gallery"
        onClick={onClose}
        className="absolute inset-0 cursor-zoom-out bg-ink/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      />

      <motion.div
        layoutId={`work-card-${project.client}`}
        transition={{ duration: 0.6, ease }}
        className="relative flex max-h-full w-full max-w-[1100px] flex-col overflow-hidden rounded-[28px] bg-ink text-white"
      >
        {/* main image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-2 md:aspect-[16/9]">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={project.images[i]}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              <Image
                src={project.images[i]}
                alt={`${project.client} ${project.project}, photo ${i + 1} of ${n}`}
                fill
                sizes="(min-width: 1100px) 1100px, 100vw"
                className="object-cover"
                priority
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-brand hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          {n > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous photo"
                className="absolute top-1/2 left-4 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 text-white backdrop-blur-md transition-colors hover:bg-brand"
              >
                <ArrowRight className="h-4 w-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next photo"
                className="absolute top-1/2 right-4 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 text-white backdrop-blur-md transition-colors hover:bg-brand"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="absolute bottom-4 left-4 z-10 rounded-full bg-ink/60 px-3 py-1.5 text-xs tabular-nums backdrop-blur-md">
                {i + 1} / {n}
              </span>
            </>
          )}
        </div>

        {/* details + thumbnails */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.4 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          className="flex flex-col gap-5 p-5 md:flex-row md:items-center md:justify-between md:p-7"
        >
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-wider text-white/55 uppercase">{label[project.category]}</span>
            <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{project.client}</h3>
            <p className="text-white/70">{project.project}</p>
          </div>

          {n > 1 && (
            <div className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
              {project.images.map((src, t) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setI(t)}
                  aria-label={`Show photo ${t + 1}`}
                  aria-current={t === i}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition-all ${
                    t === i ? "ring-2 ring-brand" : "opacity-50 hover:opacity-100"
                  }`}
                >
                  <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}

          <a
            href="#contact"
            onClick={onClose}
            className="btn shrink-0 self-start bg-brand text-white hover:bg-brand-dark md:self-auto"
          >
            Let&apos;s plan yours <ArrowRight />
          </a>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Work() {
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const visible = work.slice(0, shown);
  const hasMore = shown < work.length;

  return (
    <section id="work" className="px-3 pb-3 md:px-4 md:pb-4">
      <div className="rounded-[32px] bg-white py-20 ring-1 ring-line ring-inset md:py-28">
        <div className="container-x flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex flex-col gap-6">
              <Reveal><Eyebrow>Selected Work</Eyebrow></Reveal>
              <SplitReveal className="h-section" text="Proof," accent="not promises." />
            </div>
            <Reveal delay={0.1}>
              <p className="max-w-[420px] text-lg leading-relaxed text-muted">
                A few of the moments we&apos;ve staged for Pakistan&apos;s leading brands. Tap any project to see the photos.
              </p>
            </Reveal>
          </div>
  
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence initial={false}>
              {visible.map((w, i) => (
                <motion.li
                  key={w.client}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, delay: (i % PAGE) * 0.1, ease }}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(w)}
                    className="group flex w-full flex-col gap-5 text-left"
                    aria-label={`Open ${w.client}: ${w.project} gallery`}
                    aria-haspopup="dialog"
                  >
                    <motion.div
                      layoutId={`work-card-${w.client}`}
                      transition={{ duration: 0.6, ease }}
                      className="relative h-[380px] w-full overflow-hidden rounded-3xl bg-ink md:h-[440px]"
                    >
                      <Image
                        src={w.images[0]}
                        alt={`${w.client} ${w.project} event by Adverto Pakistan`}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" aria-hidden="true" />
                      <span className="absolute top-5 left-5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium tracking-wider text-white uppercase backdrop-blur-md">
                        {label[w.category]}
                      </span>
                      <span className="absolute right-5 bottom-5 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink opacity-0 transition-all duration-500 group-hover:opacity-100 max-md:opacity-100">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                        {w.images.length > 1 ? `${w.images.length} photos` : "View"}
                      </span>
                    </motion.div>
                    <div className="flex w-full items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-2xl font-semibold tracking-[-0.03em]">{w.client}</span>
                        <span className="text-[15px] text-muted">{w.project}</span>
                      </div>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-ink transition-all duration-300 group-hover:-rotate-45 group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
                        <ArrowRight />
                      </span>
                    </div>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
  
          {hasMore && (
            <div className="flex justify-center">
              <motion.button
                type="button"
                layout
                onClick={() => setShown((s) => Math.min(s + PAGE, work.length))}
                className="btn bg-ink text-white hover:bg-brand"
              >
                View More
                <span className="text-white/60 tabular-nums">
                  ({shown}/{work.length})
                </span>
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </motion.button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>{open && <Gallery key={open.client} project={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
