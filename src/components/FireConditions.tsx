import type { WeatherSummary } from "@/lib/weather-normalization";
import { windDirectionLabel } from "@/lib/wind";

const time = (date: string) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(date));
const clock = (date: string) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm", hour: "2-digit", minute: "2-digit" }).format(new Date(date));
const value = (n: number | null, unit: string) => n === null ? "Saknas" : `${new Intl.NumberFormat("sv-SE", { maximumFractionDigits: 1 }).format(n)}${unit}`;

export function FireConditions({ weather, failed }: { weather: WeatherSummary | null; failed: boolean }) {
  return <section className="section fire-conditions" aria-labelledby="conditions-heading">
    <h2 id="conditions-heading">Väder som påverkar brandrisken</h2>
    <p className="conditions-intro">Vind, luftfuktighet, nederbörd och temperatur påverkar brandförhållandena. Värdena är ett komplement till myndighetens brandriskprognos.</p>
    <div aria-live="polite">
      {!weather && <p className="weather-unavailable">{failed ? "Kompletterande väderuppgifter kunde inte hämtas. Brandrisk och förbudsstatus visas ovan." : "Hämtar kompletterande väderuppgifter…"}</p>}
      {weather && <>
        <p className="checked">Punktprognos · {time(weather.validAt)} · svensk tid</p>
        <dl className="fire-condition-values">
          <div><dt>Vind</dt><dd><strong>{value(weather.wind, " m/s")}</strong><span>{weather.wind === 0 ? "Vindstilla" : windDirectionLabel(weather.windDirection)}<br />Byvind {value(weather.gust, " m/s")}</span></dd></div>
          <div><dt>Luftfuktighet</dt><dd><strong>{value(weather.humidity, " %")}</strong><span>Relativ fuktighet i luften</span></dd></div>
          <div><dt>Nederbörd</dt><dd><strong>{value(weather.precipitation, " mm")}</strong><span>{weather.precipitationFrom ? <>Kl. {clock(weather.precipitationFrom)}–{clock(weather.validAt)}</> : "Tidsintervall saknas"}</span></dd></div>
          <div><dt>Temperatur</dt><dd><strong>{value(weather.temperature, " °C")}</strong><span>Lufttemperatur</span></dd></div>
        </dl>
        <p className="conditions-note">Luftfuktighet mäter inte markens torrhet. Nederbörden gäller angivet intervall, inte hela dygnet, och visar inte hur fuktig marken är.</p>
        <details className="conditions-source"><summary>Om uppgifterna från SMHI</summary>
          <p>Vinden anges med riktningen den kommer från. Byvind visar kortvariga vindtoppar. Värdena gäller närmaste prognostid inom tre timmar och används inte för att beräkna en egen brandrisknivå.</p>
          <p>Prognosen skapad {time(weather.issuedAt)}. Kan vara cachad i upp till 10 minuter. Avser SMHI:s närmaste prognospunkt: {weather.latitude.toFixed(3)}° N, {weather.longitude.toFixed(3)}° E. Lokala förhållanden kan skilja sig. Alla tider är svensk tid.</p>
          <p>Källa: <a href="https://opendata.smhi.se/metfcst/snow1gv1/">SMHI</a> · <a href="https://www.smhi.se/data/om-smhis-data/villkor-for-anvandning">CC BY 4.0</a>. Värden avrundade för visning. <a href="https://www.smhi.se/kunskapsbanken/meteorologi/vaderprognoser/brandriskprognoser">Så fungerar SMHI:s brandriskprognoser</a>.</p>
        </details>
      </>}
    </div>
  </section>;
}
