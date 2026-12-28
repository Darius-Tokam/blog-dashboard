"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowDown, Download, FileCheck2, FileUp, Loader2, RotateCcw } from "lucide-react";
import {
  compareReports, downloadText, inView, parseReport, type Change, type View,
} from "@/lib/rank-comparison";

const tap = "inline-flex items-center justify-center min-h-11 gap-2 rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300 active:scale-[.97] motion-safe:transition disabled:opacity-50 disabled:cursor-not-allowed";
const primary = tap + " bg-emerald-300 text-zinc-950 hover:bg-emerald-200";
const secondary = tap + " border border-white/20 text-zinc-100 hover:bg-white/10";
const inputStyle = "block w-full rounded-lg bg-zinc-950 px-3 py-2.5 text-base text-zinc-100 border border-white/15 focus-visible:outline-2 focus-visible:outline-emerald-300";
const views: View[] = ["all", "near", "down", "up", "missing"];

function example(fr: boolean) {
  const terms = fr
    ? ["location de vélos à Lévis", "réparation de vélo", "pistes cyclables à Lévis", "vélo électrique", "location à la semaine"]
    : ["bike rentals in Ottawa", "bike repair Ottawa", "Ottawa bike routes", "electric bike rentals", "weekly bike rental"];
  const csv = (data: string[]) => parseReport("Top queries,Clicks,Impressions,Position\n" +
    data.map((s,i) => s ? terms[i] + "," + s : "").filter(Boolean).join("\n"));
  return compareReports(csv(["12,480,5.6", "18,310,2.3", "8,140,6", "3,52,8.7"]),
    csv(["24,560,2.9", "11,328,4.1", "11,200,5", "", "4,119,8.3"]));
}

export function RankComparison({ fr }: { fr: boolean }) {
  useEffect(() => {
    if (fr) return;
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = "en-CA";
    return () => { root.lang = previous; };
  }, [fr]);
  const txt = (en: string, french: string) => fr ? french : en;
  const [older, setOlder] = useState<File>();
  const [newer, setNewer] = useState<File>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ demo: boolean; rows: Change[] }>();
  const [filter, setFilter] = useState<View>("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(20);
  const output = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const fmt = new Intl.NumberFormat(fr ? "fr-CA" : "en-CA", { maximumFractionDigits: 2 });
  const metric = (n?: number) => n == null ? "?" : fmt.format(n);
  const rows = result?.rows ?? [];
  const visible = rows.filter(r => inView(r, filter) && r.query.toLowerCase().includes(query.trim().toLowerCase()));
  const labels = {
    all: txt("All queries", "Toutes les requêtes"),
    near: txt("Just outside the top 3", "Près du top 3"),
    down: txt("Moved down", "En recul"),
    up: txt("Moved up", "En hausse"),
    missing: txt("Only one period", "Une seule période"),
  };

  function clear() {
    form.current?.reset();
    setOlder(undefined);
    setNewer(undefined);
    setError("");
    setResult(undefined);
  }

  function show(rows: Change[], demo: boolean) {
    setQuery("");
    setFilter("all");
    setLimit(20);
    setError("");
    setResult({ rows, demo });
    requestAnimationFrame(() => {
      output.current?.focus({ preventScroll: true });
      output.current?.scrollIntoView({ block: "start" });
    });
  }

  async function compare() {
    if (!older || !newer || busy) return;
    setBusy(true);
    setResult(undefined);
    setError("");
    let second = false;
    try {
      const read = async (file: File) => {
        if (!file.size || file.size > 2_000_000 || !/\.(csv|tsv)$/i.test(file.name)) throw new Error("format");
        return parseReport(await file.text());
      };
      const first = await read(older);
      second = true;
      const last = await read(newer);
      const changes = compareReports(first, last);
      if (changes.every(r => r.gain === 0 && r.after?.clicks === r.before?.clicks &&
          r.after?.impressions === r.before?.impressions)) {
        setError(txt("Both reports have identical values. Check your date ranges.",
          "Les deux rapports sont identiques. Vérifie les périodes choisies."));
        return;
      }
      show(changes, false);
    } catch {
      setError((second ? txt("Later file. ", "Fichier récent. ") : txt("Earlier file. ", "Fichier précédent. ")) +
        txt("Choose an extracted Queries CSV under 2 MB with one row per query, clicks, impressions and position.",
          "Choisis le CSV des requêtes décompressé de moins de 2 Mo. Il faut une ligne par requête avec les clics, les impressions et la position."));
    } finally {
      setBusy(false);
    }
  }

  function download() {
    try {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([downloadText(visible, fr)], { type: "text/csv;charset=utf-8" }));
      link.download = "gridar-" + (result?.demo ? "demo-" : "") + (fr ? "positions.csv" : "rankings.csv");
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    } catch {
      setError(txt("Download failed. Try again in a browser that supports local files.",
        "Téléchargement impossible. Essaie un navigateur qui accepte les fichiers locaux."));
    }
  }

  return <>
    <form ref={form} id="compare" aria-label={txt("Compare reports", "Comparer les rapports")}
      className="scroll-mt-4 hidden [@media(scripting:enabled)]:block rounded-2xl border border-white/15 bg-zinc-950/90 p-4 md:p-6 shadow-2xl"
      onSubmit={(event) => { event.preventDefault(); void compare(); }}>
      <div className="grid gap-3 sm:grid-cols-2">
        {[older, newer].map((file, i) => (
          <label key={i} className="relative cursor-pointer text-left p-3 rounded-xl min-w-0 border border-dashed border-white/25 hover:border-emerald-300 bg-white/5 active:scale-[.97] motion-safe:transition focus-within:ring-2 focus-within:ring-emerald-300">
            <span className="flex items-center gap-2 text-sm font-semibold text-white">
              {file ? <FileCheck2 size={17} className="text-emerald-300" /> : <FileUp size={17} className="text-emerald-300" />}
              {i === 0 ? txt("Earlier period", "Période précédente") : txt("Later period", "Période récente")}
            </span>
            <span className="mt-1 block truncate text-sm text-zinc-300">{file?.name ?? txt("Choose Queries.csv", "Choisir Requêtes.csv")}</span>
            <input className="absolute inset-0 h-full w-full cursor-pointer opacity-0" type="file" accept=".csv,.tsv"
              disabled={busy} onChange={e => {
                (i === 0 ? setOlder : setNewer)(e.target.files?.[0]);
                setError(""); setResult(undefined);
              }} />
          </label>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <button type="submit" className={primary} disabled={busy || !older || !newer}>
          {busy ? <Loader2 size={16} className="motion-safe:animate-spin" /> : <ArrowDown size={16}/>}
          {busy ? txt("Reading files", "Lecture en cours") : txt("Compare positions", "Comparer les positions")}
        </button>
        <button type="button" disabled={busy} className={secondary} onClick={() => { clear(); show(example(fr), true); }}>
          {txt("Try an example", "Essayer l’exemple")}
        </button>
        {(older || newer || result) && <button className={tap + " text-zinc-200"} disabled={busy} onClick={clear} type="button">
          <RotateCcw size={14} />{txt("Reset", "Effacer")}
        </button>}
      </div>
      {!result && error && <p role="alert" className="mt-3 text-sm text-amber-200">{error}</p>}
    </form>
    {result && createPortal(<section className="my-6 rounded-2xl border border-white/15 bg-zinc-950 p-4 text-left md:p-6" aria-labelledby="comparison">
      <h2 ref={output} id="comparison" tabIndex={-1} className="scroll-mt-6 text-xl font-semibold text-white outline-none">
        {result.demo ? txt("Example with fictional data", "Exemple fictif") : txt("Your query comparison", "Tes requêtes comparées")}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-zinc-300">
        {txt("A positive change means a better average position. A question mark means the query was missing from that file.",
          "Un gain positif indique une meilleure position moyenne. Un point d’interrogation signale une requête absente de ce fichier.")}
      </p>
      <div className="my-4 flex flex-wrap gap-2">
        {views.map(key => <button type="button" key={key} aria-pressed={filter === key}
          onClick={() => { setFilter(key); setLimit(20); }} className={filter === key ? primary : secondary}>
          {labels[key]} ({rows.filter(r => inView(r, key)).length})
        </button>)}
      </div>
      {filter === "near" && <p className="mb-3 text-sm text-emerald-200">
        {txt("Later average above 3 and up to 10, with the most impressions first.", "Moyenne récente supérieure à 3 et inférieure ou égale à 10, par impressions décroissantes.")}
      </p>}
      <input type="search" aria-label={txt("Filter queries", "Filtrer les requêtes")} placeholder={txt("Find a query", "Trouver une requête")}
        className={inputStyle} value={query} onChange={event => {setQuery(event.target.value);setLimit(20);}} />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span role="status" className="text-sm text-zinc-300">{txt("Matching queries", "Requêtes trouvées")} · {visible.length}</span>
        <button type="button" className={secondary} disabled={!visible.length} onClick={download}><Download size={15}/>{txt("Save filtered CSV", "Exporter la sélection")}</button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-amber-200">{error}</p>}
      <ol className="divide-y divide-white/10">
        {visible.slice(0, limit).map(row => (
          <li key={row.query} className="py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold text-white [overflow-wrap:anywhere]">{row.query}</h3>
              <span className={row.gain === null || row.gain === 0 ? "text-zinc-300" : row.gain > 0 ? "text-emerald-300" : "text-amber-300"}>
                {row.gain === null ? txt("No comparison", "Comparaison impossible")
                  : row.gain === 0 ? txt("Unchanged", "Stable") : (row.gain > 0 ? "+" : "") + metric(row.gain) + (Math.abs(row.gain) === 1 ? " place" : " places")}
              </span>
            </div>
            <dl className="mt-2 grid gap-y-2 text-sm sm:grid-cols-3">
              {(["position","clicks","impressions"] as const).map(key => <div key={key} className="flex flex-wrap justify-between gap-1 sm:block">
                <dt className="text-zinc-400">{key === "position" ? txt("Avg. position", "Position moy.") : key === "clicks" ? txt("Clicks", "Clics") : "Impressions"}</dt>
                <dd className="tabular-nums text-zinc-100">{metric(row.before?.[key])} → {metric(row.after?.[key])}</dd>
              </div>)}
            </dl>
          </li>
        ))}
      </ol>
      {visible.length > limit && <button type="button" className={secondary} onClick={() => setLimit(limit + 20)}>{txt("Show more", "Voir la suite")}</button>}
    </section>, document.getElementById("rank-results")!)}
  </>;
}
