"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUp, Check, Copy, LoaderCircle } from "lucide-react";
import { quoteRequest } from "@/lib/seo-quotes";

type Option = { title: string; question: string };
const link = "inline-flex min-h-11 items-center gap-2 rounded-md py-2 text-sm font-medium text-emerald-300 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-[.97] motion-safe:transition";

export function QuoteRequest({ fr, options }: { fr: boolean; options: Option[] }) {
  const t = (en: string, french: string) => fr ? french : en;
  const [area, setArea] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<"ready" | "busy" | "done" | "error">("ready");
  const preview = useRef<HTMLParagraphElement>(null);
  const busy = status === "busy";
  const questions = options.filter(item => selected.includes(item.title)).map(item => item.question);
  const text = quoteRequest(fr, area, questions);

  async function copy() {
    setStatus("busy");
    try {
      await navigator.clipboard.writeText(text);
      setStatus("done");
    } catch {
      setStatus("error");
      if (preview.current) {
        const range = document.createRange();
        range.selectNodeContents(preview.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
    }
  }

  return <section id="request" aria-labelledby="request-title" className="hero-reveal mt-12 grid min-w-0 scroll-mt-6 items-start gap-6 border-y border-white/10 py-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
    <div className="min-w-0">
      <h2 id="request-title" className="text-balance text-3xl font-medium tracking-tight text-white md:text-4xl" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
        {t("Still looking for an agency?", "Tu cherches encore une agence ?")}
      </h2>
      <p className="mt-4 leading-7 text-zinc-300">{t(
        "Ask two providers for the same work so you can compare their answers. Add your site address and your goal before sending the message yourself.",
        "Demande le même travail à deux prestataires pour comparer leurs réponses. Ajoute l’adresse de ton site et ton objectif avant d’envoyer le message toi-même.")}
      </p>
      <noscript>
        <style>{"#request .request-controls { display: none }"}</style>
        <p className="mt-3 text-sm text-zinc-300">{t("Copy the template and add any of the questions below.", "Copie le modèle et ajoute les questions qui te concernent ci-dessous.")}</p>
      </noscript>
      <fieldset disabled={busy} className="request-controls mt-5 min-w-0 space-y-2">
        <legend className="mb-2 text-sm font-semibold">{t("Add questions about", "Ajouter des questions sur")}</legend>
        {options.map(({ title }) => (
          <label key={title} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-white/15 bg-white/[.03] px-3 py-2 text-sm has-checked:border-emerald-300/60 has-checked:text-emerald-200 active:scale-[.97] motion-safe:transition">
            <input type="checkbox" aria-controls="request-text" checked={selected.includes(title)}
              className="size-5 shrink-0 accent-emerald-300 focus-visible:ring-2 focus-visible:ring-emerald-300"
              onChange={e => {
                setSelected(e.target.checked ? [...selected, title] : selected.filter(item => item !== title));
                setStatus("ready");
              }} />
            {title}
          </label>
        ))}
        <label className="block pt-2 text-sm font-medium">
          {t("Target market (optional)", "Marché visé (facultatif)")}
          <input value={area} aria-controls="request-text" maxLength={80} autoComplete="off" placeholder={t("For example, Calgary and area", "Par exemple, Québec et Lévis")}
            className="mt-2 block min-h-12 w-full min-w-0 rounded-xl border border-white/20 bg-zinc-950 px-3 text-base text-white focus-visible:outline-2 focus-visible:outline-emerald-300"
            onChange={e => { setArea(e.target.value); setStatus("ready"); }} />
        </label>
      </fieldset>
      <div className="mt-3 flex flex-wrap gap-x-5">
        <a className={link} href="#scope">{t("See provider examples", "Voir les prestataires")} <ArrowDown size={15} aria-hidden /></a>
        <a className={link + " request-controls"} href="#quotes">{t("Compare costs above", "Comparer les coûts plus haut")} <ArrowUp size={15} aria-hidden /></a>
      </div>
    </div>
    <div className="min-w-0 rounded-3xl border border-emerald-300/20 bg-emerald-300/[.035] p-4 sm:p-6">
      <h3 className="text-sm font-semibold text-emerald-200">{t("Your quote request", "Ta demande de devis")}</h3>
      <p id="request-text" ref={preview} className="mt-4 select-text whitespace-pre-line text-[15px] leading-6 text-zinc-100 [overflow-wrap:anywhere]">{text}</p>
      <div className="request-controls">
        <button type="button" onClick={copy} disabled={busy}
          className="mt-5 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-300 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-200 focus-visible:ring-2 focus-visible:ring-white active:scale-[.97] disabled:cursor-wait disabled:opacity-75 motion-safe:transition">
          {busy ? <LoaderCircle size={17} className="motion-safe:animate-spin" aria-hidden /> :
            status === "done" ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
          <span aria-live="polite">{busy ? t("Copying…", "Copie en cours…") : status === "done"
            ? t("Request copied", "Demande copiée") : t("Copy request", "Copier la demande")}</span>
        </button>
        {status === "error" && <p role="alert" className="mt-3 text-sm text-amber-200">{t(
          "Automatic copying failed. Copy the selected text manually.",
          "La copie automatique a échoué. Copie le texte sélectionné manuellement.")}</p>}
        <p className="mt-3 text-sm text-zinc-400">{t("Nothing is sent to an agency.", "Gridar n’envoie rien aux agences.")}</p>
      </div>
    </div>
  </section>;
}
