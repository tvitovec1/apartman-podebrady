# Spa & Fountain Poděbrady

Premium bilingual landing page for Apartment Spa and Fountain Poděbrady, built with Next.js, React and TypeScript.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000/cs` or `http://localhost:3000/en`.

## Production

Set `NEXT_PUBLIC_GA_ID` to enable consent-gated GA4 analytics and `NEXT_PUBLIC_BOOKING_URL` to the exact official listing, then run:

```bash
npm run build
npm start
```

Before launch, confirm the production domain, contact email, and exact Booking.com property URL in `lib/site.ts`.

Source photographs remain untouched in `FOTO`. Selected, readably named copies are in `public/images` and are automatically served by Next.js in WebP or AVIF when supported.
