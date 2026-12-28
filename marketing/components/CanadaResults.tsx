"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import rows from "@/lib/canada.json";

type Mode = "paired" | "fr" | "en";
const views = { paired: ["ff", "ee"], fr: ["ff", "fe"], en: ["ef", "ee"] } as const;

export function CanadaResults({ fr }: { fr: boolean }) {
  const t = (english: string, french: string) => fr ? french : english;
  const [mode, setMode] = useState<Mode>("paired");
  const [left, right] = views[mode];
  const tabs = {
    paired: t("Translated queries", "Requêtes traduites"),
    fr: t("Same French query", "Mêmes mots français"),
    en: t("Same English query", "Mêmes mots anglais"),
  };
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = fr ? "fr-CA" : "en-CA";
    return () => { root.lang = previous; };
  }, [fr]);

  return <>
    <div role="group" aria-label={t("What to compare", "Que comparer ?")}
      className="my-6 hidden flex-wrap gap-2 [@media(scripting:enabled)]:flex">
      {(Object.keys(tabs) as Mode[]).map(key =>
        <button key={key} aria-pressed={mode === key} aria-controls="comparisons" onClick={() => setMode(key)}
          className="min-h-11 cursor-pointer rounded-full border border-white/20 px-4 text-sm hover:border-white/60 focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 active:scale-[.97] motion-safe:transition aria-pressed:border-emerald-300 aria-pressed:bg-emerald-300 aria-pressed:text-zinc-950">
          {tabs[key]}
        </button>)}
    </div>
    <p aria-live="polite" className="mb-4 text-sm leading-6 text-zinc-300">
      {mode === "paired" ? t("French words on Google in French vs. English words on Google in English.", "Mots français sur Google en français et mots anglais sur Google en anglais.")
        : mode === "fr" ? t("French words in both searches. Only the Google interface setting changes.", "Requête en français dans les deux cas. Seule la langue de l’interface change.")
        : t("English words in both searches. Only the Google interface setting changes.", "Requête en anglais dans les deux cas. Seule la langue de l’interface change.")}{" "}
      {t("Open a row to see the rankings. Green marks a host that appears in both lists.",
         "Ouvre une ligne pour voir les classements. Le vert indique les hôtes présents des deux côtés.")}
    </p>
    <div id="comparisons" className="overflow-hidden rounded-2xl border border-white/15">
      <div className="flex items-center justify-between gap-2 bg-zinc-900 px-4 py-3 text-xs font-medium text-zinc-300 md:px-6">
        <span>{t("Search terms", "Mots recherchés")}</span>
        <span>{t("Shared hosts", "Hôtes communs")}</span>
      </div>
      {rows.map(row => {
        const common = row[left].filter(host => row[right].includes(host));
        return <details key={row.key} id={row.key} className="group border-t border-white/10 open:bg-white/[.035]">
          <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-4 py-3 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-300 active:scale-[.97] motion-safe:transition md:px-6 [&::-webkit-details-marker]:hidden">
            <span className="grid min-w-0 flex-1 gap-1 text-sm leading-5 md:grid-cols-2 md:gap-4 md:text-base">
              {mode !== "en" && <span lang="fr-CA">{row.fr}</span>}
              {mode !== "fr" && <span lang="en-CA" className={mode === "paired" ? "text-zinc-300" : ""}>{row.en}</span>}
            </span>
            <span className="hidden gap-1 sm:flex" aria-hidden="true">{[0,1,2].map(i =>
              <span key={i} className={"h-2 w-5 rounded " + (i < common.length ? "bg-emerald-300" : "bg-white/15")} />)}</span>
            <span className="text-sm tabular-nums">{common.length}/3<span className="sr-only"> {t("shared hosts", "hôtes communs")}</span></span>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-zinc-400 motion-safe:transition-transform group-open:rotate-180" />
          </summary>
          <div className="grid gap-5 px-4 pb-6 pt-2 sm:grid-cols-2 md:px-6">
            {[left, right].map((side, i) =>
              <section key={side} className="min-w-0 rounded-xl bg-zinc-950 p-4">
                <h3 className="text-sm font-medium">{i ? t("Google in English", "Google en anglais") : t("Google in French", "Google en français")}</h3>
                <ol className="mt-3 list-inside list-decimal space-y-1.5 text-sm text-zinc-300 marker:text-zinc-400">
                  {row[side].map(host => <li key={host} className={"[overflow-wrap:anywhere] " + (common.includes(host) ? "text-emerald-300 underline decoration-dotted underline-offset-4" : "")}>{host}</li>)}
                </ol>
              </section>)}
          </div>
        </details>;
      })}
    </div>
  </>;
}
