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
  // Head office map link, also given to Google in the site's structured data.
  mapUrl: "https://maps.google.com/?q=Plaza+No.32+Sector+CCA+Phase+4+DHA+Lahore",
  // Shown in the Contact section; each address opens in Google Maps.
  locations: [
    {
      name: "Head Office",
      address: "2nd Floor, Plaza No. 32, Sector CCA, Phase 4, Commercial Area, DHA, Lahore.",
      mapUrl: "https://maps.google.com/?q=Plaza+No.32+Sector+CCA+Phase+4+DHA+Lahore",
    },
    {
      name: "Printing Unit",
      address: "Imtiaz Plaza, Unit 1 & 2, Street 7, Cavalry Ground, Lahore Cantt, Lahore.",
      mapUrl: "https://maps.google.com/?q=Imtiaz+Plaza+Street+7+Cavalry+Ground+Lahore+Cantt",
    },
    {
      name: "Production Unit",
      address: "Bedian Road, Lahore.",
      mapUrl: "https://maps.google.com/?q=Bedian+Road+Lahore",
    },
  ],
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
  { label: "Our Reach", href: "#reach" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  // Background photos. With more than one, they fade from one to the next.
  // `focus` is the part of the photo to keep in view when the hero is narrower
  // than the photo (phones): "72% 50%" = towards the right, vertically centred.
  slides: [
    {
      src: "/hero/hero-1.jpg",
      alt: "Audience watching a panel discussion on a conference stage with a large LED backdrop",
      focus: "76% 50%",
    },
    {
      src: "/hero/hero-2.jpg",
      alt: "Ballroom set for a gala dinner, with chandeliers, floral centrepieces and a stage",
      // left of centre on phones, so the red headline isn't over the red stage wall
      focus: "38% 50%",
    },
    { src: "/hero/hero-3.jpg", alt: "Speaker presenting on a lit stage to a full corporate audience", focus: "70% 50%" },
  ] as { src: string; alt: string; focus?: string }[],
  /** How long each background photo stays on screen, in milliseconds. */
  slideInterval: 6000,
  // Small pill at the top of the hero.
  badge: "Since 2016 · Serving Nationwide",
  // The big headline, also the page's main heading (H1). Each entry is one line;
  // `accent` is set in red italics.
  headline: [{ text: "Making brands" }, { text: "", accent: "unforgettable." }] as { text: string; accent?: string }[],
  intro:
    "A strategic event, branding and production partner. We start with your business goal, then work out how we get you there.",
};

/**
 * Client logos for the "Brands we've staged moments for" strip. Each logo is
 * /public/clients/<slug>.png (transparent background). `remote` is an optional
 * fallback URL. A client with no logo file shows its name as text instead.
 */

// `ratio` = logo width ÷ height. It's used to give every logo the same visual
// weight (wide logos get shorter, tall logos get taller).
// `ext` is the logo file's extension in /public/clients when it isn't .png.
export const clients: { name: string; slug: string; ratio: number; ext?: "svg"; remote?: string }[] = [
  { name: "Allied Bank", slug: "allied-bank", ratio: 1.20 },
  { name: "Star Marketing", slug: "star-marketing", ratio: 2.63 },
  { name: "Bullseye Communications", slug: "bullseye", ratio: 2.63 },
  { name: "Activ8", slug: "activ8", ratio: 2.69 },
  { name: "KlockWork", slug: "klockwork", ratio: 0.98 },
  { name: "DGS", slug: "dgs", ratio: 1.47 },
  { name: "Hopscotch", slug: "hopscotch", ratio: 5.91 },
  { name: "Primary & Secondary Healthcare Department, Punjab", slug: "phsd-punjab", ratio: 1.81 },
  { name: "DHA Lahore", slug: "dha-lahore", ratio: 0.96 },
  { name: "E (brand name to confirm)", slug: "e-logo", ratio: 1.00 },
  { name: "Hyde Park", slug: "hyde-park", ratio: 1.57 },
  { name: "Outfitters", slug: "outfitters", ratio: 2.73 },
  { name: "Getz Pharma", slug: "getz-pharma", ratio: 2.56 },
  { name: "Himont Group", slug: "himont", ratio: 0.82 },
  { name: "Dairy and Rural Development Foundation", slug: "drdf", ratio: 1.80 },
  { name: "GO", slug: "go", ratio: 1.63 },
  { name: "University of Lahore", slug: "university-of-lahore", ratio: 3.33 },
  { name: "Yashfeen Education System", slug: "yashfeen", ratio: 2.38 },
  { name: "Lahore Arts Council", slug: "lahore-arts-council", ratio: 0.54 },
  { name: "Lahore College for Women University", slug: "lcwu", ratio: 4.21 },
  { name: "Bareeze", slug: "bareeze", ratio: 3.65 },
  { name: "Paragon City", slug: "paragon-city", ratio: 1.86 },
  { name: "Servaid", slug: "servaid", ratio: 5.73 },
  { name: "Beaconhouse", slug: "beaconhouse", ratio: 1.16 },
  { name: "Allied School", slug: "allied-school", ratio: 0.84 },
  { name: "Mehran Plastic", slug: "mehran-plastic", ratio: 2.84 },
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
  image: "/brand/who-we-are.jpg",
  imageAlt: "Guests at a corporate event with an interactive display stand and a lit stage",
  sideImage: "/brand/who-we-are-pakistan.jpg",
  sideImageAlt:
    "Pakistan's landmarks: Mazar-e-Quaid in Karachi, Badshahi Mosque, Minar-e-Pakistan, Faisal Mosque, and a fort and tomb below the northern mountains",
  eyebrow: "Who We Are",
  heading: { text: "Precision in every", accent: "brand moment." },
  paragraphs: [
    "Adverto Pakistan is a creative and production house with a footprint across the whole country. We don’t hand you a stage and walk away. We work from your brief, lead the creative direction, produce in-house and run operations on the ground, from the first idea to the last guest, in any city.",
    "We bring corporate events, marathons, brand activations, branding, in-house printing, OOH advertising, custom giveaways and digital screen installation together under one roof. Wherever your audience is in Pakistan, we’re already there.",
  ],
  // `value` counts up when scrolled into view; `text` is shown as-is.
  // `suffix` is set in red right after the number; `after` follows it in the normal colour.
  // `wide` makes the tile span the full width.
  stats: [
    { prefix: "Since ", value: 2016, from: 1990, label: "Nearly a decade of delivery", wide: true },
    { text: "Pakistan-Wide", label: "Teams ready in every city" },
    { value: 100, from: 0, suffix: "%", after: "In-House", label: "Printing and production" },
  ] as {
    prefix?: string;
    value?: number;
    from?: number;
    suffix?: string;
    after?: string;
    text?: string;
    label: string;
    wide?: boolean;
  }[],
  story: {
    eyebrow: "Where Vision Meets Execution",
    date: "03.03.2016",
    dateLabel: "Founded",
    body: "Founded on 3 March 2016, Adverto Pakistan has developed into a full-service event, branding and production partner serving organizations across the country. We bring creative direction, planning, production and on-ground delivery together under one roof, helping brands create consistent experiences at every stage of a project. Trusted by Pakistan’s most demanding brands, we maintain direct oversight of the work that matters, supporting reliable quality, clear coordination and dependable delivery while keeping our core capabilities in-house.",
  },
};

export const services = [
  {
    tab: "Events",
    name: "Events",
    tagline: "Experiences built around your business goals.",
    desc: "We plan and run corporate events, brand activations, product launches, galas and expos. We handle the whole event: concept and theme, stage and set design, sound, lighting and visuals, guest flow, and on-ground management.",
    items: ["Corporate events", "Brand activations", "Product launches", "Galas", "Expos", "Stage & set design", "On-ground management"],
    image: "/services/events-stage.jpg",
    alt: "Speaker at a podium on a conference stage with a large LED screen and coloured light beams",
  },
  {
    tab: "Branding & Creative",
    name: "Branding & Creative",
    tagline: "A brand that looks the same everywhere it appears.",
    desc: "We develop and manage your brand's visual presence, from the first concept to the last printed detail. This covers creative direction, event and campaign identity, signage and brand collateral, with every piece working together.",
    items: ["Creative direction", "Event identity", "Campaign identity", "Signage", "Brand collateral"],
    image: "/services/branding-backdrop.jpg",
    alt: "Branded event backdrop with sponsor logos, red 3D circles and a red carpet",
  },
  {
    tab: "Printing",
    name: "Printing & Production",
    tagline: "Your quality standards, kept in-house.",
    desc: "Our own printing and production units handle flex, offset, vinyl and large-format printing. Controlling the process from design to delivery means consistent quality, faster turnaround and better value.",
    items: ["Flex", "Offset", "Vinyl", "Large-format", "In-house production units"],
    image: "/services/printing-press.jpg",
    alt: "Print operator checking freshly printed large-format sheets in a production unit",
  },
  {
    tab: "OOH",
    name: "OOH Advertising",
    tagline: "Visibility across Pakistan.",
    desc: "We plan, produce and install out-of-home advertising, including billboards, signage and outdoor branding. Our installation and maintenance teams work in cities across the country.",
    items: ["Billboards", "Signage", "Outdoor branding", "Installation & maintenance", "Teams across Pakistan"],
    image: "/services/ooh-highway.jpg",
    alt: "Billboards on both sides of a motorway with traffic",
  },
  {
    tab: "Giveaways",
    name: "Giveaways",
    tagline: "Gifts people actually keep.",
    desc: "We supply custom branded giveaways, corporate gifts and promotional merchandise for events, campaigns, employee gifting and client appreciation, designed and produced to match your brand.",
    items: ["Branded giveaways", "Corporate gifts", "Promotional merchandise", "Employee gifting", "Client appreciation"],
    image: "/services/giveaways-merch.jpg",
    alt: "Blank merchandise ready for branding: cap, mugs, hoodie, card, tote bag, hard hat, tape, keyring and bottle",
  },
  {
    tab: "Digital Screens",
    name: "Digital Screens",
    tagline: "Content that moves, on screens built for impact.",
    desc: "We supply and install SMD LED screens and digital display systems for events, expos, activations, retail spaces and corporate venues. We also build exhibition stalls, kiosks and stands that carry your brand wherever it needs to be seen. We manage setup, operation and dismantling.",
    items: ["SMD LED screens", "Digital displays", "Exhibition stalls", "Kiosks & stands", "Setup, operation & dismantling"],
    image: "/services/digital-screens-street.jpg",
    alt: "Row of illuminated roadside digital display screens showing ads",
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
export const specialities: {
  title: string;
  tagline: string;
  desc: string;
  points: string[];
  image: string;
  alt: string;
  /** CSS object-position for the photo crop, e.g. "50% 100%" to keep the bottom. */
  imagePosition?: string;
  /** Darker shade behind the text, for bright photos. */
  darkOverlay?: boolean;
}[] = [
  {
    title: "Marathons",
    tagline: "Race-day logistics, start to finish.",
    desc: "From start and finish arches to route branding, kit distribution and the podium, we run the event so your runners can run the race.",
    points: ["Start & finish arches", "Route branding", "Bib & kit distribution", "Hydration points", "Podium & prizes"],
    image: "/specialities/marathons.jpg",
    // Bright artwork: crop towards the runners and use a darker shade behind the text.
    imagePosition: "50% 100%",
    darkOverlay: true,
    alt: "Runners with race bibs on a Lahore road, with Minar-e-Pakistan and the Lahore Fort skyline behind them",
  },
  {
    title: "Corporate & Annual Dinners",
    tagline: "Evenings your people remember.",
    desc: "Themed décor, stage, lighting, entertainment and award segments, planned around your guest list and run to the minute.",
    points: ["Theme & décor", "Stage, sound & lighting", "Award segments", "Entertainment", "Guest management"],
    image: "/specialities/corporate-dinners.jpg",
    alt: "Ballroom set for a corporate dinner, with round tables, floral centrepieces, a podium and a large screen on stage",
    // Bright screen in the photo: darker shade behind the text keeps it readable.
    darkOverlay: true,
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
  eyebrow: "Nationwide Reach",
  heading: { text: "Wherever you need us,", accent: "we show up." },
  intro: "One partner, every city. Our teams are ready to go wherever your brand needs to be.",
  steps: [
    { title: "Events & Marathons", body: "Execution teams sent to any city for activations, expos, galas and race days." },
    { title: "Branding & Creative", body: "Brand environments built to your specification at any venue." },
    { title: "Printing & Production", body: "Printed in-house, then shipped and installed across the country." },
    {
      title: "Digital Screen Installation",
      body: "SMD LED screens, digital displays, stands and kiosks delivered, installed and ready to run.",
    },
  ],
};

// TESTIMONIALS — client reviews shown in the scrolling testimonial strip.
// Each card shows the brand's logo (from /public/clients) and name only.
// Set `approved: false` to hide a review without deleting it.
export const testimonials: {
  quote: string;
  /** Brand name shown on the card. */
  name: string;
  /** Brand logo, from /public/clients. */
  logo: string;
  rating: number;
  approved: boolean;
}[] = [
  {
    quote:
      "Professional, organised and easy to work with. The team handled everything from planning to execution, making the entire process straightforward for us.",
    name: "Nestlé",
    logo: "/clients/nestle.png",
    rating: 5,
    approved: true,
  },
  {
    quote:
      "Adverto understood our brand aesthetic and translated it well into the physical experience. The execution was clean, modern and consistent with our vision.",
    name: "Outfitters",
    logo: "/clients/outfitters.png",
    rating: 5,
    approved: true,
  },
  {
    quote:
      "What we appreciated most was their attention to detail. The quality of the branding and production reflected exactly what we were looking for.",
    name: "Bareeze",
    logo: "/clients/bareeze.png",
    rating: 5,
    approved: true,
  },
  {
    quote:
      "A dependable team with a professional approach. Their coordination, production quality and timely execution made working with them a positive experience.",
    name: "DHA Lahore",
    logo: "/clients/dha-lahore.png",
    rating: 5,
    approved: true,
  },
  {
    quote:
      "The team was responsive throughout the project and understood our requirements well. They made the entire process smooth and hassle-free.",
    name: "Paragon City",
    logo: "/clients/paragon-city.png",
    rating: 5,
    approved: true,
  },
  {
    quote:
      "From event arrangements to technical coordination, the team managed everything professionally. Their support made a real difference in the overall experience.",
    name: "University of Lahore",
    logo: "/clients/university-of-lahore.png",
    rating: 5,
    approved: true,
  },
  {
    quote:
      "Good communication, consistent quality and timely delivery. Adverto made it easy for us to manage our branding requirements.",
    name: "Servaid",
    logo: "/clients/servaid.png",
    rating: 5,
    approved: true,
  },
  {
    quote:
      "The team showed a good understanding of our creative requirements. Their stage setup, lighting and visual arrangements complemented the event beautifully.",
    name: "Lahore Arts Council",
    logo: "/clients/lahore-arts-council.png",
    rating: 5,
    approved: true,
  },
  {
    quote:
      "A well-coordinated and supportive team. They handled the event arrangements efficiently and paid attention to the small details that matter.",
    name: "Beaconhouse",
    logo: "/clients/beaconhouse.png",
    rating: 5,
    approved: true,
  },
];

export const faqs = [
  {
    q: "What services does Adverto Pakistan offer?",
    a: "We are a full-service event management, branding and production agency working across Pakistan. We plan and run corporate events, brand activations, conferences, annual dinners and marathons, and handle branding and creative, in-house printing and production, OOH advertising, digital LED screens and custom giveaways.",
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
  // Formspree form ID: the part after /f/ in your form's endpoint, e.g. "xyzabcde"
  // for https://formspree.io/f/xyzabcde. While this is empty, the form opens
  // WhatsApp with the enquiry instead.
  formspreeId: "xnpdeodd",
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
