# BrandRisk – logotyp och gränssnitt

## Ny profil, 2026-11-26

Aktuell logotyp kommer från användarens `brandrisk-logo-mork.png`. Den oförändrade originalfilen finns i `public/brandrisk-logo-mork-original.png`. Originalet är bevarat. Både mörk och ljus logotypvariant behåller symbolens och ordmärkets former och proportioner.

Logotypens färger är hämtade direkt ur bilden:

- Kolsvart `#1c1917` för den ursprungliga mörka logotypvarianten, appikonerna och delningsbilden.
- Orange `#ea580c` för återhållsamma varumärkesdetaljer.
- Varmvitt `#faf8f4` för text på mörka ytor.

Gränssnittet behåller rubriken ”Innan du eldar.” och fokus på brandrisk, eldningsförbud och brandriskprognos. Risknivåernas gröna, gula och röda färger beskriver fortfarande risknivån; varumärkets orange färg används i logotypen, små ikoner och rubrikens punkt.

Geist, gemensamma avstånd, diskreta ikoner och hörnradier ger ett sakligt men varmt uttryck. Hoverrörelser stängs av vid reducerad rörelse. Dokumentet anger ljust färgschema. Manifestets ljusa startbakgrund matchar sidan och temafärgen följer det ljusa sidhuvudet.

## Ljust naturtema, 2026-11-28

Sidans huvudytor är varmvita (`#f6f7f2` och `#fffefb`), med dämpat gröna informationsytor (`#e9eee4`), skogsgrön text och skogsgröna huvudknappar (`#244d39`). Den aktiva navigationslänken har en ljusgrön bakgrund.

Sidhuvud och navigation använder samma varmvita yta som sidans kort. Den ljusa logotypvarianten har mörkgrön text och originalets orange flamma och Risk-del. Resultatets sammanfattning har samma ljusgröna bakgrund och mörkgröna text som övriga informationsytor. Risknivåns siffra har mörk text på sin färgkodade bakgrund och skalan har mörkgröna aktiva steg, så att den är läsbar även i det ljusa temat. Guider, sökfält, laddning och felmeddelanden använder samma färgpalett.

## Aktiva bildfiler

- Sidhuvud: `public/brandrisk-logo-ljus.svg`. Ett SVG-färgfilter återger den ursprungliga grafiken med varmvitt underlag och mörkgrön Brand-text. Orange symbol och Risk-text behåller originalets färg.
- Mörk variant: `public/brandrisk-logo-mork.png`, med tomrummet runt originalgrafiken beskuret.
- Symbol: `public/brandrisk-mark.png`, hämtad från samma original.
- Webbläsarikoner: `src/app/favicon.ico`, `src/app/icon.png` och `public/favicon-32.png`.
- Apple-ikoner: `src/app/apple-icon.png` och `public/apple-touch-icon.png`.
- Appikoner: `public/icon-192.png`, `public/icon-512.png` och `public/brandrisk-appikon-512.png`.
- Delningsbild: `public/og.png`, 1200 × 630 pixlar, med nya logotypen och ”Innan du eldar.”.

Ikonerna använder den nya flamsymbolen på logotypens mörka bakgrund. Bildfilerna förbereds med `pnpm assets:brand`; skriptet använder Sharp som ingår i Next.js-installationen och behåller originalgrafikens utseende. Inga nya bildbibliotek eller AI-genererade ersättningar behövs.

Next.js genererar ikonernas metadata från filerna i `src/app/`. Manifestikoner och delningsbild använder versionsparametern `v=5`. Äldre SVG- och PNG-original från det tidigare logotyppaketet finns kvar i `public/` men används inte för appens aktuella profil.
