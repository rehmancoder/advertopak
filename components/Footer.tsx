import { brand, nav, waLink } from "@/lib/content";
import { Logo } from "./Logo";

const label = "text-xs font-medium uppercase tracking-[0.12em] text-brand";
const link = "text-ink/75 transition-colors hover:text-brand";

export function Footer() {
  const year = 2026;
  return (
    <footer className="px-3 pb-3 md:px-4 md:pb-4">
      <div className="relative overflow-hidden rounded-[32px] bg-white pt-16 pb-8 text-ink ring-1 ring-line ring-inset md:pt-20">
        {/* red accent line across the top */}
        <div className="absolute inset-x-0 top-0 h-1.5 bg-brand" aria-hidden="true" />

        <div className="container-x relative flex flex-col gap-14">
          <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
            <div className="flex flex-col items-start gap-6">
              <Logo className="h-20 w-auto" />
              <p className="max-w-[380px] text-lg leading-relaxed text-muted">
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

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
            <span>© {year} Adverto Pakistan. All rights reserved.</span>
            <span>Adverto Pakistan® · Since {brand.founded}</span>
            <a href="#top" className="transition-colors hover:text-brand">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
