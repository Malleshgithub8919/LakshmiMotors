# Lakshmi Motors Website

Responsive React + Vite frontend starter for Lakshmi Motors, Jangareddygudem.

## Pages
- `/` - Home
- `/about` - About Us
- `/services` - Services
- `/gallery` - Gallery
- `/contact` - Contact Us

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. In the terminal run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Required business verification before publishing
Open `src/App.jsx` and update:
- `PHONE`: verified public business phone number.
- `WHATSAPP`: verified WhatsApp number, digits only, including country code (India: 91...).
- `MAP_QUERY`: exact verified business address or map pin description.

The Services page lists the 12 service categories and ECM/ECU capabilities requested for this site. Confirm each offering is available before publishing. The Services call-to-action uses the two phone numbers supplied for the page; verify both are current and callable.

## Images
The Gallery uses locally optimized photos supplied for the site. Other demo photos are loaded from Unsplash and require an internet connection. Replace any demo images with Lakshmi Motors' own approved photos before launch.

## Notes
- Frontend only; no backend or database.
- Enquiry form opens WhatsApp only after `WHATSAPP` is configured.
- No customer reviews, certifications, opening hours, or exact street address have been added.
