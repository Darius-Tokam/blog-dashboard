"use client";

import { useState } from "react";

const fields = [
  ["avant", "Temps manuel (min/mois)", "180"],
  ["apres", "Avec le logiciel (min/mois)", "60"],
  ["heure", "Valeur d’une heure ($ CA)", "45"],
  ["prix", "Coût mensuel ($ CA)", "50"],
] as const;

function parseValue(value: string) {
  const input = value.trim().replace(",", ".");
  return /^\d{1,6}(?:\.\d{1,2})?$/.test(input) ? Number(input) : null;
}

function format(value: number) {
  return value.toFixed(2).replace(/\.00$/, "").replace(".", ",");
}

export function TimeEstimate() {
  const [values, setValues] = useState(() => fields.map(([, , value]): string => value));
  const numbers = values.map(parseValue);
  const [before, after, hourly, cost] = numbers;
  let result = "Corrigez les champs indiqués pour refaire le calcul.";
  if (before !== null && after !== null && hourly !== null && cost !== null) {
    const minutes = Math.round((before - after) * 100) / 100;
    const net = Math.round((minutes * hourly / 60 - cost) * 100) / 100;
    const time = minutes === 0 ? "Temps inchangé" :
      format(Math.abs(minutes)) + (minutes > 0 ? " min gagnées" : " min de plus");
    result = time + " par mois. Valeur nette estimée de " + format(net) + " $ CA par mois.";
  }

  return (
    <fieldset className="mt-5 min-w-0 space-y-4 [@media(scripting:none)]:hidden">
      <legend className="text-sm font-medium text-zinc-200">Remplacez les valeurs de l’exemple</legend>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map(([id, label], i) => (
          <label key={id} className="block text-sm text-zinc-300">
            {label}
            <input
              className="mt-1.5 block min-h-11 w-full rounded-lg border border-white/20 bg-zinc-950 px-3 text-base tabular-nums text-zinc-50 focus-visible:outline-2 focus-visible:outline-emerald-300 aria-invalid:border-red-400"
              inputMode="decimal"
              autoComplete="off"
              aria-invalid={numbers[i] === null}
              aria-describedby={numbers[i] === null ? id + "-erreur" : undefined}
              value={values[i]}
              onChange={event => {
                const next = [...values];
                next[i] = event.target.value;
                setValues(next);
              }}
            />
            {numbers[i] === null && (
              <span id={id + "-erreur"} className="mt-1 block text-red-300">
                Entrez un nombre de 0 à 999999,99 avec deux décimales au maximum.
              </span>
            )}
          </label>
        ))}
      </div>
      <output aria-live="polite" aria-atomic="true" className="block rounded-lg bg-emerald-500/10 p-4 font-medium tabular-nums text-emerald-200">
        {result}
      </output>
    </fieldset>
  );
}
