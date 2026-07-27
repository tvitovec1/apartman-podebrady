# Nasazení

Projekt je standardní Next.js aplikace s Node.js serverem. Není vázaný na konkrétní hostingovou platformu.

## Před nasazením

1. Použijte podporovanou LTS verzi Node.js (doporučeno Node.js 20 nebo novější).
2. Nainstalujte přesné verze dependencies:

   ```bash
   npm ci
   ```

3. Nastavte produkční proměnné prostředí:

   - `NEXT_PUBLIC_BOOKING_URL` – ověřená URL nabídky na Booking.com
   - `NEXT_PUBLIC_GA_ID` – volitelné GA4 Measurement ID

4. Ověřte doménu, e-mail a výchozí Booking.com URL v `lib/site.ts`.
5. Spusťte kontroly:

   ```bash
   npm run lint
   npm run build
   ```

## Spuštění produkční verze

Po úspěšném buildu:

```bash
npm start
```

Hosting musí spustit Node.js proces a předávat veřejný provoz na port nastavený prostředím. Složka `.next` vzniká při buildu a neukládá se do Gitu.

## Kontrola po nasazení

Ověřte:

- `/` přesměruje na `/cs`,
- fungují `/cs`, `/en`, `/cs/privacy` a `/en/privacy`,
- přepínač jazyků zachová otevřenou sekci,
- navigace a mobilní menu odkazují na správné sekce,
- galerie a obě lightbox galerie fungují myší i klávesnicí,
- všechny rezervační odkazy otevřou správnou Booking.com stránku v nové kartě,
- metadata, canonical URL, `hreflang`, `/robots.txt` a `/sitemap.xml` odpovídají produkční doméně,
- po udělení souhlasu se načte GA4; bez souhlasu se analytika nenačte,
- nevzniká horizontální posun na běžných mobilních a desktopových šířkách.

## Návrat k předchozí verzi

Vraťte aplikaci na předchozí ověřený Git commit nebo předchozí deployment. Historické návrhy a původní upravované fotografie jsou uložené v `archive/`; zdrojové originály zůstávají ve `FOTO/`.

Pokyny pro běžnou správu obsahu jsou v [MAINTENANCE.md](./MAINTENANCE.md).
