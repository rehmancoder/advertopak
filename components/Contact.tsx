"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type FormEvent } from "react";
import { brand, contact, waLink } from "@/lib/content";
import { ArrowRight, Eyebrow, Reveal, SplitReveal, WhatsAppIcon } from "./ui";

const field =
  "min-h-11 w-full border-0 border-b border-white/30 bg-transparent py-2.5 text-[17px] text-white placeholder:text-white/40 outline-none transition-colors focus:border-brand";
const lbl = "text-xs uppercase tracking-[0.1em] text-white/65";

/**
 * The form has no backend: on submit it opens WhatsApp with the enquiry
 * pre-filled, so leads land straight in Adverto's WhatsApp. To send by email
 * instead, post `data` to an API route or a form service (Formspree, Resend…).
 */
export function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [service, setService] = useState<string>(contact.serviceOptions[0]);

  // "Let's Talk" on a service card pre-selects that service here
  useEffect(() => {
    const onSelect = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      if (contact.serviceOptions.includes(name)) setService(name);
    };
    window.addEventListener("adverto:select-service", onSelect);
    return () => window.removeEventListener("adverto:select-service", onSelect);
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!data.name?.trim() || (!data.phone?.trim() && !data.email?.trim())) {
      setError("Please add your name and a phone number or email.");
      return;
    }
    setError("");
    const text = [
      "New enquiry from advertopakistan.com",
      `Name: ${data.name}`,
      data.company && `Company: ${data.company}`,
      data.email && `Email: ${data.email}`,
      data.phone && `Phone: ${data.phone}`,
      `Service: ${data.service}`,
      data.message && `Message: ${data.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <section id="contact" className="px-3 pb-3 md:px-4 md:pb-4">
      <div className="relative overflow-hidden rounded-[32px] bg-ink py-20 text-white md:py-28">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 opacity-20 lg:block" aria-hidden="true">
          <Image src={contact.image} alt="" fill sizes="50vw" className="object-cover grayscale" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink to-ink/30" />
        </div>

        <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-8">
            <Reveal><Eyebrow tone="light">Contact</Eyebrow></Reveal>
            <SplitReveal
              className="text-[clamp(3rem,6vw,6rem)] leading-[0.95] font-semibold tracking-[-0.05em]"
              text="Let's build your"
              accent="next event."
            />
            <Reveal delay={0.1}>
              <p className="max-w-[460px] text-lg leading-relaxed text-white/70">
                Tell us what you&apos;re planning. We usually reply within a day on WhatsApp or email.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <a href={waLink("Hi Adverto, I'd like to discuss an event.")} className="btn bg-brand text-white hover:bg-brand-dark">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </Reveal>
            <Reveal delay={0.2}>
              <dl className="grid grid-cols-2 gap-7 border-t border-white/15 pt-8">
                <div className="flex flex-col gap-1.5">
                  <dt className={lbl}>Cell</dt>
                  <dd><a href={brand.cellHref} className="text-white/85 hover:text-brand">{brand.cell}</a></dd>
                </div>
                <div className="flex flex-col gap-1.5">
                  <dt className={lbl}>Landline</dt>
                  <dd><a href={brand.landlineHref} className="text-white/85 hover:text-brand">{brand.landline}</a></dd>
                </div>
                <div className="col-span-2 flex flex-col gap-1.5">
                  <dt className={lbl}>Location</dt>
                  <dd>
                    <a href={brand.mapUrl} target="_blank" rel="noopener noreferrer" className="leading-relaxed text-white/85 hover:text-brand">
                      {brand.address}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              aria-label="Project enquiry"
              className="flex flex-col gap-7 rounded-[28px] bg-white/[0.04] p-7 ring-1 ring-white/10 backdrop-blur-md md:p-10"
              noValidate
            >
              <div className="grid gap-7 sm:grid-cols-2">
                <label className="flex flex-col gap-2"><span className={lbl}>Name *</span><input name="name" className={field} placeholder="Your name" autoComplete="name" /></label>
                <label className="flex flex-col gap-2"><span className={lbl}>Company</span><input name="company" className={field} placeholder="Brand or company" autoComplete="organization" /></label>
                <label className="flex flex-col gap-2"><span className={lbl}>Email</span><input name="email" type="email" className={field} placeholder="you@company.com" autoComplete="email" /></label>
                <label className="flex flex-col gap-2"><span className={lbl}>Phone</span><input name="phone" type="tel" className={field} placeholder="+92" autoComplete="tel" /></label>
              </div>
              <label className="flex flex-col gap-2">
                <span className={lbl}>Service</span>
                <select name="service" className={`${field} [&>option]:text-ink`} value={service} onChange={(e) => setService(e.target.value)}>
                  {contact.serviceOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label className="flex flex-col gap-2">
                <span className={lbl}>Message</span>
                <textarea name="message" rows={4} className={`${field} resize-none`} placeholder="Event type, date, city, expected guests…" />
              </label>

              <AnimatePresence mode="wait">
                {error && (
                  <motion.p key="err" role="alert" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-[#ff8a8f]">
                    {error}
                  </motion.p>
                )}
                {sent && !error && (
                  <motion.p key="ok" role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-white/80">
                    Thanks! WhatsApp has opened with your enquiry. Just press send.
                  </motion.p>
                )}
              </AnimatePresence>

              <button type="submit" className="btn self-start bg-white text-ink hover:bg-brand hover:text-white">
                Send message <ArrowRight />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
