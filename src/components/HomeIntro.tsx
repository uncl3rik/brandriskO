import Link from "next/link";
import { FireIcon, PinIcon, ShieldIcon } from "@/components/Icons";

export function HomeIntro() {
  return <div className="content home-intro">
    <section className="home-explainer" aria-labelledby="check-heading"><div>
      <p className="article-kicker">Inför eldning utomhus</p>
      <h2 id="check-heading">Ett tydligt underlag inför eldning</h2>
      </div><div>
      <p>Brandrisknivån, eldningsförbudet och brandriskprognosen visas var för sig. Väderuppgifter som påverkar brandförhållandena finns som komplement.</p>
      <p className="point-note"><PinIcon size={16} /><span>Kontrollen gäller din valda punkt. Vid ortsökning är det vanligtvis ortens centrum, inte hela orten eller kommunen.</span></p>
      </div>
    </section>
    <div className="guide-grid">
      <section className="guide-card">
        <span className="guide-icon guide-icon-neutral"><ShieldIcon size={22} /></span>
        <h2>Är det eldningsförbud idag?</h2>
        <p>Förbudsstatus och brandrisk är olika uppgifter. Läs det lokala beslutet för att se vilka områden och aktiviteter som omfattas.</p>
        <Link href="/eldningsforbud">Läs om eldningsförbud</Link>
      </section>
      <section className="guide-card">
        <span className="guide-icon guide-icon-brand"><FireIcon size={22} /></span>
        <h2>Vad betyder risknivån?</h2>
        <p>Den sammanvägda nivån hjälper dig att tolka brandrisken. Läs den tillsammans med myndighetens råd och prognosens giltighetstid.</p>
        <Link href="/brandrisknivaer">Förstå brandrisknivåerna</Link>
      </section>
    </div>
    <section className="safety" aria-labelledby="home-safety">
      <h2 id="home-safety">Inget registrerat förbud är inget generellt tillstånd</h2>
      <p>Kontrollera aktuella beslut hos kommunen eller länsstyrelsen innan du eldar. Om uppgifter saknas visar tjänsten det, i stället för att ange att risken är låg eller att eldning är tillåten.</p>
      <Link className="source-link" href="/om">Så fungerar tjänsten och datakällorna</Link>
    </section>
  </div>;
}
