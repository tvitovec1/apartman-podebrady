# Údržba

## Úprava textů

Všechny texty hlavní stránky, navigace, galerie, recenzí, cookie lišty, patičky a stránky ochrany soukromí jsou v `lib/i18n.ts`.

- objekt `cs` obsahuje českou verzi,
- objekt `en` obsahuje britskou angličtinu,
- obě jazykové verze musí zachovat stejné klíče a stejnou strukturu.

Po změně vždy zkontrolujte obě URL (`/cs` a `/en`) a spusťte `npm run lint`.

## Úprava základních údajů

Soubor `lib/site.ts` obsahuje:

- `SITE_URL` – produkční doménu,
- `BOOKING_URL` – výchozí Booking.com odkaz,
- `EMAIL` – kontaktní e-mail,
- `apartmentImages` – pořadí obrázků v galerii apartmánu.

Booking.com URL lze při nasazení přepsat proměnnou `NEXT_PUBLIC_BOOKING_URL`.

## Výměna obrázků

Produkční obrázky patří do `public/images/`. Při výměně:

1. zachovejte popisný název souboru a vhodný formát (`.webp`, `.jpg` nebo `.png`),
2. aktualizujte cestu v `lib/site.ts`, `components/discover-podebrady.tsx` nebo příslušné stránce,
3. upravte český i anglický alt text v `lib/i18n.ts`,
4. zkontrolujte ořez na desktopu i mobilu,
5. nepřidávejte do `public/` nepoužívané zálohy.

Zdrojové fotografie se uchovávají ve `FOTO/`. Historické exporty patří do `archive/assets/`, ne do `public/images/`.

## Recenze hostů

Recenze jsou v `lib/i18n.ts` pod `reviews.items`. Zachovejte jméno hosta, zemi, odpovídající vlajku a věrný význam citace. Vlajky jsou v `public/images/flags/`.

## Přidání fotografie do sekce Poděbrad

Seznam souborů a ikon je v `components/discover-podebrady.tsx`; titulky, popisy a alt texty jsou v `lib/i18n.ts` pod `discover`. Počet alt textů musí odpovídat počtu obrázků dané kategorie.

## Analytika a cookies

GA4 se aktivuje pouze při nastaveném `NEXT_PUBLIC_GA_ID` a po souhlasu uživatele. Logiku spravuje `components/analytics.tsx`, cookie lištu `components/site-client.tsx`.

## Pravidelná kontrola

Před publikací změn spusťte:

```bash
npm ci
npm run lint
npm run build
```

Projekt zatím nemá samostatnou testovací sadu. Kritické interakce je proto nutné ověřit ručně podle kontrolního seznamu v `DEPLOYMENT.md`.

## Archiv

`archive/` není součást runtime webu. Obsahuje staré textové podklady, designové reference a nepoužívané historické obrázky. Soubory z archivu vraťte do produkce pouze po aktualizaci kódu a následné kontrole buildu.

Kontrolní seznam pro publikaci je v [DEPLOYMENT.md](./DEPLOYMENT.md).
