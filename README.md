# Villa Engracia Suites: Website

Marketing and booking-enquiry website for **Villa Engracia Suites (V.E.S)**, a hotel with accommodation, restaurant and bar in High Cost, Kaduna, Nigeria.

> *The Place of Luxury and Comfort*

- **Live site:** https://engracia-black.vercel.app
- **Client:** Villa Engracia Suites, RC 3769855
- **Built by:** [Swift Digital Services](https://wa.me/2348165212254)

---

## Overview

A fast, mobile-first, single-page website with a white background and gold and red accents, designed to present the hotel professionally and turn visitors into WhatsApp bookings.

### Sections

1. **Hero:** full-screen, auto-rotating slideshow of the hotel's exterior, with a booking bar that opens WhatsApp
2. **Highlights:** accommodation, 24/7 service, restaurant and bar, secure parking
3. **About:** short story of the hotel
4. **Rooms:** Deluxe, Super Deluxe and Executive Suite, each with photos, price per night and a "Reserve via WhatsApp" button
5. **Dining and Bar:** rooftop lounge, restaurant and bar
6. **Amenities** and **Parking and Security**
7. **Gallery:** filterable photo grid with a lightbox
8. **Guest reviews**
9. **Location and Contact:** embedded Google Map, call and WhatsApp buttons, contact form that sends to WhatsApp
10. **Footer:** address, phone numbers, email, Instagram, RC number and developer credit

### Rooms and prices

| Room | Price per night |
|---|---|
| Deluxe | ₦35,000 |
| Super Deluxe | ₦40,000 |
| Executive Suite | ₦55,000 |

---

## Tech stack

- [Next.js](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS (via PostCSS)
- shadcn/ui components (`components.json`)
- pnpm for package management
- Deployed on [Vercel](https://vercel.com/); initial code generated with [v0](https://v0.app/)

---

## Project structure

```
app/          Pages, layout, global styles and metadata
components/   Reusable UI and page sections
lib/          Site configuration and helpers
public/       Images (hotel photos, logo, favicon)
```

All hotel content (name, address, phone numbers, email, Instagram, room names, prices, map coordinates) is kept in a central `siteConfig` object in the codebase, so it can be edited in one place without touching the page components.

---

## Getting started

**Requirements:** Node.js 18.18 or newer and pnpm.

```bash
# install dependencies
pnpm install

# start the dev server at http://localhost:3000
pnpm dev

# production build
pnpm build

# run the production build locally
pnpm start
```

---

## Updating content

| To change | Edit |
|---|---|
| Room names, prices, descriptions | `rooms` in `siteConfig` |
| Phone numbers, email, social links | `siteConfig` |
| Map location | `lat`, `lng` and `mapsUrl` in `siteConfig` |
| Photos and logo | Files in `public/`, then update the matching paths |

**Hotel details**

- Address: 15A Bourmediene Road, High Cost, Kaduna, Nigeria
- Phones: 09063129141, 07019539957
- Email: villaengraciasuites@gmail.com
- Instagram: [@villaengracia](https://instagram.com/villaengracia)
- Map coordinates: 10.4614414, 7.4448113 ([Google Maps](https://maps.app.goo.gl/o23vDN3HkyxjB22Q9))

---

## SEO

- Page metadata and Open Graph tags
- JSON-LD `Hotel` schema with address, phone, price range, amenities, geo coordinates and social profile
- Descriptive alt text on all images

---

## Deployment

The site deploys to Vercel from the `main` branch. Every push to `main` updates production; other branches create preview deployments.

To connect a custom domain: Vercel dashboard, Project, Settings, Domains.

---

## License and ownership

Private repository. Code, design and photos are prepared for Villa Engracia Suites. Do not reuse or redistribute without permission.

---

Built by **Swift Digital Services**. WhatsApp: 0816 521 2254
