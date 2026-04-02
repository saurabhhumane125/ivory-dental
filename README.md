# Ivory Dental Clinic — Website

A high-converting, mobile-first, SEO-optimized landing page for Ivory Dental Clinic, Kalyan East.

## Tech Stack

- **HTML5** — Semantic markup with JSON-LD schema
- **CSS3** — Vanilla CSS with Custom Properties, mobile-first responsive
- **Vanilla JavaScript** — IntersectionObserver for lazy loading & sticky CTA
- **Google Fonts** — DM Sans, Inter, Noto Sans Devanagari
- **Google Maps Embed** — Lazy-loaded iframe

## Quick Start

```bash
# Serve locally
npx serve .
```

## File Structure

```
ivory-dental/
├── index.html          # Main page (all sections)
├── style.css           # Complete design system + responsive
├── script.js           # Nav shadow, sticky CTA, lazy map
├── assets/
│   ├── images/
│   │   ├── hero-clinic.png
│   │   ├── dr-anish.png
│   │   ├── og-share.png
│   │   └── favicon.svg
│   └── fonts/          # Fallback fonts (if CDN fails)
└── README.md
```

## Sections

1. **Top Bar** — Call + WhatsApp quick links
2. **Nav** — Sticky, logo + Book Now CTA
3. **Hero** — Trust badge, emotional headline, dual CTAs, trust pills
4. **Services** — Problem→solution row format, 6 services
5. **About Dr. Anish** — Personal bio, credentials, photo
6. **Results / Stats** — 4 impact stat cards
7. **Testimonials** — 3 Google review cards
8. **Booking** — Dark blue conversion section
9. **Location** — Lazy-loaded Google Map + address
10. **Footer** — Hindi name, address, copyright
11. **Sticky Mobile CTA** — Fixed bottom bar (mobile only, after hero scroll)

## CTAs

- **WhatsApp**: `https://wa.me/917977184633?text=Hi%20I%20want%20to%20book%20an%20appointment`
- **Phone**: `tel:+917977184633`

## Before Publishing

- [ ] Replace placeholder images with real clinic photos
- [ ] Test WhatsApp links on mobile
- [ ] Verify Google Maps loads correctly
- [ ] Run Lighthouse audit (target: 95+)
- [ ] Check Hindi text rendering
