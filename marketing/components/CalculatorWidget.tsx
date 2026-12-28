"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cents, compareCosts } from "@/lib/seo-budget";

const initial = [
  { id: "content", label: "Rédaction et relecture", amount: "400", remove: false },
  { id: "keywords", label: "Recherche de mots-clés", amount: "130", remove: true },
  { id: "rank", label: "Suivi des positions", amount: "30", remove: true },
  { id: "audit", label: "Audit et autres outils", amount: "50", remove: false },
];

const currency = new Intl.NumberFormat("fr-CA", { style: "currency", currency: "CAD" });
const money = (n: number) => currency.format(n / 100);

export function CalculatorWidget() {
  const [lines, setLines] = useState(initial);
  const [plan, setPlan] = useState("89,99");
  const totals = compareCosts(lines, plan);
  const change = (id: string, value: { amount: string } | { remove: boolean }) =>
    setLines(prev => prev.map(line => line.id === id ? { ...line, ...value } : line));

  return (
    <div className="w-full max-w-2xl mx-auto [overflow-wrap:anywhere]">
      <Card className="border-white/10 bg-white/[0.02]">
        <CardContent className="p-5 md:p-6">
          <h2 className="flex items-center gap-2 font-semibold text-zinc-100">
            <Calculator className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
            Ton budget mensuel avant taxes
          </h2>
          <p className="mt-2 mb-4 text-sm text-zinc-300">
            Exemple fictif en dollars canadiens. Remplace les montants par tes dépenses.
            Coche seulement les frais que tu ne paieras plus.
          </p>
          {lines.map(({ id, label, amount, remove }) => (
            <div key={id} className="border-t border-white/10 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor={`calc-${id}`} className="font-medium text-sm text-zinc-200">{label}</label>
                <Input id={`calc-${id}`} inputMode="decimal" value={amount}
                  onChange={e => change(id, { amount: e.target.value })}
                  aria-invalid={cents(amount) === null} aria-describedby={cents(amount) === null ? "calc-error" : undefined}
                  className="w-32 h-11 text-right tabular-nums text-base" />
              </div>
              <label className="inline-flex items-center gap-2 py-2 text-sm cursor-pointer text-zinc-300 motion-safe:transition-transform active:scale-[0.97]">
                <input type="checkbox" checked={remove} aria-label={`Retirer la dépense pour ${label.toLowerCase()}`}
                  onChange={e => change(id, { remove: e.target.checked })}
                  className="size-5 accent-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-300" />
                Retirer cette dépense
              </label>
            </div>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
            <label htmlFor="calc-plan" className="font-medium text-sm text-zinc-200">Prix du nouvel abonnement</label>
            <Input id="calc-plan" value={plan} inputMode="decimal" onChange={e => setPlan(e.target.value)}
              aria-invalid={cents(plan) === null} aria-describedby={cents(plan) === null ? "calc-error" : undefined}
              className="w-32 h-11 text-right tabular-nums text-base" />
          </div>
          <p className="mt-2 text-sm text-zinc-400">Le montant initial reprend le tarif mensuel de Gridar Pro. Tu peux essayer un autre prix.</p>
          <Button type="button" variant="outline" className="mt-4 bg-transparent active:scale-[0.97] whitespace-normal h-auto min-h-11"
            onClick={() => { setLines(initial); setPlan("89,99"); }}>
            Reprendre l’exemple
          </Button>
        </CardContent>
      </Card>
      <Card className="mt-5 border-emerald-500/30 bg-emerald-500/[0.04]">
        <CardContent className="p-5 md:p-6 space-y-4">
          <div aria-live="polite" aria-atomic="true">
            {totals ? (
              <>
                <dl className="space-y-2 text-sm text-zinc-300 tabular-nums">
                  {([
                    ["Coût actuel", totals.current],
                    ["Dépenses retirées", totals.removed],
                    ["Nouveau total mensuel", totals.next],
                  ] as const).map(([label, cost]) => (
                    <div key={label} className="flex flex-wrap justify-between gap-1">
                      <dt>{label}</dt><dd>{money(cost)}</dd>
                    </div>
                  ))}
                </dl>
                <p className={`mt-5 text-xl font-semibold tabular-nums ${totals.delta < 0 ? "text-amber-300" : "text-emerald-300"}`}>
                  {totals.delta === 0 ? "Même budget mensuel" :
                    `${totals.delta > 0 ? "Économie" : "Surcoût"} de ${money(Math.abs(totals.delta))} par mois`}
                </p>
                <p className="text-sm text-zinc-300">Écart sur douze mois à coût constant, {money(Math.abs(totals.annual))}.</p>
              </>
            ) : (
              <p id="calc-error" className="text-amber-200">
                Entre un montant de 0 à 9 999 999,99 sans espaces, avec deux décimales au maximum. Mets 0 pour une dépense absente.
              </p>
            )}
          </div>
          <Button asChild className="bg-white text-zinc-950 hover:bg-zinc-200 active:scale-[0.97] whitespace-normal h-auto min-h-11">
            <Link href="/#pricing">Voir les forfaits Gridar <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
