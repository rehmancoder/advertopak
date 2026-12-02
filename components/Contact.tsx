"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type FormEvent } from "react";
import { brand, contact, waLink } from "@/lib/content";
import { ArrowRight, Eyebrow, Reveal, SplitReveal, WhatsAppIcon } from "./ui";

const field =
  "min-h-11 w-full border-0 border-b border-white/30 bg-transparent py-2.5 text-[17px] text-white placeholder:text-white/40 outline-none transition-colors focus:border-brand";
const lbl = "text-xs uppercase tracking-[0.1em] text-white/65";

/** Builds the WhatsApp message used when Formspree isn't set up, or as a fallback. */
function whatsappText(data: Record<string, string>) {
  return [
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
}

/**
 * Enquiries are emailed through Formspree when `contact.formspreeId` is set.
 * Without an ID, submitting opens WhatsApp with the enquiry pre-filled.
 */
export function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [lastData, setLastData] = useState<Record<string, string> | null>(null);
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

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!data.name?.trim() || (!data.phone?.trim() && !data.email?.trim())) {
      setError("Please add your name and a phone number or email.");
      setLastData(null);
      return;
    }
    setError("");
    setSent(false);

    // No Formspree ID yet: hand the enquiry to WhatsApp instead.
    if (!contact.formspreeId) {
      window.open(waLink(whatsappText(data)), "_blank", "noopener,noreferrer");
      setSent(true);
      return;
    }

    setSending(true);
    setLastData(data);
    try {
      const res = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `New enquiry: ${data.service} (${data.name})`,
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { errors?: { message: string }[] } | null;
        throw new Error(body?.errors?.map((x) => x.message).join(" ") || "Request failed");
      }
      form.reset();
      setService(contact.serviceOptions[0]);
      setSent(true);
    } catch {
      setError("Sorry, your message didn't go through. Please try again, or send it to us on WhatsApp.");
    } finally {
      setSending(false);
    }
  }

  return (
    // No bottom spacing or bottom corners: the footer continues this dark block directly below.
    <section id="contact" className="px-3 md:px-4">
      <div className="relative overflow-hidden rounded-t-[32px] bg-ink py-20 text-white md:py-28">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 opacity-20 lg:block" aria-hidden="true">
          <Image src={contact.image} alt="" fill sizes="50vw" className="object-cover grayscale" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink to-ink/30" />
        </div>

        <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-8">
            <Reveal><Eyebrow tone="light">Contact</Eyebrow></Reveal>
            <SplitReveal
              className="heading text-[clamp(2.6rem,5.4vw,5.4rem)] leading-[1] tracking-[-0.045em]"
              text="Let's create something"
              accent="extraordinary."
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

              {/* Spam trap: hidden from people, bots fill it in and Formspree discards the message */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <AnimatePresence mode="wait">
                {error && (
                  <motion.p key="err" role="alert" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-[#ff8a8f]">
                    {error}
                    {lastData && contact.formspreeId && (
                      <>
                        {" "}
                        <a
                          href={waLink(whatsappText(lastData))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-2 hover:text-white"
                        >
                          Send on WhatsApp
                        </a>
                      </>
                    )}
                  </motion.p>
                )}
                {sent && !error && (
                  <motion.p key="ok" role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-white/80">
                    {contact.formspreeId
                      ? "Thanks! Your message has been sent. We'll get back to you within a day."
                      : "Thanks! WhatsApp has opened with your enquiry. Just press send."}
                  </motion.p>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={sending}
                className="btn self-start bg-white text-ink hover:bg-brand hover:text-white disabled:cursor-wait disabled:opacity-70"
              >
                {sending ? "Sending…" : "Send message"} <ArrowRight />
              </button>
            </form>
          </Reveal>

          {/* Locations: a full-width row under both columns */}
          <Reveal delay={0.1} className="flex flex-col gap-5 lg:col-span-2">
            <h3 className={lbl}>Our Locations</h3>
            <ul className="grid gap-4 md:grid-cols-3">
              {brand.locations.map((loc) => (
                <li key={loc.name}>
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full items-start gap-4 rounded-[20px] bg-white/[0.04] p-6 ring-1 ring-white/10 backdrop-blur-md transition-colors hover:bg-white/[0.07] hover:ring-brand/60"
                  >
                    <PinIcon />
                    <span className="flex flex-col gap-1.5">
                      <span className="font-semibold text-white transition-colors group-hover:text-brand">{loc.name}</span>
                      <span className="text-[15px] leading-relaxed text-white/65">{loc.address}</span>
                    </span>
                    <ArrowRight className="mt-1 ml-auto h-4 w-4 shrink-0 -rotate-45 text-white/40 transition-colors group-hover:text-brand" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-5 w-5 shrink-0 text-brand"
      aria-hidden="true"
    >
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}
