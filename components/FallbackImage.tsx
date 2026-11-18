"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/** next/image that tries each source in turn (e.g. local copy, then remote). */
export function FallbackImage({ sources, alt, ...props }: Omit<ImageProps, "src"> & { sources: string[] }) {
  const [i, setI] = useState(0);
  const src = sources[Math.min(i, sources.length - 1)];
  return <Image {...props} alt={alt} src={src} onError={() => setI((n) => (n < sources.length - 1 ? n + 1 : n))} />;
}
