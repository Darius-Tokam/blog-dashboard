"use client";

import { ArrowDownToLine, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { compareLocal, englishMetrics, localCsv, localNextCheck, metrics, type Pair } from "@/lib/local-seo";

const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold active:scale-[.97] motion-safe:transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300";
const columns = "grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-[minmax(0,1fr)_118px_118px] sm:items-center";
const sample: Pair[] = [["20","25"],["30","27"],["0","4"],["10","7"]];
const empty = () => metrics.map((): Pair => ["", ""]);
const format = (locale: string) => new Intl.NumberFormat(locale, { signDisplay: "exceptZero", maximumFractionDigits: 1 });
const formats = { en: format("en-CA"), fr: format("fr-CA") };

export function LocalComparison({ language = "fr" }: { language?: "fr" | "en" }) {
  const en = language === "en";
  const labels = en ? englishMetrics : metrics;
  const periods = en ? ["Before", "After"] : ["Avant", "Après"];
  const numbers = formats[language];
  const [inputs, setInputs] = useState(empty);
  const [rows, setRows] = useState<ReturnType<typeof compareLocal>>([]);
  const [error, setError] = useState("");
  const [url, setUrl] = useState("");
  const summary = useRef<HTMLHeadingElement>(null);
  const untouched = inputs.every(([a,b]) => !a && !b);
  const example = inputs === sample;

  useEffect(() => {
    if (!rows.length) return;
    const blob = new Blob([localCsv(rows, language)], { type: "text/csv;charset=utf-8" });
    const address = URL.createObjectURL(blob);
    setUrl(address);
    summary.current?.focus();
    return () => URL.revokeObjectURL(address);
  }, [rows, language]);

  function change(values: Pair[]) {
    setInputs(values);
    setError("");
    setRows([]);
    setUrl("");
  }

  return (
    <section id="bilan-local" aria-labelledby="bilan-titre" className="not-prose mb-9 scroll-mt-20 rounded-2xl border border-emerald-400/25 bg-zinc-900 p-4 sm:p-6">
      <noscript><style>{"#bilan-local { display:none }"}</style></noscript>
      <p className="font-mono text-xs uppercase tracking-wider text-emerald-300">{en ? "One location" : "Tableau de suivi local"}</p>
      <h2 id="bilan-titre" className="mt-2 text-balance text-2xl font-semibold leading-tight tracking-tight">{en ? "Compare clicks and enquiries" : "Tes clics et tes demandes évoluent-ils dans le même sens ?"}</h2>
      <p id="bilan-aide" className="mt-3 text-sm leading-relaxed text-zinc-300">
        {en ? "Use two periods of equal length. Skip any row where a count is missing. Your figures stay in this tab."
          : "Compare deux périodes de même durée pour un seul établissement. Laisse une ligne vide si tu n’as pas les deux chiffres. Les calculs se font dans cet onglet."}
      </p>
      <form aria-describedby="bilan-aide" className="mt-4" onSubmit={e => {
        e.preventDefault();
        try {
          const result = compareLocal(inputs, language);
          setError("");
          if (rows.length) summary.current?.focus();
          else setRows(result);
        } catch (err) {
          setError(err instanceof Error ? err.message : en ? "Check your counts." : "Vérifie les valeurs saisies.");
        }
      }}>
        <div aria-hidden="true" className={columns + " hidden pb-2 text-center text-xs font-medium text-zinc-300 sm:grid"}>
          <span className="text-left">{en ? "Metric" : "Indicateur"}</span><span>{periods[0]}</span><span>{periods[1]}</span>
        </div>
        {labels.map((label, i) => (
          <div key={label} className={columns + " grid border-t border-white/10 py-3"}>
            <div className="col-span-2 text-sm font-medium sm:col-span-1">{label}</div>
            {periods.map((period, j) => (
              <label key={period} className="min-w-0">
                <span className="mb-1 block text-xs text-zinc-300 sm:sr-only">{period}</span>
                <input type="text" inputMode="numeric" autoComplete="off" aria-label={label + ", " + period} placeholder="…" value={inputs[i][j]}
                  className="min-h-11 w-full rounded-lg border border-white/20 bg-zinc-950 px-2 text-center tabular-nums text-zinc-100 placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-emerald-300"
                  onChange={e => {
                    const next = inputs.slice();
                    next[i] = [...inputs[i]];
                    next[i][j] = e.target.value;
                    change(next);
                  }} />
              </label>
            ))}
          </div>
        ))}
        {error && <p className="my-3 text-sm text-amber-200" role="alert">{error}</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="submit" className={button + " bg-emerald-300 text-zinc-950 hover:bg-emerald-200"}>
            {en ? "Compare periods" : "Comparer les périodes"} <ArrowRight className="size-4" aria-hidden />
          </button>
          {(untouched || example) && <button type="button" onClick={() => change(example ? empty() : sample)}
            className={button + " text-emerald-300 hover:underline"}>
            {en ? (example ? "Clear example" : "Try a fictional example") : (example ? "Effacer l’exemple" : "Essayer un exemple fictif")}
          </button>}
        </div>
      </form>
      {rows.length > 0 && <div className="demo-panel-in mt-6 border-t border-white/10 pt-5">
        <h3 ref={summary} tabIndex={-1} className="scroll-mt-24 text-xl font-semibold tracking-tight outline-none">
          {en ? (example ? "Fictional example results" : "Change between periods") : (example ? "Résultat de l’exemple fictif" : "Écart entre tes deux périodes")}
        </h3>
        <dl className="mt-3 divide-y divide-white/10">
          {rows.map((item,i) => item && (
            <div key={metrics[i]} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 text-sm">
              <dt className="text-zinc-300">{labels[i]}</dt>
              <dd className="break-words font-semibold tabular-nums">
                {numbers.format(item.change)} {item.percent === null ? (en ? "(started at zero)" : "(départ à zéro)") : "(" + numbers.format(item.percent) + (en ? "%)" : " %)")}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm leading-relaxed text-zinc-300">{en ? localNextCheck(rows) : "Un clic sur Appeler ne confirme ni une conversation ni une vente. Garde les indicateurs séparés. Quand la valeur de départ est nulle, seul l’écart en nombre est défini."}</p>
        {url && <a href={url} download={en ? "local-seo.csv" : "suivi-seo-local.csv"} className={button + " mt-4 border border-emerald-400/40 text-emerald-300 hover:bg-emerald-300/10"}>
          <ArrowDownToLine aria-hidden className="size-4" /> {en ? "Download CSV" : "Télécharger le CSV"}
        </a>}
      </div>}
    </section>
  );
}
