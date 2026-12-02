import { brand, nav, waLink } from "@/lib/content";
import { Logo } from "./Logo";

const label = "text-xs font-medium uppercase tracking-[0.12em] text-brand";
const link = "text-white/70 transition-colors hover:text-brand";

/** Dark footer that continues the Contact section above it, split by a red line. */
export function Footer() {
  const year = 2026;
  return (
    <footer className="px-3 pb-3 md:px-4 md:pb-4">
      {/* extra bottom space on phones keeps the floating WhatsApp button clear of the links */}
      <div className="relative overflow-hidden rounded-b-[32px] bg-ink pt-16 pb-24 text-white md:pt-20 md:pb-8">
        {/* red separator between the Contact section and the footer */}
        <div className="absolute inset-x-0 top-0 h-1.5 bg-brand" aria-hidden="true" />

        <div className="container-x relative flex flex-col gap-14">
          <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
            <div className="flex flex-col items-start gap-6">
              <Logo onDark className="h-20 w-auto" />
              <p className="max-w-[380px] text-lg leading-relaxed text-white/60">
                Strategic events, branding and production from Lahore, for brands across Pakistan.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <span className={label}>Explore</span>
              {nav.map((n) => (
                <a key={n.href} href={n.href} className={link}>{n.label}</a>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className={label}>Connect</span>
              {brand.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                  {s.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className={label}>Talk</span>
              <a href={waLink()} className={link}>WhatsApp</a>
              <a href={brand.cellHref} className={link}>{brand.cell}</a>
              <a href={brand.landlineHref} className={link}>{brand.landline}</a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/50 md:pr-20">
            <span>
              © {year} Adverto Pakistan. All rights reserved. Designed &amp; Developed by{" "}
              <a
                href="https://natrixcoders.com/"
                target="_blank"
                rel="noopener"
                className="text-white/75 underline-offset-4 transition-colors hover:text-brand hover:underline"
              >
                Natrix Coders
              </a>
            </span>
            <a href="#top" className="transition-colors hover:text-brand">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
