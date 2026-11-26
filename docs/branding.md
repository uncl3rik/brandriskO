# Logotyp och ikoner, 2026-11-07

Grafiken kommer från användarens `brandrisk-logo-filer.zip`. Originalen i SVG och PNG finns i `public/`, inklusive vita varianter för mörka bakgrunder.

- Sidhuvudet använder `public/brandrisk-logo.svg`, med symbol och ordmärke i originalets proportioner.
- `src/app/favicon.ico` och `src/app/icon.png` kommer från paketets favicon respektive `favicon-32.png`.
- `src/app/apple-icon.png` och `public/apple-touch-icon.png` använder paketets Apple-ikon.
- Manifestets `public/icon-512.png` använder appikonen från paketet. `public/icon-192.png` är en nedskalad version.
- `public/og.png` är en delningsbild på 1200 × 630 pixlar med den nya SVG-logotypen på webbplatsens cremefärgade bakgrund.

Next.js genererar ikonernas metadata från filerna i `src/app/`. Manifestikoner och delningsbilder använder versionsparametern `v=4` för att förnya cachelagrade bilder. Den tidigare logotypfilen har tagits bort.

## Gränssnitt, 2026-11-26

Uttrycket är ljust, sakligt och varmt. Logotypen behålls i original; skogsgrönt används för huvudåtgärder och resultat, medan bärnsten ger små accenter i ikoner och punkten i rubriken ”Innan du eldar.”. Brandriskens signalfärger reserveras för risknivåerna.

Geist används med lugnare rubrikvikter, generös radlängd och en gemensam skala för avstånd och hörnradier. Navigationens aktiva sida får en ljusgrön yta. Sökning, guider och resultat delar samma knappar, fokusmarkeringar och utfällbara detaljer. Små hoverrörelser stängs av vid reducerad rörelse.

Startsidan, guiderna och resultatet har granskats på dator och mobil, inklusive 320 px bredd. Höga risknivåer, skärpt förbud och en saknad prognosdag kontrollerades med tillfälliga exempeldata. Den tillfälliga granskningssidan ingår inte i appen.
