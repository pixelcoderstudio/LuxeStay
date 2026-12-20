# LuxeStay — Premium Hotel & Resort Booking Website Template

**Exceptional Stays. Unforgettable Moments.**
Designed by **PixelCoderStudio at Megamart.**

A complete, frontend-only React template (15 pages) for luxury hotels, resorts and boutique properties. No database, no backend, no paid APIs — all content lives in editable TypeScript data files and all interactions run in the browser.

> **Demo honesty:** Bookings, reviews, prices, taxes and availability in this template are illustrative samples. The booking wizard creates a local demo summary only — no real reservation, payment or email is processed.

## What's included — 15 pages

| # | Page | Route |
|---|------|-------|
| 1 | Homepage (hero booking search, destinations, hotels, offers, perks, rooms, experiences, testimonials, journal, newsletter, CTA) | `/` |
| 2 | Hotels directory (search, destination/region/type/star/rating/price/amenity filters, sorting, grid/list, pagination, mobile filter drawer) | `/hotels` |
| 3 | Hotel details (gallery + full-screen lightbox, rooms, amenities, location, reviews, similar hotels, sticky booking summary) | `/hotels/:id` |
| 4 | Rooms directory (24 rooms, category tabs, guest filter, sorting, pagination) | `/rooms` |
| 5 | Room details (gallery, advantages, size/capacity/bed/view, house rules, related rooms, rate panel) | `/rooms/:id` |
| 6 | Booking wizard (6 steps: hotel → room → dates + add-ons → guests → guest details → review; validation; itemised price calculator; demo confirmation) | `/booking` |
| 7 | Destinations (18 destinations, search, region + country filters, featured hotels) | `/destinations` |
| 8 | Special offers (category filters, copyable promo codes) | `/offers` |
| 9 | Experiences (8 categories, search) | `/experiences` |
| 10 | About (story, mission/vision, values, stats, team, testimonials CTA) | `/about` |
| 11 | Guest reviews (sample content, hotel/category filters, search, pagination, rating summary) | `/reviews` |
| 12 | Blog / Travel Journal (featured article, search, categories, pagination) | `/blog` |
| 13 | Blog details (TOC, long-form layout, share actions, related articles) | `/blog/:id` |
| 14 | Contact (validated form, demo success state, map placeholder, contact cards) | `/contact` |
| 15 | FAQ (searchable accordions + categories) and a custom premium 404 | `/faq`, `*` |

| 16 | My Bookings — demo reservation history with reference codes, saved totals and per-item removal | `/bookings` |

**Plus:** Wishlist (`/wishlist`) and demo booking history (`/bookings`), recently-viewed hotels, theme, currency preference and non-personal booking choices persisted in `localStorage`, image shimmer placeholders, toast notifications, back-to-top control, reset demo data. Guest name, email, phone, country and requests are not written to browser storage.

## Visual system & motion
- **Gold scroll-progress bar** tracks reading position on every page.
- **Destination marquee** — an infinite editorial ticker below the hero (pauses on hover, freezes under reduced-motion).
- **Testimonial carousel** on the homepage auto-advances with pause-on-hover, arrows and dots.
- **Animated count-up stats** (`CountUp` / `StatTile` in `src/components/extras.tsx`) ease in on scroll for the About page.
- **Signature mosaic** — a four-tile bento collage on the homepage with numbered captions and a forest-green call-to-action tile.
- **Parallax page heroes** — every inner `PageHero` image drifts on scroll; the hotel detail page uses a full-bleed hero with overlaid title, badges and actions.
- **Image shimmer placeholders** fade photography in as it loads.

All motion respects `prefers-reduced-motion`. Edit copy, imagery and numbering directly in `src/pages/Home.tsx`.

## Branding, favicon & metadata
`index.html` holds the SEO/social layer: page title, meta description, Open Graph + Twitter card tags, a `TravelAgency` JSON-LD block, the SVG favicon (`public/favicon.svg`), `site.webmanifest`, and a `<noscript>` fallback. Static files in `public/` (`favicon.svg`, `site.webmanifest`, `robots.txt`) are copied to `dist/` on build. Swap the og:image URL, email/phone in the JSON-LD and favicon artwork for your own brand assets, then re-run `npm run build`.

## Tech stack

- React 19 + Vite + TypeScript
- Tailwind CSS 4 (custom LuxeStay palette via `@theme` in `src/index.css`)
- React Router DOM (dynamic hotel/room/article routes, `?hotel=&room=&dest=` deep links)
- Framer Motion (page transitions, scroll reveals, wizard + gallery + accordion animation)
- Lucide React icons
- Playfair Display (display) + Inter (body) via Google Fonts
- Photography: Pexels CDN URLs (replace with your own licensed imagery)

## Quick start

```bash
npm install
npm run dev        # development server
npm run build      # production build → dist/
npm run preview    # preview the production build
```

Requires Node 18+.

## Project structure

```
src/
  data/data.ts          ← ALL editable content: hotels, rooms, destinations,
                          experiences, offers, reviews, articles, FAQs,
                          add-ons, price calculator (calcPrice)
  context/AppContext.tsx← Theme, currency, wishlist, demo bookings, recently
                          viewed (localStorage), toasts, reset
  components/ui.tsx     ← Navbar, Footer, HotelCard, RoomCard, DestinationCard,
                          ExperienceCard, OfferCard, BookingSearchBar, Gallery
                          (+ lightbox), Pagination, counters, PageHero, Reveal
  pages/
    Home.tsx            ← Page 01
    Hotels.tsx          ← Pages 02–03
    Rooms.tsx           ← Pages 04–05
    Booking.tsx         ← Page 06 (wizard + calculator UI)
    Discover.tsx        ← Pages 07–09
    Content.tsx         ← Pages 10–15 (+ wishlist, 404)
  App.tsx               ← Routes, per-page titles/meta, scroll restoration
  index.css             ← Theme tokens (colours, fonts, shadows)
```

## Customisation guide

### Brand, logo & contact details
Edit `BRAND` at the top of `src/data/data.ts` (name, tagline, email, phone, address). The logo mark and wordmark live in `Navbar`/`Footer` in `src/components/ui.tsx`. Page titles/meta are generated in `src/App.tsx`.

### Colours & typography
Edit the `@theme` block in `src/index.css`:
- `--color-charcoal: #202522` · `--color-forest: #34594A` · `--color-gold: #C8A878`
- `--color-ivory: #F8F6F0` · `--color-beige: #EDE8DF` · `--color-muted: #85877F`
- `--font-display` (Playfair Display) · `--font-body` (Inter)

Dark mode is class-based (`dark:` variants + `.dark` on `<html>`), toggled by `ThemeToggle` logic in `AppContext`.

### Hotels (24 sample properties)
Edit `hotelRows` + the `HOTELS` mapping in `src/data/data.ts`. Fields: `id` (slug used in URLs), name, destination, country, region, type (Resort / City Hotel / Boutique / Villa / Palace / Lodge), stars, rating, reviewsCount, nightly `price`, `oldPrice`, `tag`, imagery, amenities, description, check-in/out times, address. `AMENITY_SETS` controls default amenity lists per property type; the Hotels page filters derive destinations/types/regions/amenities from this data automatically.

### Rooms (24 sample rooms)
Edit `roomSpecs` in `src/data/data.ts`: name, category (Standard / Deluxe / Executive / Suite / Presidential), price, size (m²), capacity, bed, view, floor, breakfast flag. Each room is assigned to a hotel round-robin (`room.hotelId`); the 24 current sample rooms cover the 24 demo hotels. Each receives gallery imagery from the shared pools. To pin a room to a specific hotel, set its assignment explicitly after the mapping.

### Destinations, experiences & offers
- `destRows` → 18 destinations (name, country, region, description, hotel count, price-from, tag + image pool).
- `EXPERIENCES` → 12 experiences across categories in `expCats`.
- `OFFERS` → packages with discount, price/oldPrice, nights, validity, `code` and associated `hotelId`. Offer CTAs preselect the hotel and apply the code in the booking wizard.
All are plain arrays — add, remove or reorder freely; filters and counts update automatically.

### Currency display
The header selector supports USD, EUR, GBP, AED, JPY and INR. Exchange multipliers live in `CURRENCIES` in `src/data/data.ts`; they are fixed demonstration values, not live quotes. Source prices remain USD, and the selected display preference is stored in localStorage. Replace the rates or connect a licensed live rate feed before production.

### Reviews, blog & FAQs
- `REVIEWS` is generated from a reviewer list — replace with your own sample (or real, verified) reviews and **keep the "sample demonstration content" labelling** until real reviews are connected.
- `ARTICLES` (12) — each has title, category, author, date, read time and 4 paragraphs of body copy used by the article template.
- `FAQS` — category/q/a objects driving the searchable accordion.

### Booking pricing rules
`calcPrice(roomPrice, nights, rooms, addons, guests, promo)` in `src/data/data.ts` returns a full itemised breakdown: room subtotal, add-ons (room-priced extras scale by room count; booking extras apply once), offer discount, 5% demo service charge, 12% demo taxes and total. Promo codes match the editable `OFFERS` array and apply only to their associated sample hotel. Adjust percentages and `ADDONS` there — the wizard, sticky summary and confirmation all read from this single function. Connect a real PMS/payment provider behind `confirm()` in `src/pages/Booking.tsx` for production.

The booking wizard keeps only property, dates, room count, add-ons and promo code as a resumable local draft. Guest details stay in React memory for the current page session and are not persisted.

Confirming the wizard writes a demo reservation (reference code, hotel, room, dates, guests, add-ons, promo code and estimated total) to `localStorage` under `luxestay-bookings`, shown on `/bookings` with "Book again" and remove actions. This is demonstration history only — no real reservation, payment or email exists.

### Recently viewed
Visiting any hotel detail page records its id (max 6, most recent first) under `luxestay-recent`, rendered as a "Recently viewed" strip near the top of the homepage with a clear control.

### Navigation & footer
Links live in the `NAV` array in `src/components/ui.tsx`; desktop has a "More" menu and mobile shows all pages. Footer columns, newsletter form and the required branding line — *"LuxeStay — Designed by PixelCoderStudio at Megamart."* — are in the `Footer` component.

### Images
All photography uses Pexels CDN URLs (`images.pexels.com`) collected in `IMG` and the `px()` helper. Replace with your own licensed hotel/destination photography (self-host in `public/images/` recommended for production) and keep descriptive `alt` text.

## Going live — connecting real services (optional)

This template is intentionally backend-free. For a production deployment you would typically:
1. Replace `src/data/data.ts` content with a CMS/API (or keep static content).
2. Wire `confirm()` in the booking wizard to your PMS (e.g. Mews, Cloudbeds, Opera) and a PCI-compliant payment provider (e.g. Stripe Checkout) — never collect raw card details yourself.
3. Connect the contact/newsletter forms to your email platform.
4. Add analytics, consent handling and real availability/rate feeds.

## Deployment

### Vercel
```bash
npm install -g vercel
vercel --prod
```
Or import the repo in the Vercel dashboard (framework: Vite, output: `dist`). React Router deep links work via Vercel's framework preset; if you self-host, add an SPA rewrite of `/* → /index.html`.

### Netlify
```bash
npm run build
npx netlify deploy --prod --dir=dist
```
For Netlify drag-and-drop or Git deployments use build command `npm run build` and publish directory `dist`. Add a `_redirects` file containing `/* /index.html 200` for client-side routing.

## Accessibility & SEO
- Semantic landmarks, labelled forms, visible `:focus-visible` gold outlines, skip-to-content link, keyboard-friendly lightbox/accordions/dialogs (`role`/`aria-modal`), image alt text, and `prefers-reduced-motion` support.
- Unique `<title>` per route (set in `src/App.tsx`) plus meta description; keep heading hierarchy (single `h1` per page).

## Licence (editable placeholder)
PixelCoderStudio grants the purchaser a non-exclusive licence to build **one end-client (or own-brand) production website** with this template. Redistribution, resale or public sharing of the source template (in whole or substantial part) is not permitted. Replace this paragraph with your final licence terms before commercial distribution. © PixelCoderStudio at Megamart.

---

Questions about customisation? Start with `src/data/data.ts` — almost every word and number on the site flows from there.
"# LuxeStay" 
