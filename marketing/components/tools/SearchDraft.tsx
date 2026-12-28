"use client";

import { useEffect, useState } from "react";
import { Download, Search } from "lucide-react";

const field = "mt-2 w-full min-w-0 rounded-xl border border-white/20 bg-zinc-950 p-3 text-base font-normal leading-6 text-white focus-visible:ring-2 focus-visible:ring-emerald-300";
const place = "Atelier du canal";

export function SearchDraft({ fr }: { fr: boolean }) {
  const t = (en: string, french: string) => fr ? french : en;
  const [query, setQuery] = useState(t("skate sharpening in Verdun", "affûtage de patins à Verdun"));
  const [title, setTitle] = useState(t("Skate sharpening in Verdun", "Affûtage de patins à Verdun") + " | " + place);
  const [description, setDescription] = useState(t(
    "Bring your hockey skates to our Verdun workshop. Check today’s drop-off hours and the price per pair before you leave.",
    "Apporte tes patins de hockey à notre atelier de Verdun. Vérifie les heures de dépôt du jour et le tarif par paire avant de te déplacer."
  ));
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = fr ? "fr-CA" : "en-CA";
    return () => { root.lang = previous; };
  }, [fr]);

  const labels = [t("Customer search", "Recherche du client"), t("Page title", "Titre de la page"), t("Description", "Description")];
  const values = [query, title, description].map(value => value.trim());
  const missing = values.findIndex(value => !value);
  const note = [
    ...values.map((value, i) => labels[i] + "\n" + value),
    t("Before publishing", "Avant de publier"),
    t("Confirm the details on the page. Add a link from a related page. Record a baseline for clicks and enquiries.",
      "Vérifie les faits sur la page. Ajoute un lien depuis une page liée au sujet. Note les clics et les demandes avant la modification."),
  ].join("\n\n");

  return <div className="mt-7 grid items-start gap-6 lg:grid-cols-2">
    <fieldset className="min-w-0 space-y-4 [@media(scripting:none)]:hidden">
      <legend className="sr-only">{t("Edit your example", "Personnalise ton exemple")}</legend>
      <label className="block text-sm font-medium">{labels[0]}
        <input className={field} autoComplete="off" maxLength={160} value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      <label className="block text-sm font-medium">{labels[1]}
        <input className={field} autoComplete="off" maxLength={250} value={title} onChange={e => setTitle(e.target.value)} />
      </label>
      <label className="block text-sm font-medium">{labels[2]}
        <textarea className={field} autoComplete="off" maxLength={800} rows={4} value={description} onChange={e => setDescription(e.target.value)} />
      </label>
    </fieldset>
    <div className="min-w-0 rounded-2xl border border-white/15 bg-zinc-900 p-5 [overflow-wrap:anywhere] sm:p-7">
      <div className="flex items-center gap-3 rounded-full border border-zinc-600 bg-zinc-950 px-4 py-3 text-sm">
        <Search className="size-4 shrink-0 text-zinc-400" aria-hidden="true" />
        <span dir="auto" id="preview-query">{values[0] || labels[0]}</span>
      </div>
      <p className="mt-6 text-sm text-zinc-400">{t("Your page · Illustration", "Ta page · Illustration")}</p>
      <p className="mt-2 text-xl font-medium text-emerald-300" dir="auto" id="preview-title">{values[1] || labels[1]}</p>
      <p className="mt-2 leading-7 text-zinc-200" dir="auto" id="preview-description">{values[2] || labels[2]}</p>
      <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-6 text-zinc-300">
        {t("Google may show a different title or pick a passage from your page to match the search.",
          "Google peut choisir un autre titre ou tirer un extrait de ta page selon la recherche.")}
      </p>
      <div className="mt-4 [@media(scripting:none)]:hidden">
        {missing >= 0
          ? <p role="status" className="text-sm text-amber-200">{t("Fill in “", "Remplis le champ « ")}{labels[missing]}{t("” to save your draft.", " » pour enregistrer ton brouillon.")}</p>
          : <a className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-emerald-300 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-200 focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-4 focus-visible:ring-offset-zinc-950 active:scale-[.97] motion-safe:transition"
              href={"data:text/plain;charset=utf-8," + encodeURIComponent(note.toWellFormed())}
              download={fr ? "brouillon-seo.txt" : "seo-draft.txt"}>
              <Download aria-hidden="true" className="size-4 shrink-0" />{t("Save my draft", "Télécharger mon brouillon")}
            </a>}
        <p className="mt-3 text-sm text-zinc-400">{t("Your edits stay in this tab. Save before leaving.", "Tes modifications restent dans cet onglet. Enregistre-les avant de quitter.")}</p>
      </div>
      <noscript><p className="mt-3 text-sm">{t("Enable JavaScript to edit this example.", "Active JavaScript pour modifier cet exemple.")}</p></noscript>
    </div>
  </div>;
}
