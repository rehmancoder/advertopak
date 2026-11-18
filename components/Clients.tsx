"use client";

import { useEffect, useRef, useState } from "react";
import { clients, logoSize } from "@/lib/content";
import { Reveal } from "./ui";

type Client = (typeof clients)[number];

/**
 * One client logo: black & white by default, real colours on hover.
 * Tries /clients/<slug>.svg, then .png, then the remote fallback, then
 * shows the client's name as text.
 */
function ClientLogo({ client }: { client: Client }) {
  const size = logoSize(client.ratio);
  const sources = [`/clients/${client.slug}.png`, `/clients/${client.slug}.svg`, client.remote].filter(
    Boolean,
  ) as string[];
  const [i, setI] = useState(0);
  const ref = useRef<HTMLImageElement>(null);

  // catch images that failed before React hydrated
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) {
      const t = setTimeout(() => setI((n) => n + 1), 0);
      return () => clearTimeout(t);
    }
  }, [i]);

  if (i >= sources.length) {
    return (
      <span className="text-[clamp(1.25rem,2vw,1.6rem)] font-semibold tracking-[-0.03em] whitespace-nowrap text-ink/55 transition-colors duration-300 group-hover/logo:text-ink">
        {client.name}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={sources[i]}
      alt={client.name}
      loading="lazy"
      draggable={false}
      onError={() => setI((n) => n + 1)}
      width={size.width}
      height={size.height}
      style={{ width: size.width, height: size.height }}
      className="object-contain opacity-55 grayscale transition-all duration-500 group-hover/logo:scale-110 group-hover/logo:opacity-100 group-hover/logo:grayscale-0"
    />
  );
}

export function Clients() {
  const loop = [...clients, ...clients];
  return (
    <section id="clients" aria-labelledby="clients-title" className="pb-10">
      <Reveal>
        <p id="clients-title" className="container-x mb-8 text-center text-[13px] uppercase tracking-[0.14em] text-muted">
          Brands we&apos;ve staged moments for
        </p>
      </Reveal>
      <div className="group overflow-hidden border-y border-line py-8 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
          {loop.map((c, i) => (
            <li
              key={i}
              aria-hidden={i >= clients.length}
              className="group/logo flex h-20 items-center px-8 md:px-12"
              title={c.name}
            >
              <ClientLogo client={c} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
