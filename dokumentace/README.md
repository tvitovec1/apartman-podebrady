# Spa & Fountain Poděbrady

Dvojjazyčný prezentační web apartmánu Spa & Fountain v Poděbradech. Web představuje apartmán, galerii, ověřená hodnocení hostů a tipy pro pobyt v Poděbradech. Rezervace probíhá externě přes Booking.com.

## Technologie

- Next.js 15 (App Router)
- React 19
- TypeScript
- Next.js Image a Sharp pro optimalizaci obrázků
- vlastní datová lokalizace pro češtinu a britskou angličtinu
- volitelná analytika Google Analytics 4 se souhlasem uživatele

## Struktura

- `app/` – stránky, metadata, globální styly, sitemap a robots
- `components/` – sdílené interaktivní komponenty
- `lib/i18n.ts` – všechny české a anglické texty
- `lib/site.ts` – doména, Booking.com URL, kontakt a seznam fotografií galerie
- `public/images/` – pouze obrázky používané webem
- `FOTO/` – zdrojové originály fotografií; složka není součástí Gitu
- `archive/` – starší dokumentace, návrhy a nepoužívané historické assets

## Lokální spuštění

Požadavky: Node.js 20 nebo novější a npm.

```bash
npm ci
npm run dev
```

Web bude dostupný na:

- `http://localhost:3000/cs`
- `http://localhost:3000/en`

Kořenová URL `/` přesměruje na českou verzi.

## Konfigurace

Zkopírujte `.env.example` do `.env.local` a podle potřeby nastavte:

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_BOOKING_URL=https://www.booking.com/...
```

Bez `NEXT_PUBLIC_GA_ID` se analytika nenačte. Bez `NEXT_PUBLIC_BOOKING_URL` se použije výchozí Booking.com URL z `lib/site.ts`.

## Kontroly a production build

```bash
npm run lint
npm run build
npm start
```

`npm run lint` v současnosti provádí striktní TypeScript kontrolu. Projekt zatím nemá samostatnou automatizovanou testovací sadu ani ESLint konfiguraci.

Podrobný postup nasazení je v [DEPLOYMENT.md](./DEPLOYMENT.md), běžná správa obsahu v [MAINTENANCE.md](./MAINTENANCE.md) a historie verzí v [CHANGELOG.md](./CHANGELOG.md).
