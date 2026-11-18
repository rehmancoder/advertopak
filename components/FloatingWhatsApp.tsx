"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { waLink } from "@/lib/content";
import { WhatsAppIcon } from "./ui";

/** Floating WhatsApp button that appears after the hero. */
export function FloatingWhatsApp() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 700));

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={waLink("Hi Adverto, I'd like to discuss an event.")}
          aria-label="Chat with Adverto on WhatsApp"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.08 }}
          className="fixed right-5 bottom-5 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white shadow-[0_12px_40px_-8px_rgba(237,28,36,0.6)] md:right-8 md:bottom-8"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-brand opacity-30" aria-hidden="true" />
          <WhatsAppIcon className="relative h-7 w-7" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
