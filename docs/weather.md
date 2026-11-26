# Väder som komplement till brandrisk

Brandrisk.info fokuserar på myndighetens sammanvägda brandrisk, registrerade eldningsförbud och brandriskprognos. Resultatet visar risknivån först och förbudsstatus separat. Saknad risknivå visas tydligt även utanför brandsäsongen och ersätts aldrig av ett väderbesked.

## Relevanta variabler

Vind (medelvind, riktning och byvind), relativ luftfuktighet, nederbörd och lufttemperatur visas efter brandriskprognosen som kompletterande uppgifter. Molnighet, vädersymboler, kompassillustration och allmänna väderprognoser för kommande dagar har tagits bort. Appen beräknar ingen egen risknivå från vädret.

SMHI beskriver nederbörd, temperatur, vindhastighet och relativ luftfuktighet som indata i sina brandriskmodeller, tillsammans med bland annat solstrålning och snötäcke. Komplementet här är en punktprognos och visar inte samtliga modellindata: https://www.smhi.se/kunskapsbanken/meteorologi/vaderprognoser/brandriskprognoser

Luftfuktighet mäter luften, inte markens torrhet. Nederbörd visas i mm för det uttryckliga intervallet `intervalParametersStartTime`–`time`, aldrig som dygnssumma. Vindriktningen anger var vinden kommer från. Saknade och ogiltiga värden visas som saknade, aldrig som noll.

## Hämtning och giltighet

`POST /api/weather` validerar koordinater och avrundar dem till två decimaler före hämtning från SMHI SNOW1gv1. Bara de relevanta parametrarna begärs: `air_temperature`, `relative_humidity`, `wind_speed`, `wind_from_direction`, `wind_speed_of_gust` och `precipitation_amount_mean`. API-svaret innehåller en närliggande prognostid, utan daglig väderserie.

Hämtningen cachas i tio minuter och har åtta sekunders timeout. En prognos som inte längre är giltig ger ett försök att hämta färska data. Klienten hämtar komplementet separat, så ett väderfel inte blockerar brandrisk eller förbudsstatus. Inga API-nycklar behövs.

Normaliseringen väljer närmaste kommande prognostid inom tre timmar och avvisar prognoser skapade för mer än tolv timmar sedan. Prognostid, källtid, prognospunkt och attribution visas. Alla visade tider är svensk tid.

Brandriskprognosen för kommande dagar bygger enbart på Brandrisk Utes datum och risknivåer, upp till sex dygn. Finns inga användbara nivåer visas ett samlat saknas-besked. En enskild saknad dag bland tillgängliga prognosdagar markeras som saknad.

Källa och dokumentation: https://opendata.smhi.se/metfcst/snow1gv1/
Användningsvillkor: https://www.smhi.se/data/om-smhis-data/villkor-for-anvandning
