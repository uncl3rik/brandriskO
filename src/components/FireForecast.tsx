import type { CSSProperties } from "react";
import type { ForecastDay } from "@/lib/types";

const dayLabel = (date: string) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm", weekday: "short", day: "numeric", month: "short" }).format(new Date(`${date}T12:00:00Z`));
const colors = ["#d8ddd5", "#b4d894", "#d9dc8e", "#f3cf83", "#edab78", "#ef9a84", "#ef8c87"];

export function FireForecast({ forecast, checkedAt }: { forecast: ForecastDay[]; checkedAt: string }) {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm" }).format(new Date(checkedAt));
  const days = [...new Map(forecast.map(day => [day.date.slice(0, 10), day])).entries()]
    .filter(([date]) => /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= today)
    .sort(([a], [b]) => a.localeCompare(b)).slice(0, 6);
  const hasRisk = days.some(([, day]) => day.level !== null);

  return <section className="section fire-forecast" aria-labelledby="forecast-heading">
    <h2 id="forecast-heading">Brandrisk de närmaste dagarna</h2>
    {hasRisk ? <div className="fire-forecast-days">
      {days.map(([date, day]) => <article className="fire-forecast-day" key={date} style={{ "--day-risk": colors[day.level ?? 0] ?? colors[0] } as CSSProperties}>
        <h3><time dateTime={date}>{date === today ? "Idag" : dayLabel(date)}</time></h3>
        <p className="forecast-level">{day.level ?? "–"}<span>{day.level !== null ? "av 6" : "Uppgift saknas"}</span></p>
        <p className="forecast-risk-name">{day.level !== null ? day.name : "Ingen riskprognos"}</p>
        {day.level !== null && day.description && <details><summary>Myndighetens råd</summary><p>{day.description}</p></details>}
      </article>)}
    </div> : <p className="forecast-context">Ingen brandriskprognos är tillgänglig för de kommande dagarna. Saknade uppgifter innebär inte låg risk. Kontrollera lokala förhållanden och aktuella beslut inför eldning.</p>}
  </section>;
}
