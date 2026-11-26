import type { CSSProperties } from "react";
import Link from "next/link";
import { FireConditions } from "@/components/FireConditions";
import { FireForecast } from "@/components/FireForecast";
import { useWeather } from "@/components/useWeather";
import type { FireStatus, PlaceKind, ProhibitionStatus } from "@/lib/types";
import { AlertIcon, CheckIcon, ExternalIcon, PinIcon } from "@/components/Icons";

const COLORS = ["#a9b6af", "#9bd487", "#d1d86c", "#f0c35e", "#f09a45", "#e45e3f", "#f16b62"];
const riskColor = (level: number | null) => COLORS[level ?? 0] ?? COLORS[0];
const statusColor = (status: ProhibitionStatus) => status === "none" ? "#177a4c" : status === "unknown" ? "#687a72" : "#bf3b2f";
const formatTime = (value: string) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm", hour: "2-digit", minute: "2-digit" }).format(new Date(value));
// The API supplies forecast timestamps without an offset. Show the source time
// literally instead of silently interpreting it in the visitor's timezone.
const sourceTime = (value: string) => value.replace("T", " ").slice(0, 16);

export function FireResult({ data, locationKind, onReset }: { data: FireStatus; locationKind: PlaceKind | "gps"; onReset: () => void }) {
  const { weather, failed } = useWeather(data.location.latitude, data.location.longitude, data.checkedAt);
  const level = data.risk.level;
  const color = riskColor(level);
  const status = data.prohibition.status;
  const area = [data.location.municipality !== data.location.name ? data.location.municipality : null, data.location.county].filter(Boolean).join(" · ");

  return <>
    <section className="hero result-hero" aria-labelledby="result-place">
      <div className="hero-inner">
        <div className="place-row">
          <div className="place-label"><PinIcon size={22} /><div><h1 id="result-place" tabIndex={-1}>Brandrisk {locationKind === "gps" ? "på din plats" : `i ${data.location.name}`}</h1>{locationKind === "gps" && <p>{data.location.name}</p>}{area && <p>{area}</p>}<p>{locationKind === "gps" ? "Gäller din GPS-position." : locationKind === "settlement" ? "Gäller ortens centrum, inte hela orten." : locationKind === "municipality" ? "Gäller kommunens sökpunkt, inte hela kommunen." : "Gäller den valda sökpunkten, inte hela området."}</p></div></div>
          <button className="change-button" type="button" onClick={onReset}>Byt plats</button>
        </div>
        {level !== null ? <div className="risk-grid" style={{ "--risk-color": color } as CSSProperties}>
          <div className="risk-number">{level}</div>
          <div>
            <p className="risk-kicker">Sammanvägd brandrisk</p>
            <h2 className="risk-title">{data.risk.name}</h2>
            <div className="risk-scale" role="img" aria-label={`Brandrisknivå ${level} av 6`}>
              {[1, 2, 3, 4, 5, 6].map((step) => <span className={`scale-segment ${step <= level ? "active" : ""}`} key={step} aria-hidden="true" />)}
            </div>
          </div>
        </div> : <div className="risk-missing"><p className="risk-kicker">Sammanvägd brandrisk</p><h2>Brandriskprognos saknas</h2><p>Ingen aktuell risknivå finns för platsen. Det betyder inte att brandrisken är låg.</p><Link href="/brandrisknivaer">Om brandrisk och prognosens tillgänglighet</Link></div>}
        {data.risk.description && (level !== null
          ? <p className="current-advice">{data.risk.description}</p>
          : <details className="risk-missing-source"><summary>Myndighetens information om brandrisk</summary><p>{data.risk.description}</p></details>)}
      </div>
    </section>

    <div className="content">
      <section aria-labelledby="prohibition-heading">
        <div className="prohibition-card" style={{ "--status-color": statusColor(status) } as CSSProperties}>
          <div className="status-icon">{status === "none" ? <CheckIcon /> : <AlertIcon />}</div>
          <div>
            <h2 id="prohibition-heading">{data.prohibition.title}</h2>
            <p>{data.prohibition.description || "Kontrollera alltid lokala beslut innan du eldar eller grillar utomhus."}</p>
            <Link className="source-link" href="/eldningsforbud">Så tolkar du status för eldningsförbud</Link>
            {data.prohibition.sourceUrl && <a className="source-link" href={data.prohibition.sourceUrl} target="_blank" rel="noopener noreferrer">Se information från ansvarig myndighet <ExternalIcon /></a>}
          </div>
        </div>
        <p className="checked">Förbudskontroll: {formatTime(data.checkedAt)} svensk tid{data.prohibition.authority ? ` · Källa för beslut: ${data.prohibition.authority}` : ""}</p>
        {(data.risk.issuedAt || (data.risk.validFrom && data.risk.validTo)) && <details className="result-source"><summary>Prognosens tid och giltighet</summary>
          {data.risk.issuedAt && <p>Utfärdad: {sourceTime(data.risk.issuedAt)}. Prognosuppgifter kan vara cachade i upp till 10 minuter.</p>}
          {data.risk.validFrom && data.risk.validTo && <p>Prognosperiod: {sourceTime(data.risk.validFrom)}–{sourceTime(data.risk.validTo)} (myndighetens tidsangivelser).</p>}
        </details>}
      </section>

      <FireForecast forecast={data.forecast} checkedAt={data.checkedAt} />
      <FireConditions weather={weather} failed={failed} />

      {level !== null && <section className="section explain-grid" aria-labelledby="meaning-heading">
        <div><h2 id="meaning-heading">Vad betyder brandrisken?</h2></div>
        <div><p>Brandrisknivån beskriver hur lätt en brand kan starta och sprida sig i skog och mark. Den är en prognos och kan variera lokalt. Följ alltid rådet för den aktuella nivån.</p>{data.risk.description && <p className="mt-4 font-medium text-[var(--ink)]">{data.risk.description}</p>}<Link className="source-link" href="/brandrisknivaer">Läs om brandrisknivåerna och prognosen</Link></div>
      </section>}

      <aside className="section safety" aria-labelledby="safety-heading">
        <h2 id="safety-heading">Kontrollera alltid innan du eldar</h2>
        <p>Inget registrerat förbud är inte samma sak som ett generellt tillstånd att elda. Lokala regler, tillfälliga beslut och eget ansvar gäller fortfarande. Informationen kommer från Brandrisk Ute och ersätter inte ansvarig myndighets beslut.</p>
      </aside>
    </div>
  </>;
}
