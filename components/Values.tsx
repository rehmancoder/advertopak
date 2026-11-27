import { values, valuesIntro } from "@/lib/content";
import { Eyebrow, Reveal, SplitReveal } from "./ui";

const icons: Record<(typeof values)[number]["icon"], React.ReactNode> = {
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M15 14.6c2.8-.3 5.3 1.4 6.2 4.9" />
    </>
  ),
  print: (
    <>
      <path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2" />
      <path d="M6 14h12v7H6z" />
    </>
  ),
  star: <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" />,
};

export function Values() {
  return (
    <section id="why" className="pt-24 pb-12 md:pt-32 md:pb-16">
      <div className="container-x flex flex-col gap-14">
        <div className="flex max-w-[920px] flex-col gap-6">
          <Reveal><Eyebrow>{valuesIntro.eyebrow}</Eyebrow></Reveal>
          <SplitReveal className="h-section" text={valuesIntro.heading.text} accent={valuesIntro.heading.accent} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1} className="h-full">
              <article className="group flex h-full min-h-[320px] flex-col gap-5 rounded-3xl bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:bg-ink hover:text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium opacity-60">0{i + 1}</span>
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-paper text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                      {icons[v.icon]}
                    </svg>
                  </span>
                </div>
                <h3 className="mt-auto text-2xl leading-tight font-semibold tracking-[-0.03em]">{v.title}</h3>
                <p className="text-[15px] leading-relaxed opacity-75">{v.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
