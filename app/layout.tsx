import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { brand, faqs, services, siteUrl } from "@/lib/content";

const title = "Event Management & Branding Agency in Lahore | Adverto Pakistan";
// Kept under ~160 characters so Google shows it in full.
const description =
  "Lahore event management, branding & production agency since 2016. Corporate events, brand activations, in-house printing, OOH and LED screens across Pakistan.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: brand.name,
  keywords: [
    "event management Lahore",
    "event management company in Lahore",
    "event management company Pakistan",
    "branding agency Lahore",
    "brand activation agency Pakistan",
    "corporate events Lahore",
    "printing and production Lahore",
    "OOH advertising Pakistan",
    "LED screens for events Lahore",
    "exhibition stalls Lahore",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: brand.name,
    title: "Adverto Pakistan | Making Brands Unforgettable",
    description,
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adverto Pakistan | Making Brands Unforgettable",
    description,
  },
  category: "business",
};

export const viewport: Viewport = {
  themeColor: "#120D0C",
};

const telephone = (n: string) => n.replace(/\s/g, "");

// Structured data that tells Google who the business is, what it offers and
// its FAQs. Validate at https://search.google.com/test/rich-results after launch.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#business`,
      name: brand.name,
      alternateName: "Adverto",
      url: siteUrl,
      logo: `${siteUrl}${brand.logo}`,
      image: `${siteUrl}/brand/adverto-event.jpg`,
      description,
      slogan: "Making brands unforgettable",
      foundingDate: "2016-03-03",
      telephone: telephone(brand.cell),
      address: {
        "@type": "PostalAddress",
        streetAddress: "2nd Floor, Plaza No.32, Sector CCA Commercial Area, Phase 4, DHA",
        addressLocality: "Lahore",
        postalCode: "54000",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      hasMap: brand.mapUrl,
      areaServed: [
        { "@type": "City", name: "Lahore" },
        { "@type": "Country", name: "Pakistan" },
      ],
      contactPoint: [
        { "@type": "ContactPoint", telephone: telephone(brand.cell), contactType: "customer service", areaServed: "PK" },
        { "@type": "ContactPoint", telephone: telephone(brand.landline), contactType: "sales", areaServed: "PK" },
      ],
      knowsAbout: [
        "Event management",
        "Corporate events",
        "Brand activations",
        "Conferences",
        "Branding",
        "Printing and production",
        "OOH advertising",
        "LED screens",
        "Corporate giveaways",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Event, branding and production services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.desc, areaServed: "PK" },
        })),
      },
      sameAs: brand.socials.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: brand.name,
      inLanguage: "en-PK",
      publisher: { "@id": `${siteUrl}/#business` },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PK" className="antialiased" suppressHydrationWarning>
      <body className="min-h-full">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
