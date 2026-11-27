import { afterSales, waLink } from "@/lib/content";
import { ArrowRight, Eyebrow, Reveal, SplitReveal } from "./ui";

const icons: Record<(typeof afterSales.items)[number]["icon"], React.ReactNode> = {
  wrench: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" />
      <path d="M4 3v5h5" />
      <path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" />
      <path d="M20 21v-5h-5" />
    </>
  ),
  contact: (
    <>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" />
      <path d="M19 19c0 1.5-1.5 2.5-4 2.5h-2" />
    </>
  ),
  network: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
};

/** After-sales support: what happens once the event or install is delivered. */
export function AfterSales() {
  return (
    <section id="after-sales" className="px-3 md:px-4">
      <div className="relative overflow-hidden rounded-[32px] bg-ink py-20 text-white md:py-28">
        {/* soft red glow + "response radius" rings */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--color-brand)_28%,transparent)_0%,transparent_55%)]"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute top-10 right-10 hidden md:block" aria-hidden="true">
          {[720, 540, 360, 180].map((size) => (
            <span
              key={size}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
              style={{ width: size, height: size }}
            />
          ))}
          <span className="absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand" />
        </div>

        <div className="container-x relative flex flex-col gap-12 md:gap-16">
          <div className="grid items-end gap-8 md:grid-cols-2">
            <div className="flex flex-col gap-6">
              <Reveal><Eyebrow tone="light">{afterSales.eyebrow}</Eyebrow></Reveal>
              <SplitReveal className="h-section" text={afterSales.heading.text} accent={afterSales.heading.accent} />
            </div>
            <Reveal delay={0.1} className="flex flex-col gap-6 md:items-end">
              <p className="max-w-[420px] text-xl leading-relaxed text-white/75 md:text-right">{afterSales.intro}</p>
              <a
                href={waLink("Hi Adverto, I need after-sales support.")}
                className="btn self-start bg-brand text-white hover:bg-brand-dark md:self-auto"
              >
                Talk to our team <ArrowRight />
              </a>
            </Reveal>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {afterSales.items.map((item, i) => (
              <Reveal key={item.title} as="li" delay={i * 0.08} className="h-full">
                <article className="group flex h-full flex-col gap-4 rounded-3xl bg-ink-2 p-7 ring-1 ring-white/10 transition-all duration-500 ring-inset hover:-translate-y-2 hover:ring-brand/60">
                  <div className="flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white transition-colors duration-500 group-hover:bg-white group-hover:text-brand">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-7 w-7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {icons[item.icon]}
                      </svg>
                    </span>
                    <span className="text-sm font-medium text-white/40">0{i + 1}</span>
                  </div>
                  <h3 className="mt-10 text-xl leading-tight font-semibold tracking-[-0.02em]">{item.title}</h3>
                  <p className="text-[15px] leading-relaxed text-white/70">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
