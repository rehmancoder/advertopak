/**
 * All website copy and image references live here, so the client's team can
 * update text and photos without touching the components.
 *
 * IMAGES
 * - `brand.*` and `about.image` are Adverto's own files (downloaded into
 *   /public/brand by `npm run fetch-assets`, which runs automatically before
 *   `dev` and `build`).
 * - Everything from images.unsplash.com is FREE STOCK photography used as a
 *   stand-in. Before launch, replace the Work-section photos with real
 *   Adverto event photos: they are captioned with real client names, so they
 *   must show the actual events.
 */

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

/** The live website address, used for SEO (canonical URL, sitemap, structured data). */
export const siteUrl = "https://advertopakistan.com";

export const brand = {
  name: "Adverto Pakistan",
  logo: "/brand/adverto-logo.png",
  logoWhite: "/brand/adverto-logo-white.png",
  founded: 2016,
  whatsapp: "923314366505",
  cell: "+92 331 4366505",
  cellHref: "tel:+923314366505",
  landline: "+92 42 36620413",
  landlineHref: "tel:+924236620413",
  address: "2nd Floor, Plaza No.32, Sector CCA Commercial Area, Phase 4, DHA Lahore, Lahore, Pakistan, 54000",
  mapUrl: "https://maps.google.com/?q=Plaza+No.32+Sector+CCA+Phase+4+DHA+Lahore",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/advertopakistan" },
    { label: "Facebook", href: "https://www.facebook.com/share/1UifB1wtks/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/adverto-pakistan/" },
  ],
};

export const waLink = (text?: string) =>
  `https://wa.me/${brand.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  image: unsplash("1540039155733-5bb30b53aa14"),
  imageAlt: "Crowd facing a brightly lit event stage",
  // The page's main heading (H1) for search engines, shown as the small pill at the top of the hero.
  h1: "Event Management, Branding & Production Agency in Lahore",
  // Each entry is one line of the headline; `accent` is set in red italics.
  headline: [{ text: "Making brands" }, { text: "", accent: "unforgettable." }] as { text: string; accent?: string }[],
  intro:
    "A strategic event, branding and production partner. We start with your business goal, then work out how we get you there.",
};

/**
 * Client logos. Drop each logo into /public/clients/<slug>.svg (or .png) and
 * it's picked up automatically. `remote` is a fallback used until then.
 * A client with no logo file shows its name as text, so nothing breaks.
 */
const commons = (file: string) => `https://commons.wikimedia.org/wiki/Special:FilePath/${file}`;

// `ratio` = logo width ÷ height. It's used to give every logo the same visual
// weight (wide logos get shorter, tall logos get taller).
export const clients: { name: string; slug: string; ratio: number; remote?: string }[] = [
  { name: "Pepsi", slug: "pepsi", ratio: 3.28 },
  { name: "Nestlé", slug: "nestle", ratio: 3.64 },
  { name: "Coca-Cola", slug: "coca-cola", ratio: 3.08, remote: commons("Coca-Cola_logo.svg") },
  { name: "Outfitters", slug: "outfitters", ratio: 2.73 },
  { name: "Bareeze", slug: "bareeze", ratio: 3.65 },
  { name: "DHA Lahore", slug: "dha-lahore", ratio: 0.96 },
  { name: "Paragon City", slug: "paragon-city", ratio: 1.86 },
  { name: "University of Lahore", slug: "university-of-lahore", ratio: 3.33 },
  { name: "Servaid", slug: "servaid", ratio: 5.73 },
  { name: "Lahore Arts Council", slug: "lahore-arts-council", ratio: 0.54 },
  { name: "Beaconhouse", slug: "beaconhouse", ratio: 1.16 },
  { name: "Allied School", slug: "allied-school", ratio: 0.84 },
];

/** Size that gives each logo roughly the same visual area. */
export function logoSize(ratio: number, area = 7000) {
  let h = Math.min(Math.max(Math.sqrt(area / ratio), 30), 78);
  let w = h * ratio;
  if (w > 190) {
    w = 190;
    h = w / ratio;
  }
  return { width: Math.round(w), height: Math.round(h) };
}

export const about = {
  image: "/brand/adverto-event.jpg",
  imageRemote: "https://advertopakistan.com/wp-content/uploads/2026/07/2150063134-1024x683.jpg",
  imageAlt: "An event produced by Adverto Pakistan",
  sideImage: unsplash("1561489422-45de3d015e3e"),
  sideImageAlt: "Two team members discussing an event plan",
  eyebrow: "Who We Are",
  heading: { text: "We turn business goals into memorable", accent: "brand experiences." },
  paragraphs: [
    "Adverto is a Lahore-based strategic event management, branding and production agency. We don't sell you a stage and walk away. We embed ourselves in your brief, own the creative direction, produce everything in-house, and run the ground operation ourselves — from first concept to last guest.",
    "From corporate events and brand activations to branding, in-house printing, OOH advertising, custom giveaways, and display solutions, Adverto Pakistan delivers end-to-end creative and production services for brands across the country.",
  ],
  // `value` counts up when scrolled into view; `text` is shown as-is.
  // `wide` makes the tile span the full width.
  stats: [
    { prefix: "Since ", value: 2016, from: 1990, label: "Delivering excellence", wide: true },
    { value: 100, from: 0, suffix: "%", label: "In-house printing & production" },
    { text: "One team", label: "Vision to reality" },
  ] as { prefix?: string; value?: number; from?: number; suffix?: string; text?: string; label: string; wide?: boolean }[],
  story: {
    eyebrow: "Where Vision Meets Execution",
    date: "03.03.2016",
    dateLabel: "Founded",
    body: "What started as a small execution team on 3rd March 2016 has grown into a full-service event, branding and production partner trusted by Pakistan's most demanding brands — without ever outsourcing the parts that matter.",
  },
};

export const services = [
  {
    tab: "Events",
    name: "Events",
    desc: "End-to-end event execution, from theme and stage design to on-ground operations, so your brand shows up exactly as planned.",
    items: ["Corporate events", "Brand activations", "Award nights", "Trade shows", "Road shows", "Fashion shows", "Career fairs"],
    image: unsplash("1540575467063-178a50c2df87"),
    alt: "Audience seated at a corporate conference",
  },
  {
    tab: "Branding & Creative",
    name: "Branding & Creative",
    desc: "The full visual environment of your event, from the first concept and stage design to the final printed detail.",
    items: ["Event themes", "Stage design", "Backdrops", "Event identity", "Signage & wayfinding"],
    image: unsplash("1618861297248-3438b3d9aae9"),
    alt: "Stage washed in red light",
  },
  {
    tab: "Printing",
    name: "Printing & Production",
    desc: "In-house flex, offset, vinyl and large-format printing, quality-controlled from design to delivery, with no third-party markup.",
    items: ["Flex", "Offset", "Vinyl", "Large-format", "Quality-checked in-house"],
    image: unsplash("1693031630369-bd429a57f115"),
    alt: "Large-format printer producing a banner",
  },
  {
    tab: "OOH",
    name: "OOH Advertising",
    desc: "Out-of-home advertising and installation across Pakistan, from billboards and streamers to complete shop branding.",
    items: ["Billboards", "Streamers", "Shop branding", "Installation crews", "Nationwide reach"],
    image: unsplash("1635873432087-50eba4c4392d"),
    alt: "Illuminated billboard at night",
  },
  {
    tab: "Giveaways",
    name: "Giveaways",
    desc: "Customised branded giveaways, corporate gifts and promotional merchandise that people actually keep.",
    items: ["Corporate gifts", "Branded merchandise", "Event giveaways", "Promotional items"],
    image: unsplash("1635166304779-8ebcfe8e57bd"),
    alt: "White gift box tied with a red ribbon",
  },
  {
    tab: "Digital Screens",
    name: "Digital Screens",
    // NEW SERVICE — confirm the details below with the client.
    desc: "Bright, high-resolution digital LED screens for stages, activations and outdoor advertising, supplied, installed and run by our own crew.",
    items: ["Stage LED walls", "Indoor & outdoor screens", "Event rentals", "Live feeds & playback", "On-site technical crew"],
    image: unsplash("1459749411175-04bf5292ceea"),
    alt: "Concert stage lit by large LED screens",
  },
];

export const categories = [
  { id: "all", label: "All" },
  { id: "banking", label: "Banking" },
  { id: "fmcg", label: "FMCG" },
  { id: "pharma", label: "Pharma" },
  { id: "retail", label: "Retail" },
  { id: "realestate", label: "Real Estate" },
  { id: "education", label: "Education" },
  { id: "government", label: "Government" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

// Project photos from the client's current website (advertopakistan.com).
// Every project page there uses the same 7-photo gallery, so each project
// shows those 7 photos with a different cover. Replace with each event's own
// photos when the client supplies them: the first photo is the card cover,
// and all of them show in the pop-up gallery.
//
// `npm run fetch-assets` also saves these into /public/work. Once the old
// WordPress site is switched off, set WORK_LOCAL to true to use those copies.
const WORK_LOCAL = false;
const wp = (file: string) =>
  WORK_LOCAL ? `/work/${file}` : `https://advertopakistan.com/wp-content/uploads/2026/06/${file}`;

export const workPhotos = [
  "g_197103530_687f3912dfbb4.jpg",
  "vvvvvvv.jpg",
  "Paragon_City_Zameen_com_7f2bf9822a.jpg",
  "33333333_401d7927a0.jpeg",
  "651530886_18105634981880691_3131956680472612105_n.webp",
  "1648189210020.jpg",
  "PACS-NAOU-Office-Atlanta-2018-001-144dpi-campaigncard.webp",
];

/** All 7 photos, starting with the chosen cover. */
const gallery = (cover: number) => [cover, ...workPhotos.map((_, k) => k).filter((k) => k !== cover)].map((k) => wp(workPhotos[k]));

export const work: { client: string; project: string; category: CategoryId; images: string[] }[] = [
  { client: "Pepsi", project: "Trade Activation", category: "fmcg", images: gallery(0) },
  { client: "Nestlé", project: "Sales Conference", category: "fmcg", images: gallery(1) },
  { client: "Coca-Cola", project: "Road Show", category: "fmcg", images: gallery(3) },
  { client: "Allied Bank", project: "Annual Award Night", category: "banking", images: gallery(4) },
  { client: "Outfitters", project: "Store Launch", category: "retail", images: gallery(5) },
  { client: "Bareeze", project: "Fashion Show", category: "retail", images: gallery(6) },
  { client: "DHA Lahore", project: "Property Expo", category: "realestate", images: gallery(0) },
  { client: "Paragon City", project: "Sales Gala", category: "realestate", images: gallery(2) },
  { client: "University of Lahore", project: "Career Fair", category: "education", images: gallery(1) },
  { client: "Servaid", project: "Pharma Conference", category: "pharma", images: gallery(3) },
  { client: "Lahore Arts Council", project: "Cultural Exhibition", category: "government", images: gallery(4) },
];

// Specialities — stock photos; confirm the descriptions with the client.
export const specialities = [
  {
    title: "Marathons",
    tagline: "Race-day logistics, start to finish.",
    desc: "From start and finish arches to route branding, kit distribution and the podium, we run the event so your runners can run the race.",
    points: ["Start & finish arches", "Route branding", "Bib & kit distribution", "Hydration points", "Podium & prizes"],
    image: "https://unsplash.com/photos/Z-GDQeDaSB4/download?w=1600",
    alt: "Runners surging down a city street at a marathon",
  },
  {
    title: "Corporate & Annual Dinners",
    tagline: "Evenings your people remember.",
    desc: "Themed décor, stage, lighting, entertainment and award segments, planned around your guest list and run to the minute.",
    points: ["Theme & décor", "Stage, sound & lighting", "Award segments", "Entertainment", "Guest management"],
    image: unsplash("1519167758481-83f550bb49b3"),
    alt: "Formal dinner tables set for a corporate evening",
  },
  {
    title: "Conferences",
    tagline: "Your message, delivered flawlessly.",
    desc: "Registration, stage and digital screens, speaker management and live streaming, so your message lands with everyone in the room and online.",
    points: ["Registration & badges", "Stage & digital screens", "Speaker management", "Live streaming", "Exhibition booths"],
    image: unsplash("1587825140708-dfaf72ae4b04"),
    alt: "Speaker on stage addressing a large conference audience",
  },
];

export const valuesIntro = {
  eyebrow: "Why Choose Us",
  heading: { text: "Because every brand deserves the", accent: "right partner." },
};

export const values = [
  {
    title: "Excellence",
    body: "Every project starts with one question — what does this event need to achieve for your business? Most agencies skip it.",
    icon: "target",
  },
  {
    title: "Ownership",
    body: "Design, print, build and execution sit under one roof. No handoffs, no gaps — and one number to call if anything changes.",
    icon: "team",
  },
  {
    title: "Production",
    body: "Our in-house printing unit gives us complete control over quality, faster turnaround times, and better value.",
    icon: "print",
  },
  {
    title: "Confidence",
    body: "Trusted by Pakistan's most demanding brands through consistent quality, reliability, and long-term partnerships.",
    icon: "star",
  },
] as const;

export const afterSales = {
  eyebrow: "After-Sales Support",
  heading: { text: "We're with you", accent: "beyond delivery." },
  intro: "Partnership that lasts beyond delivery.",
  items: [
    {
      title: "On-Ground Maintenance",
      body: "Field response for structures, stands and signage wherever they're installed.",
      icon: "wrench",
    },
    {
      title: "Repair & Replacement",
      body: "Damaged prints, panels or fittings replaced fast, without re-briefing the job.",
      icon: "refresh",
    },
    {
      title: "Dedicated Point of Contact",
      body: "Dedicated account management from start to finish.",
      icon: "contact",
    },
    {
      title: "Rapid Response Network",
      body: "Nationwide support, wherever we've delivered.",
      icon: "network",
    },
  ],
} as const;

export const process = {
  image: unsplash("1576514129883-2f1d47a65da6"),
  imageAlt: "Empty stage under spotlights before a show",
  steps: [
    { title: "Brief & goals", body: "We learn what the event must achieve, for whom, and by when." },
    { title: "Concept & design", body: "Theme, stage, visual environment and 3D previews for your approval." },
    { title: "In-house production", body: "Printing, fabrication and giveaways made and quality-checked by us." },
    { title: "On-ground execution", body: "Setup, crew, show-calling and live operations on the day." },
    { title: "Wrap & report", body: "Teardown, photos, video and a recap you can share internally." },
  ],
};

// TESTIMONIALS — PLACEHOLDERS. These are sample reviews for layout only.
// While no review is approved, these samples show everywhere (dev, staging AND any
// production build), each tagged "Sample", so the design can be shown to the client.
// As soon as ONE entry has `approved: true`, only approved entries are shown and
// the samples disappear automatically.
//
// To add a real review: replace the quote, name, role and project with what the
// client actually said and approved, then set `approved: true`.
export const testimonials: {
  quote: string;
  name: string;
  role: string;
  project: string;
  rating: number;
  approved: boolean;
}[] = [
  {
    quote:
      "Sample review: the team handled our event end to end, from stage and branding to the last guest leaving. Everything ran on schedule.",
    name: "Client Name",
    role: "Designation, Company",
    project: "Corporate Event",
    rating: 5,
    approved: false,
  },
  {
    quote:
      "Sample review: design, printing and execution all sat with one team. One point of contact, no supplier chasing, and a great finish on every print.",
    name: "Client Name",
    role: "Designation, Company",
    project: "Brand Activation",
    rating: 5,
    approved: false,
  },
  {
    quote:
      "Sample review: our exhibition stall was built and branded on a tight deadline, and they understood the brief straight away.",
    name: "Client Name",
    role: "Designation, Company",
    project: "Exhibition Stall",
    rating: 5,
    approved: false,
  },
  {
    quote:
      "Sample review: the LED screens, stage and sound were set up and run by their own crew, so we could focus on our guests.",
    name: "Client Name",
    role: "Designation, Company",
    project: "Conference",
    rating: 5,
    approved: false,
  },
  {
    quote:
      "Sample review: when a banner was damaged after the event, they replaced it within a day without us having to re-brief anything.",
    name: "Client Name",
    role: "Designation, Company",
    project: "After-Sales Support",
    rating: 5,
    approved: false,
  },
];

export const faqs = [
  {
    q: "What services does Adverto Pakistan offer?",
    a: "We are a full-service event management, branding and production agency in Lahore. We plan and run corporate events, brand activations, conferences, annual dinners and marathons, and handle branding and creative, in-house printing and production, OOH advertising, digital LED screens and custom giveaways.",
  },
  {
    q: "Do you provide LED and digital screens for events?",
    a: "Yes. We supply, install and run indoor and outdoor digital LED screens and stage LED walls for events, activations and outdoor advertising, with our own on-site technical crew.",
  },
  {
    q: "Which cities do you work in?",
    a: "We are based in Lahore and deliver events, installations and OOH campaigns across Pakistan.",
  },
  {
    q: "Do you really print everything in-house?",
    a: "Yes. We run our own printing unit for flex, offset, vinyl and large-format work, which means faster turnaround, direct quality control and no third-party markup.",
  },
  {
    q: "Can we hire you for just one service?",
    a: "Absolutely. Many clients come to us for printing, displays or giveaways alone. When you need the full event, the same team handles it end to end.",
  },
  {
    q: "How do quotes and pricing work?",
    a: "Every event is different, so we quote after a short brief. Share your date, city, guest count and goals and we'll come back with a clear proposal.",
  },
  {
    q: "How quickly will you get back to me?",
    a: "Usually within a day, on WhatsApp or email.",
  },
];

export const contact = {
  image: unsplash("1470229722913-7c0e2dbbafd3"),
  serviceOptions: [
    "Events",
    "Branding & Creative",
    "Printing & Production",
    "OOH Advertising",
    "Digital Screens",
    "Giveaways",
    "Not sure yet",
  ],
};
