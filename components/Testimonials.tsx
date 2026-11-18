import { testimonials } from "@/lib/content";
import { Eyebrow, Reveal, SplitReveal } from "./ui";

export function Testimonials() {
  // only quotes the client has signed off are shown (see lib/content.ts)
  const live = testimonials.filter((t) => t.approved);
  if (live.length === 0) return null;
  const loop = Array.from({ length: Math.max(2, Math.ceil(8 / live.length)) }, () => live).flat();
  return (
    <section id="testimonials" className="pt-24 pb-12 md:pt-32">
      <div className="container-x mb-12 flex flex-col gap-6">
        <Reveal><Eyebrow>Testimonials</Eyebrow></Reveal>
        <SplitReveal className="h-section" text="Trusted by brands that" accent="can't afford a miss." />
      </div>
      <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <li
              key={i}
              aria-hidden={i >= live.length}
              className="mr-5 flex w-[min(440px,85vw)] shrink-0 flex-col gap-7 rounded-3xl bg-white p-8"
            >
              <svg viewBox="0 0 24 24" className="h-9 w-9 text-brand" fill="currentColor" aria-hidden="true">
                <path d="M4 18v-5.5C4 8.4 6.2 6 10 5.5v2.6C8.2 8.6 7.3 9.9 7.2 12H10v6H4zm10 0v-5.5C14 8.4 16.2 6 20 5.5v2.6c-1.8.5-2.7 1.8-2.8 3.9H20v6h-6z" />
              </svg>
              <blockquote className="text-xl leading-snug tracking-[-0.01em]">{t.quote}</blockquote>
              <div className="mt-auto flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-semibold text-white">{t.name.charAt(0)}</span>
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
