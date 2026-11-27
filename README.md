# Adverto Pakistan — Website

Single-page website for Adverto Pakistan, built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **Motion** (Framer Motion) and **Lenis** smooth scrolling.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

`npm run dev` / `npm run build` first run `scripts/fetch-assets.mjs`, which downloads Adverto's real logo and photo from the current WordPress site into `public/brand/`. If that fails, the site loads them from advertopakistan.com instead. **Run it once while the old site is still live** so the files are saved locally.

## Where things are

| What | File |
|---|---|
| All text, contacts, services, projects, FAQs, image links | `lib/content.ts` |
| Brand colours, fonts, animations | `app/globals.css` (`@theme`) |
| SEO title, description, Open Graph, LocalBusiness schema | `app/layout.tsx` |
| Sections | `components/*.tsx` (order set in `app/page.tsx`) |

Brand colours: red `#ED1C24`, ink `#120D0C` (both taken from the current site), off-white `#F4F3EF`.
Fonts: Outfit (headings/body) + Instrument Serif italic (accent words), self-hosted via Fontsource.

## Before launch

1. **Testimonials** — 5 placeholder reviews (tagged "Sample") are in `lib/content.ts` (`testimonials`) and show on every build while none is approved. Replace a placeholder with a real client quote, name and role and set `approved: true`; from then on only approved reviews show. **Replace them before the site goes live.**
2. **Work photos** — projects use the 7 gallery photos from the current site. Replace each project's `images` list with its own event photos (put files in `public/work/`, then use `/work/your-photo.jpg`). Once the old WordPress site is switched off, set `WORK_LOCAL = true`.
3. **Client logos** — files live in `public/clients/<slug>.png|svg`. Add a new client by dropping its logo in that folder and adding it to the `clients` list in `lib/content.ts`.
4. **Confirm with the client:** Digital Screens text, Specialities text, Process steps, FAQ answers, stats.
5. **Contact form** opens WhatsApp with the enquiry pre-filled (no backend needed). For email delivery, connect an API route or a form service.

## Page sections

Preloader → Banner → About → Brands → Services (tabs + carousel) → Selected Work (View More + gallery pop-up) → Specialities → Why Adverto → Process → Testimonials (when approved) → FAQ → Contact → Footer
