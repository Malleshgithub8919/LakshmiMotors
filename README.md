# Lakshmi Motors Group

Responsive React + Vite website for Lakshmi Motors Group and its four automotive businesses in Jangareddygudem.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vercel settings: Framework Preset **Vite**, Build Command **`npm run build`**, Output Directory **`dist`**, Install Command **`npm install`**.

## Pages

- `/` — Home
- `/about` — About Lakshmi Motors and its business divisions
- `/services` — Four business categories and service enquiries
- `/services/lakshmi-motors` — Repairs, maintenance and vehicle care
- `/services/spare-parts` — Spare parts, accessories and replacement-part enquiries
- `/services/digital-motors` — Meter, key and diagnostics enquiries
- `/services/lm-car-zone` — Used-car enquiries without fabricated listings
- `/gallery` — Automotive photo gallery with image preview
- `/contact` — Phone links, both locations, business hours and enquiry form

The earlier `/spare-parts`, `/digital-motors`, `/used-cars` and `/lm-car-zone` paths redirect to their dedicated business pages.

## Business details

The site displays Lakshmi Motors, Laxmi Motors Spare Parts, Lakshmi More Digital Motors and LM Car Zone as associated businesses. Both supplied Jangareddygudem addresses, all three supplied contact numbers and daily hours (9:00 AM–10:00 PM) are shown.

## WhatsApp configuration

WhatsApp uses the number supplied for the business (`919912624071`). It can be overridden with `VITE_WHATSAPP_NUMBER` using digits only in the local environment or Vercel project settings. Enquiries open as pre-filled messages in WhatsApp; customers review and choose whether to send them. The site does not send or store enquiry form data.

## Content notes

- “Crocodile Paint Both Chamber” is preserved as supplied; confirm its technical meaning with the business owner.
- Automotive photographs are illustrative and are not presented as completed customer work or live used-car listings.
- No prices, inventory, awards, certifications, customer statistics or social accounts are claimed.
- Maps use address-based Google Maps searches; exact coordinates are not supplied.
- `public/robots.txt` permits crawling. A sitemap and canonical URLs should be added once the production domain is known.
- The project is frontend-only and does not use a backend or database.
