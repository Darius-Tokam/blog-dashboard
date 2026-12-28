"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, PencilLine, Printer } from "lucide-react";
import { metrics, periods } from "@/lib/seo-report";
import styles from "@/app/rapport-seo-automatique/print.module.css";

const sample = {
  name: "Atelier de vélos à Lévis", end: "2026-06-28",
  previous: metrics("120", "3000", "8,6"), current: metrics("144", "4000", "7,1"),
  change: "Le 2 juin, l’atelier a ajouté ses tarifs à la page des mises au point.",
  next: "Comparer les clics sur cette page aux réservations en ligne avant de modifier le titre.",
};
const fields = [
  ["clicks", "Clics"], ["impressions", "Impressions"], ["position", "Position moyenne (facultatif)"],
] as const;
const buttons = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 font-semibold text-sm focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-[.97] motion-safe:transition";
const primary = buttons + " bg-emerald-400 text-zinc-950 hover:bg-emerald-300";
const secondary = buttons + " border border-white/20 text-zinc-100 hover:bg-white/10";
const input = "mt-1.5 w-full min-w-0 rounded-lg border border-white/20 bg-zinc-950 px-3 py-2.5 text-base text-zinc-50 focus-visible:ring-2 focus-visible:ring-emerald-300";
const format = new Intl.NumberFormat("fr-CA", { maximumFractionDigits: 2 });

function figures(n: number | null, unit = "", delta = false) {
  if (n === null) return "n.d.";
  if (n !== 0 && Math.abs(n) < 0.005) return (n < 0 ? "−" : delta ? "+" : "") + "< 0,01" + unit;
  return (delta && n > 0 ? "+" : "") + format.format(n) + unit;
}

function takeaway(report: typeof sample) {
  const { previous: a, current: b } = report;
  if (!b.impressions) return "Aucune impression sur la période récente. Vérifie les filtres et l’indexation des pages concernées.";
  if (!a.impressions) return "Premières impressions sur les deux périodes comparées. Vérifie quelles pages apparaissent dans Google.";
  if (!b.clicks) return "Aucun clic sur la période récente. Regarde quelles requêtes affichent tes pages et à quelle position.";
  if (b.clicks > a.clicks && b.ctr! < a.ctr!) return "Les clics augmentent et le taux de clics baisse. Regarde quelles nouvelles requêtes ont généré des impressions.";
  if (b.clicks < a.clicks) return "Les clics reculent. Compare les pages qui en ont perdu le plus, puis leurs requêtes.";
  if (b.clicks === a.clicks) return "Le nombre de clics reste stable. Vérifie si les pages qui attirent ces clics ont changé.";
  return "Les clics progressent. Vérifie sur quelles pages ils ont mené à une réservation ou à une demande.";
}

export function SeoReport() {
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);
  const [report, setReport] = useState(sample);
  const [error, setError] = useState("");
  const [end, setEnd] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const alert = useRef<HTMLParagraphElement>(null);
  useEffect(() => setReady(true), []);

  function switchView(edit: boolean) {
    setError("");
    setEditing(edit);
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true });
      title.current?.scrollIntoView({ block: "start" });
    });
  }

  function build(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    let part = "";
    try {
      periods(end);
      if (end < "2000-03-01" || end >= new Date().toLocaleDateString("sv-SE")) {
        throw new Error("Choisis une date passée pour terminer tes deux périodes.");
      }
      part = "Période précédente. ";
      const previous = metrics(read("clicks0"), read("impressions0"), read("position0"));
      part = "Période récente. ";
      const current = metrics(read("clicks1"), read("impressions1"), read("position1"));
      setReport({ name: read("name") || "Mon site", end, previous, current, change: read("change"), next: read("next") });
      switchView(false);
    } catch (e) {
      setError(part + (e instanceof Error ? e.message : "Vérifie les valeurs saisies."));
      requestAnimationFrame(() => alert.current?.focus());
    }
  }

  const { previous, current } = report;
  const dates = periods(report.end);
  const ranges = end && /^\d{4}-\d{2}-\d{2}$/.test(end) ? periods(end) : null;
  const example = report === sample;
  const entries = [
    ["Clics", previous.clicks, current.clicks, "", ""],
    ["Impressions", previous.impressions, current.impressions, "", ""],
    ["Taux de clics", previous.ctr, current.ctr, " %", " pt"],
    ["Position moyenne", previous.position, current.position, "", ""],
  ] as const;

  return (
    <section id="modele" aria-labelledby="titre-rapport" className={styles.panel + " mx-auto max-w-4xl scroll-mt-20 px-4 md:px-6"}>
      <div className="rounded-2xl border border-emerald-400/25 bg-zinc-900/70 p-4 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-wider font-mono text-emerald-300">
              {editing ? "Données de Search Console" : example ? "Exemple fictif · Canada" : "Rapport de référencement · Canada"}
            </p>
            <h2 ref={title} id="titre-rapport" tabIndex={-1} className="mt-2 scroll-mt-28 text-xl sm:text-2xl font-semibold tracking-tight [overflow-wrap:anywhere]">
              {editing ? "Compare deux périodes de 28 jours" : report.name}
            </h2>
          </div>
          {ready && !editing && <button className={primary + " shrink-0"} type="button" onClick={() => switchView(true)}>
            <PencilLine size={16} aria-hidden="true"/>{example ? "Saisir mes chiffres" : "Modifier mes chiffres"}
          </button>}
        </div>

        {ready && <form hidden={!editing} onSubmit={build} autoComplete="off" noValidate>
          <p className="mt-4 text-sm leading-relaxed text-zinc-300">Dans Performances, choisis Web et Canada. Garde le même site, les mêmes pages et appareils. Copie les totaux du graphique pour chaque période. Les données restent dans cet onglet.</p>
          <div className="my-5 grid gap-4 text-sm sm:grid-cols-2">
            <label className="min-w-0">Titre du rapport (facultatif)<input className={input} name="name" maxLength={62} placeholder="Nom de ton site ou de ta page"/></label>
            <label className="min-w-0">Dernier jour complet dans Google<input className={input + " [color-scheme:dark]"} type="date" name="end" required value={end} onChange={e=>setEnd(e.target.value)} /></label>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {["Période précédente", "Période récente"].map((period, i) => <fieldset key={period} className="min-w-0 rounded-xl border border-white/15 p-4">
              <legend className="px-2 font-semibold">{period}</legend>
              {ranges && <p className="text-sm text-emerald-300">{ranges[i*2]} au {ranges[i*2+1]}</p>}
              {fields.map(([key, label]) => <label key={key} className="mt-3 block text-sm">{label}
                <input className={input} name={key+i} inputMode={key === "position" ? "decimal" : "numeric"} required={key !== "position"} maxLength={20}/>
              </label>)}
            </fieldset>)}
          </div>
          <label className="mt-4 block text-sm">Travail réalisé et date (facultatif)<textarea name="change" className={input} rows={2} maxLength={200}/></label>
          <label className="mt-3 block text-sm">Prochaine action (facultatif)<textarea name="next" className={input} rows={2} maxLength={200}/></label>
          {error && <p tabIndex={-1} ref={alert} role="alert" className="my-3 text-amber-200">{error}</p>}
          <div className="mt-5 flex flex-wrap gap-3">
            <button className={primary} type="submit">Créer mon rapport <ArrowRight size={16} aria-hidden="true"/></button>
            <button className={secondary} type="button" onClick={()=>switchView(false)}>Annuler</button>
          </div>
        </form>}
        {!editing && <div className="mt-5 demo-panel-in">
          <p className="text-sm leading-6 text-zinc-300">Google Search Console · Web · Canada<br/>
            Avant · <span className="whitespace-nowrap">{dates[0]} au {dates[1]}</span><br/>
            Après · <span className="whitespace-nowrap">{dates[2]} au {dates[3]}</span>
          </p>
          <table className="mt-5 w-full table-fixed text-right tabular-nums text-xs sm:text-base">
            <caption className="sr-only">Comparaison de deux périodes de 28 jours</caption>
            <thead className="text-zinc-400"><tr>{["Indicateur","Avant","Après","Écart"].map(label=>
              <th key={label} scope="col" className="pb-2 first:w-[31%] first:text-left font-normal">{label}</th>)}</tr></thead>
            <tbody>{entries.map(([label, a, b, unit, deltaUnit]) =>
              <tr key={label} className="border-t border-white/10 [overflow-wrap:anywhere]">
                <th className="text-left font-medium py-3" scope="row">{label}</th>
                <td className="text-zinc-300">{figures(a,unit)}</td>
                <td className="font-semibold">{figures(b,unit)}</td>
                <td className="text-zinc-200">{figures(a === null || b === null ? null : b-a,deltaUnit,true)}</td>
              </tr>)}</tbody>
          </table>
          <p className="text-xs leading-5 text-zinc-400">Un chiffre plus bas indique une meilleure position. Le taux varie en points de pourcentage. « n.d. » signifie que le calcul ou la donnée manque.</p>
          <p className="my-5 rounded-xl border-l-2 border-emerald-400 bg-emerald-500/5 p-4 leading-relaxed">{takeaway(report)}</p>
          {report.change && <p className="text-sm leading-6 [overflow-wrap:anywhere]"><strong>Travail réalisé. </strong>{report.change}</p>}
          {report.next && <p className="mt-2 text-sm leading-6 [overflow-wrap:anywhere]"><strong>Prochaine action. </strong>{report.next}</p>}
          {ready && <div className="mt-5 flex flex-wrap items-center gap-3 print:hidden">
            <button type="button" className={secondary} onClick={() => {
              try { window.print(); } catch { setError("Ouvre le menu du navigateur et choisis Imprimer."); }
            }}><Printer size={17} aria-hidden="true"/>Imprimer ou enregistrer en PDF</button>
            {example && <span className="text-xs text-zinc-400">Les chiffres de cet exemple sont fictifs.</span>}
          </div>}
          {error && <p role="alert" className="mt-3 text-amber-200">{error}</p>}
          <noscript>Utilise la commande Imprimer du navigateur pour conserver l’exemple. Active JavaScript pour calculer ton propre rapport.</noscript>
        </div>}
      </div>
    </section>
  );
}
