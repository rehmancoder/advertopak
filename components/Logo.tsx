"use client";

import Image from "next/image";
import { brand } from "@/lib/content";

/**
 * Adverto's logo.
 * - default: dark "Adverto" text, for light backgrounds
 * - onDark:  white "Adverto" text, for dark backgrounds (footer, mobile menu)
 */
export function Logo({ className = "h-14 w-auto", onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <Image
      src={onDark ? brand.logoWhite : brand.logo}
      alt={brand.name}
      width={755}
      height={439}
      priority
      draggable={false}
      className={className}
    />
  );
}
