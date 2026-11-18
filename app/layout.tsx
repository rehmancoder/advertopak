import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { brand } from "@/lib/content";

const siteUrl = "https://advertopakistan.com";
const description =
  "Adverto Pakistan is a Lahore-based event management, branding and production agency. Corporate events, brand activations, in-house printing, OOH advertising, giveaways and exhibition stands across Pakistan.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Event Management & Branding Agency in Lahore | Adverto Pakistan",
  description,
  keywords: [
    "event management Lahore",
    "event management company Pakistan",
    "brand activation agency",
    "printing and production Lahore",
    "OOH advertising Pakistan",
    "exhibition stalls Lahore",
    "corporate events Lahore",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Adverto Pakistan",
    title: "Adverto Pakistan | We stage the moments that move brands",
    description,
    locale: "en_PK",
  },
  twitter: { card: "summary_large_image", title: "Adverto Pakistan", description },
};

export const viewport: Viewport = {
  themeColor: "#120D0C",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Adverto Pakistan",
  url: siteUrl,
  description,
  foundingDate: String(brand.founded),
  telephone: brand.cell.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: "2nd Floor, Plaza No.32, Sector CCA Commercial Area, Phase 4, DHA",
    addressLocality: "Lahore",
    postalCode: "54000",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  areaServed: "PK",
  sameAs: brand.socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        {/* skip the preloader on repeat visits / reduced motion, before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('adverto-intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-seen')}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-full">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
