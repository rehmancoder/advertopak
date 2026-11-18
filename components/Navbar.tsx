"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { brand, nav, waLink } from "@/lib/content";
import { Logo } from "./Logo";
import { ArrowUpRight, WhatsAppIcon } from "./ui";

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 20);
    setHidden(y > prev && y > 400 && !open);
  });

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? "bg-paper/85 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="container-x flex h-[84px] items-center justify-between gap-6">
          <a href="#top" aria-label="Adverto Pakistan, back to top" className="relative z-10 flex items-center">
            <Logo className="h-12 w-auto md:h-[60px]" />
          </a>

          <div className="flex items-center gap-2 lg:gap-10">
            <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="group relative text-[15px] font-medium text-ink"
                >
                  {n.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>
            <a href="#contact" className="btn hidden min-h-[46px] bg-ink px-5 text-sm text-white hover:bg-brand sm:inline-flex">
              Let&apos;s Talk <ArrowUpRight />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path d="M4 8h16M4 16h16" />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 95% 4%)" }}
            animate={{ clipPath: "circle(150% at 95% 4%)" }}
            exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-ink text-white"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="container-x flex h-[84px] items-center justify-between">
              <Logo onDark className="h-12 w-auto" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center gap-2">
              {[...nav, { label: "Contact", href: "#contact" }].map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06 }}
                  className="text-[clamp(2.6rem,11vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] hover:text-brand"
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="container-x flex flex-wrap items-center justify-between gap-4 pb-10 text-white/70">
              <a href={waLink()} className="btn bg-brand text-white">
                <WhatsAppIcon /> WhatsApp us
              </a>
              <a href={brand.cellHref} className="text-sm">{brand.cell}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
