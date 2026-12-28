"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { articleCost, cents, type Quote } from "@/lib/seo-budget";

const modes = {
  word: ["Au mot", "Prix par mot", "Mots par article", "1000"],
  hour: ["À l’heure", "Tarif horaire", "Heures par article", "3"],
  article: ["Par article", "Prix de l’article", "", ""],
  month: ["Par mois", "Forfait mensuel", "Articles publiés par mois", "4"],
};
const first: Quote = { unit: "word", price: "0,20", quantity: "1000", minutes: "30" };
const second: Quote = { unit: "month", price: "60", quantity: "4", minutes: "90" };
const control = "mt-1 block w-full min-w-0 rounded-lg border border-white/15 bg-zinc-950 px-3 py-2.5 text-base text-zinc-50 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300";
const currency = new Intl.NumberFormat("fr-CA", { style: "currency", currency: "CAD" });
const money = (n: number) => currency.format(n / 100);

function Option({ letter, quote, rate, change }: {
  letter: string;
  quote: Quote;
  rate: string;
  change: (next: Quote) => void;
}) {
  const result = articleCost(quote, rate);
  const [, priceLabel, quantityLabel] = modes[quote.unit];
  return (
    <fieldset className="min-w-0 rounded-2xl border border-white/10 bg-zinc-900/70 p-4 md:p-6">
      <legend className="rounded-lg bg-zinc-800 px-3 py-1 text-sm font-semibold">Option {letter}</legend>
      <div className="grid gap-4 text-sm text-zinc-300">
        <label>Facturation
          <select className={control} value={quote.unit} onChange={e => {
            const unit = e.currentTarget.value as Quote["unit"];
            change({ ...quote, unit, price: "", quantity: modes[unit][3] });
          }}>
            {Object.entries(modes).map(([key, value]) => <option key={key} value={key}>{value[0]}</option>)}
          </select>
        </label>
        <div className={quantityLabel ? "grid gap-3 sm:grid-cols-2 sm:items-end" : ""}>
          <label>{priceLabel} ($)
            <input className={control} inputMode="decimal" value={quote.price} aria-invalid={cents(quote.price) === null}
              onChange={e => change({ ...quote, price: e.currentTarget.value })} />
          </label>
          {quantityLabel && <label>{quantityLabel}
            <input className={control} inputMode={quote.unit === "hour" ? "decimal" : "numeric"} value={quote.quantity}
              onChange={e => change({ ...quote, quantity: e.currentTarget.value })} />
          </label>}
        </div>
        <label>Votre temps par article (minutes)
          <input className={control} inputMode="numeric" value={quote.minutes}
            onChange={e => change({ ...quote, minutes: e.currentTarget.value })} />
        </label>
      </div>
      <div className="mt-5 border-t border-white/10 pt-4 [overflow-wrap:anywhere]">
        {result ? <>
          <div className="text-sm text-zinc-300">Coût par article publié</div>
          <strong className="mt-1 block text-3xl tracking-tight text-zinc-50 tabular-nums">{money(result.total)}</strong>
          <p className="mt-2 text-sm text-zinc-300">{money(result.invoice)} facturés + {money(result.time)} de votre temps</p>
        </> : <p role="alert" className="text-sm text-amber-200">
          {cents(rate) === null ? "Vérifiez votre taux horaire." :
            "Vérifiez le prix et les minutes entières. La quantité, si demandée, doit être positive. Utilisez des nombres entiers pour les mots et les articles."}
        </p>}
      </div>
    </fieldset>
  );
}

export function QuoteCalculator() {
  const [a, setA] = useState(first);
  const [b, setB] = useState(second);
  const [rate, setRate] = useState("60");
  const left = articleCost(a, rate);
  const right = articleCost(b, rate);
  const diff = left && right ? left.total - right.total : null;
  const sample = a === first && b === second && rate === "60";
  return (
    <section id="devis" aria-labelledby="titre-devis" tabIndex={-1} className="mx-auto max-w-5xl scroll-mt-24 px-4 pt-6 md:px-6">
      <h2 id="titre-devis" className="text-balance text-2xl font-bold tracking-tight md:text-3xl">Calcul du coût par article publié</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-zinc-300">
        Entrez deux devis en dollars canadiens, avant taxes. Comptez vos minutes de préparation,
        de vérification et de mise en ligne. Si ce travail figure dans la facture, évitez de le compter deux fois.
      </p>
      <noscript>
        <style>{`#devis-interactif {display:none}`}</style>
        <p className="mt-5 rounded-xl border border-emerald-500/25 p-5 text-zinc-200">
          Exemple fictif à calculer à la main. Pour 1 000 mots à 0,20 $ et 30 minutes de relecture
          à 60 $ l’heure, comptez 200 $ + 30 $ = 230 $. Avec un forfait de 60 $ pour quatre articles
          publiés et 90 minutes de travail par article, comptez 15 $ + 90 $ = 105 $ par article.
          L’écart atteint 125 $. Le calcul interactif nécessite JavaScript.
        </p>
      </noscript>
      <div id="devis-interactif">
        <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
          <label className="block max-w-full text-sm text-zinc-300">Valeur de votre temps ($/h)
            <input className={control} inputMode="decimal" value={rate} aria-invalid={cents(rate) === null}
              onChange={e => setRate(e.currentTarget.value)} />
          </label>
          <button type="button" onClick={() => { setA(first); setB(second); setRate("60"); }}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm text-emerald-300 hover:bg-emerald-400/10 focus-visible:outline-2 focus-visible:outline-emerald-300 active:scale-[.97] motion-safe:transition">
            <RotateCcw className="size-4" aria-hidden="true" /> Reprendre l’exemple
          </button>
        </div>
        <p className="my-4 text-sm text-zinc-400">{sample ? "Exemple fictif modifiable" : "Vos hypothèses"} · Calcul dans ce navigateur</p>
        <div className="grid gap-4 md:grid-cols-2">
          <Option letter="A" quote={a} rate={rate} change={setA} />
          <Option letter="B" quote={b} rate={rate} change={setB} />
        </div>
        <div role="status" aria-atomic="true" className="mt-4 rounded-2xl border border-emerald-400/25 bg-emerald-400/5 p-5 text-emerald-200 [overflow-wrap:anywhere]">
          {left && right && <div className="mb-3 grid grid-cols-2 gap-2 text-sm tabular-nums text-zinc-200 md:hidden">
            <span>Option A<strong className="block text-base">{money(left.total)}</strong></span>
            <span>Option B<strong className="block text-base">{money(right.total)}</strong></span>
          </div>}
          <p className="text-lg font-semibold">{diff === null ? "Complétez les deux devis pour voir l’écart."
            : diff === 0 ? "Les deux options coûtent autant par article."
            : `L’option ${diff > 0 ? "B" : "A"} coûte ${money(Math.abs(diff))} de moins par article.`}</p>
          {diff !== null && <p className="mt-1 text-sm text-zinc-300">Comparez ensuite la qualité sur le même sujet. Vérifiez qui corrige les erreurs et qui intègre le texte.</p>}
        </div>
        <p className="mt-4 text-sm text-zinc-400">
          Prix × quantité, ou forfait mensuel ÷ articles publiés. Ajoutez les minutes × votre taux horaire ÷ 60.
          Les montants sont arrondis au cent. Les tarifs et les heures acceptent deux décimales.
        </p>
      </div>
    </section>
  );
}
