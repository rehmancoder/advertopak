import { testimonials } from "@/lib/content";
import { Eyebrow, Reveal, SplitReveal } from "./ui";

const isDev = process.env.NODE_ENV === "development";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={`h-4 w-4 ${i < rating ? "text-brand" : "text-line"}`}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

export function Testimonials() {
  // Live site: only client-approved reviews. Local dev: placeholders too, tagged "Sample",
  // so the layout can be reviewed without sample text ever reaching the live site.
  const approved = testimonials.filter((t) => t.approved);
  const shown = approved.length > 0 ? approved : isDev ? testimonials : [];
  if (shown.length === 0) return null;

  const loop = Array.from({ length: Math.max(2, Math.ceil(8 / shown.length)) }, () => shown).flat();
  return (
    <section id="testimonials" className="pt-24 pb-12 md:pt-32">
      <div className="container-x mb-12 flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-6">
          <Reveal><Eyebrow>Testimonials</Eyebrow></Reveal>
          <SplitReveal className="h-section" text="What our clients" accent="say about us." />
        </div>
        <Reveal delay={0.1}>
          <p className="max-w-[380px] text-lg leading-relaxed text-muted">
            From corporate events to brand activations, here&apos;s how it felt to work with us.
          </p>
        </Reveal>
      </div>
      <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <li
              key={i}
              aria-hidden={i >= shown.length}
              className="mr-5 flex w-[min(440px,85vw)] shrink-0 flex-col gap-6 rounded-3xl bg-white p-8 ring-1 ring-line ring-inset"
            >
              <div className="flex items-center justify-between gap-3">
                <Stars rating={t.rating} />
                {t.approved ? (
                  <span className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-muted">{t.project}</span>
                ) : (
                  <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold tracking-wide text-brand uppercase">
                    Sample · {t.project}
                  </span>
                )}
              </div>
              <svg viewBox="0 0 24 24" className="h-8 w-8 text-brand" fill="currentColor" aria-hidden="true">
                <path d="M4 18v-5.5C4 8.4 6.2 6 10 5.5v2.6C8.2 8.6 7.3 9.9 7.2 12H10v6H4zm10 0v-5.5C14 8.4 16.2 6 20 5.5v2.6c-1.8.5-2.7 1.8-2.8 3.9H20v6h-6z" />
              </svg>
              <blockquote className="text-lg leading-relaxed tracking-[-0.01em]">{t.quote}</blockquote>
              <div className="mt-auto flex items-center gap-3.5 border-t border-line pt-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink font-semibold text-white">
                  {t.name
                    .split(" ")
                    .map((w) => w.charAt(0))
                    .slice(0, 2)
                    .join("")}
                </span>
                <span className="flex flex-col">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-sm text-muted">{t.role}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
