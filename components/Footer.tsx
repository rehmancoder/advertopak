import { brand, nav, waLink } from "@/lib/content";
import { Logo } from "./Logo";

export function Footer() {
  const year = 2026;
  return (
    <footer className="px-3 pb-3 md:px-4 md:pb-4">
      <div className="overflow-hidden rounded-[32px] bg-ink pt-16 pb-8 text-white md:pt-20">
        <div className="container-x flex flex-col gap-14">
          <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
            <div className="flex flex-col items-start gap-6">
              <Logo onDark className="h-20 w-auto" />
              <p className="max-w-[380px] text-lg leading-relaxed text-white/70">
                Strategic events, branding and production from Lahore, for brands across Pakistan.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.12em] text-white/50">Explore</span>
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="text-white/75 transition-colors hover:text-brand">{n.label}</a>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.12em] text-white/50">Connect</span>
              {brand.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/75 transition-colors hover:text-brand">
                  {s.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.12em] text-white/50">Talk</span>
              <a href={waLink()} className="text-white/75 transition-colors hover:text-brand">WhatsApp</a>
              <a href={brand.cellHref} className="text-white/75 transition-colors hover:text-brand">{brand.cell}</a>
              <a href={brand.landlineHref} className="text-white/75 transition-colors hover:text-brand">{brand.landline}</a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/55">
            <span>© {year} Adverto Pakistan. All rights reserved.</span>
            <span>Adverto Pakistan® · Since {brand.founded}</span>
            <a href="#top" className="transition-colors hover:text-brand">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
