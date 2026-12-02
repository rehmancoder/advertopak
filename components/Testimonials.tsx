import { testimonials } from "@/lib/content";
import { Eyebrow, Reveal, SplitReveal } from "./ui";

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
  const shown = testimonials.filter((t) => t.approved);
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
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-brand" fill="currentColor" aria-hidden="true">
                  <path d="M4 18v-5.5C4 8.4 6.2 6 10 5.5v2.6C8.2 8.6 7.3 9.9 7.2 12H10v6H4zm10 0v-5.5C14 8.4 16.2 6 20 5.5v2.6c-1.8.5-2.7 1.8-2.8 3.9H20v6h-6z" />
                </svg>
              </div>
              <blockquote className="text-lg leading-relaxed tracking-[-0.01em]">{t.quote}</blockquote>
              <div className="mt-auto flex items-center gap-4 border-t border-line pt-6">
                <span className="flex h-14 w-24 shrink-0 items-center justify-center rounded-2xl bg-white px-3 py-2 ring-1 ring-line">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.logo} alt="" loading="lazy" draggable={false} className="h-full w-full object-contain" />
                </span>
                <span className="text-lg font-semibold tracking-[-0.01em]">{t.name}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
