"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Download } from "lucide-react";
import { cad, monthlyExtraLimit, quoteCost, sampleQuotes, type Quote } from "@/lib/seo-quotes";

const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold motion-safe:transition active:scale-[.97] focus-visible:ring-2 focus-visible:ring-emerald-300";
const field = "min-h-11 w-full min-w-0 rounded-lg border border-white/20 bg-black/40 px-2 text-center text-base text-white tabular-nums focus-visible:outline-2 focus-visible:outline-emerald-300";
const blank: Quote = ["", "", "", ""];
type Pair = readonly [Quote, Quote];
const empty: Pair = [blank, blank];
type Cost = ReturnType<typeof quoteCost>;

export function SeoQuotes({ fr }: { fr: boolean }) {
  const t = (en: string, french: string) => fr ? french : en;
  const money = (amount: number) => cad(fr, amount);
  const names = [t("Quote A", "Offre A"), t("Quote B", "Offre B")];
  const labels = [
    t("One-time fees", "Frais de départ"), t("Monthly fee", "Forfait mensuel"),
    t("Monthly extras", "Suppléments par mois"), t("Minimum months", "Durée minimale en mois"),
  ];
  const [pair, setPair] = useState<Pair>(empty);
  const [months, setMonths] = useState(6);
  const [result, setResult] = useState<Cost[]>([]);
  const [error, setError] = useState("");
  const [download, setDownload] = useState("");
  const summary = useRef<HTMLHeadingElement>(null);
  const sample = pair === sampleQuotes;
  const canTry = pair.every(quote => quote.every(s => !s));
  useEffect(() => {
    if (result.length) summary.current?.focus();
  }, [result]);
  function reset(values: Pair, period = months) {
    setResult([]);
    setDownload("");
    setPair(values);
    setMonths(period);
    setError("");
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const costs: Cost[] = [];
    for (const [i, quote] of pair.entries()) {
      if (i === 1 && quote.every(s => !s.trim())) break;
      try {
        costs.push(quoteCost(quote, months));
      } catch (err) {
        const term = err instanceof RangeError && err.message === "term";
        const message = term
          ? t("Enter a whole number of months from 1 to 60.", "Indique un nombre entier de mois entre 1 et 60.")
          : t("Enter all three amounts, using 0 for no fee. Use up to seven digits and two decimal places, without thousands separators.",
              "Remplis les trois montants. Mets 0 si aucuns frais ne s’appliquent. Utilise sept chiffres au plus et deux décimales, sans séparateur de milliers.");
        setError(names[i] + " · " + message);
        return;
      }
    }
    setResult(costs);
  }
  const periodLabel = months + t(" months", " mois");
  const longerTerm = result.some(value => value.term > months);
  const budget = t("Total budget", "Budget à prévoir");
  const values: [string, keyof Cost][] = [
    [t("Each month", "Par mois"), "monthly"],
    [t("Over ", "Sur ") + periodLabel, "period"],
    [t("Minimum cost", "Coût minimal"), "minimum"],
    [t("Still due after ", "Reste après ") + periodLabel, "extra"],
  ];
  if (longerTerm) values.push([budget, "committed"]);
  const basis = longerTerm
    ? t(" if minimum terms apply.", " si les durées minimales s’appliquent.")
    : t(" over ", " sur ") + periodLabel + ".";
  function summaryText() {
    if (!result.length) return "";
    if (result.length === 1) return budget + " · " + money(result[0].committed);
    const difference = result[0].committed - result[1].committed;
    if (!difference) return t("Same total cost", "Même coût total") + basis;
    const offer = difference < 0 ? "A" : "B";
    const gap = money(Math.abs(difference));
    return t(`Quote ${offer} costs ${gap} less`, `L’offre ${offer} coûte ${gap} de moins`) + basis;
  }
  const note = summaryText();
  const limit = monthlyExtraLimit(result, months);
  const threshold = limit && (limit.tie
    ? t(`If only quote ${limit.offer} adds ${money(limit.cents)} a month for ${limit.months} months, both totals are equal.`,
        `Si seule l’offre ${limit.offer} ajoute ${money(limit.cents)} par mois pendant ${limit.months} mois, les deux totaux sont égaux.`)
    : t(`Starting at an extra ${money(limit.cents)} a month for ${limit.months} months, quote ${limit.offer} becomes more expensive.`,
        `Dès ${money(limit.cents)} de plus par mois pendant ${limit.months} mois, l’offre ${limit.offer} devient la plus chère.`));
  const detail = longerTerm ? t(
    "Each budget covers the longer of your chosen period and the minimum term. It includes setup once.",
    "Si le contrat dépasse la période choisie, le budget inclut les mois obligatoires restants. Les frais de départ comptent une seule fois.") : "";
  const prompt = result.length === 1 ? t("Add a second quote to compare.", "Ajoute une deuxième offre pour comparer.") : "";
  const output = result.length ? [
    (sample ? t("Fictional example", "Exemple fictif") + " · " : "") + t("SEO quotes", "Devis SEO") + " · CAD · " + periodLabel,
    ...result.flatMap((value, i) => [
      "", names[i], ...labels.map((label, j) => label + " · " + pair[i][j]),
      ...values.map(([key, prop]) => key + " · " + money(value[prop])),
    ]),
    "", note, ...(threshold ? [threshold] : []), ...(detail ? [detail] : []), t("Before tax, assuming constant monthly costs. Check the cancellation terms.", "Avant taxes, à tarif mensuel constant. Vérifie les conditions d’annulation."),
  ].join("\n") : "";
  useEffect(() => {
    if (!output) return;
    const url = URL.createObjectURL(new Blob([output], { type: "text/plain;charset=utf-8" }));
    setDownload(url);
    return () => URL.revokeObjectURL(url);
  }, [output]);

  return <div id="quotes" className="hero-reveal min-w-0 scroll-mt-6 rounded-3xl border border-white/15 bg-zinc-900 p-4 sm:p-6">
    <noscript><style>{"#quotes, #extras a[href='#quotes']{display:none}"}</style></noscript>
    <form onSubmit={submit}>
      <label className="flex flex-wrap items-center justify-between gap-2 font-medium">
        {t("Compare over", "Période à comparer")}
        <select className={field + " max-w-32 bg-zinc-950"} value={months} onChange={e => reset(pair, Number(e.target.value))}>
          {[3, 6, 12, 24].map(n => <option key={n} value={n}>{n}{t(" months", " mois")}</option>)}
        </select>
      </label>
      <p id="quote-tip" className="my-4 text-sm leading-6 text-zinc-300">{t(
        "Use Canadian dollars before tax. Enter 0 for no fee and 1 for month-to-month. Leave B empty if you have just one quote.",
        "Entre les montants en dollars canadiens avant taxes. Mets 0 pour les frais absents et 1 pour un mandat au mois. Tu peux laisser B vide.")}</p>
      <div className="grid grid-cols-[1.3fr_1fr_1fr] items-center gap-2 text-sm sm:gap-3">
        <span className="text-xs text-zinc-400">CAD</span>
        {names.map(name => <span className="text-center font-semibold text-emerald-300" key={name}>{name}</span>)}
        {labels.map((label,j) => <div className="contents" key={label}>
          <span className="text-zinc-200">{label}</span>
          {pair.map((quote,i) => <input key={i} className={field} autoComplete="off" type="text" inputMode={j === 3 ? "numeric" : "decimal"}
            aria-label={names[i] + ", " + label} aria-describedby="quote-tip" value={quote[j]} onChange={event => {
              const q: [string,string,string,string] = [...quote];
              q[j] = event.target.value;
              reset(i === 0 ? [q,pair[1]] : [pair[0],q]);
            }} />)}
        </div>)}
      </div>
      {error && <p role="alert" className="mt-4 text-sm leading-6 text-amber-200">{error}</p>}
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="submit" className={button + " bg-emerald-300 text-zinc-950 hover:bg-emerald-200"}>
          {t("Compare costs", "Comparer les coûts")} <ArrowRight size={17} aria-hidden />
        </button>
        {(canTry || sample) && <button type="button" className={button + " text-emerald-300 hover:underline"}
          onClick={() => reset(sample ? empty : sampleQuotes,6)}>
          {sample ? t("Clear example", "Effacer l’exemple") : t("Try the example", "Essayer l’exemple")}
        </button>}
      </div>
    </form>
    {result.length > 0 && <div id="quote-result" className="demo-panel-in mt-5 border-t border-white/10 pt-5">
      <h2 tabIndex={-1} ref={summary} className="scroll-mt-6 text-xl font-semibold outline-none">
        {sample && <span className="mb-1 block text-sm font-medium text-emerald-300">{t("Fictional example", "Exemple fictif")}</span>}
        {note}
      </h2>
      {detail && <p className="mt-2 text-sm leading-6 text-zinc-300">{detail}</p>}
      {threshold && <p className="mt-3 border-l-2 border-emerald-400 pl-3 text-sm leading-6 text-emerald-100">{threshold}</p>}
      {prompt && <p className="mt-2 text-sm leading-6 text-zinc-300">{prompt}</p>}
      <div className="my-3 grid gap-3 sm:grid-cols-2">
        {result.map((value,i) => <section key={names[i]} className="min-w-0 rounded-xl bg-black/30 p-3 text-sm">
          <h3 className="font-medium text-emerald-300">{names[i]} · {value.term}{t(value.term === 1 ? " month min." : " months min.", " mois min.")}</h3>
          <dl>{values.map(([key,prop]) => <div key={prop} className="mt-3 flex flex-wrap justify-between gap-x-2">
            <dt className={prop === "committed" ? "font-medium text-emerald-300" : "text-zinc-300"}>{key}</dt><dd className="font-semibold tabular-nums">{money(value[prop])}</dd>
          </div>)}</dl>
        </section>)}
      </div>
      {longerTerm && <p className="text-sm leading-6 text-amber-200">{t(
        "Check the cancellation terms before you choose.",
        "Vérifie les conditions d’annulation avant de choisir.")}</p>}
      {download && <a className={button + " mt-3 border border-white/15 text-emerald-300 hover:bg-white/5"}
        download={fr ? "devis-seo.txt" : "seo-quotes.txt"} href={download}>
        <Download size={16} aria-hidden />{t("Save comparison", "Télécharger le calcul")}
      </a>}
    </div>}
  </div>;
}
