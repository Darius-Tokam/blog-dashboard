"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Copy, Download, Loader2 } from "lucide-react";
import { articleBrief } from "@/lib/article-brief";

const action = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 motion-safe:transition active:scale-[.97] disabled:opacity-60";
const field = "mt-2 block w-full min-h-11 rounded-lg border border-white/20 bg-zinc-950 px-3 py-2.5 text-base font-normal text-zinc-100 placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-emerald-300";

export function ArticleBrief() {
  const [question, setQuestion] = useState("");
  const [facts, setFacts] = useState("");
  const [voice, setVoice] = useState<"tu" | "vous">("tu");
  const [text, setText] = useState("");
  const [copy, setCopy] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const notes = useRef<HTMLTextAreaElement>(null);
  const output = useRef<HTMLTextAreaElement>(null);
  const [download, setDownload] = useState("");

  useEffect(() => {
    if (!text) return;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    setDownload(url);
    return () => URL.revokeObjectURL(url);
  }, [text]);

  function clearResult() {
    setText("");
    setDownload("");
    setError("");
    setCopy("idle");
  }

  async function copyText() {
    setCopy("loading");
    try {
      await navigator.clipboard.writeText(text);
      setCopy("done");
    } catch {
      setCopy("error");
      output.current?.select();
    }
  }

  return (
    <section id="consigne" aria-labelledby="titre-consigne" className="not-prose mb-9 scroll-mt-20 rounded-2xl border border-emerald-400/25 bg-zinc-900 p-4 sm:p-6">
      <p className="text-xs font-mono uppercase tracking-wider text-emerald-300">Aide à la rédaction</p>
      <h2 id="titre-consigne" className="mt-2 text-2xl font-semibold leading-tight tracking-tight">Prépare ta consigne pour l’IA</h2>
      <noscript>
        <style>{"#consigne form, #consigne .brief-intro { display: none }"}</style>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">Copie ce modèle et remplace les passages entre crochets avant de le donner à ton outil de rédaction.</p>
        <div className="mt-4 select-text space-y-3 rounded-xl border border-white/10 bg-zinc-950 p-4 text-sm leading-relaxed">
          <p>Rédige un article en français pour un lecteur au Québec. Utilise le [tutoiement ou vouvoiement].</p>
          <p>Ma question est [question du client].</p>
          <p>Faits vérifiés [conditions, limites et prochaine étape].</p>
          <p>Réponds dès le premier paragraphe. Appuie-toi uniquement sur les faits fournis. Signale ce qui reste à vérifier.</p>
        </div>
      </noscript>
      <p className="brief-intro mt-2 text-sm leading-relaxed text-zinc-300">Pars d’une question de client. Tu obtiendras un texte à copier dans ton générateur d’articles. Tes réponses restent dans cet onglet.</p>
      <form className="mt-5" onSubmit={e => {
        e.preventDefault();
        const result = articleBrief(question, facts, voice);
        if (!result) {
          setError(!question.trim() ? "Écris la question de ton client." : "Ajoute au moins un fait que tu as vérifié.");
          (!question.trim() ? input : notes).current?.focus();
          return;
        }
        setCopy("idle");
        setText(result);
        requestAnimationFrame(() => output.current?.focus());
      }}>
        <fieldset disabled={copy === "loading"} className="min-w-0 space-y-4">
          <label className="block text-sm font-medium">
            Quelle question te pose-t-on ?
            <input ref={input} className={field} value={question} maxLength={220} autoComplete="off" placeholder="Faut-il réserver ?" onChange={e => { clearResult(); setQuestion(e.target.value); }} />
          </label>
          <label className="block text-sm font-medium">
            Quels faits peux-tu confirmer ?
            <textarea ref={notes} className={field} rows={3} value={facts} maxLength={1600} placeholder="Par exemple, le service, ses conditions et la marche à suivre." onChange={e => { clearResult(); setFacts(e.target.value); }} />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-medium">Tu écris en disant</span>
            {(["tu", "vous"] as const).map(v =>
              <button key={v} type="button" aria-pressed={voice === v} onClick={() => {
                if (v !== voice) { clearResult(); setVoice(v); }
              }} className={action + " min-w-14 bg-zinc-800 hover:bg-zinc-700 aria-pressed:bg-emerald-300/15 aria-pressed:text-emerald-300 aria-pressed:ring-1 aria-pressed:ring-emerald-300"}>{v}</button>
            )}
          </div>
          {error && <p role="alert" className="text-sm text-amber-200">{error}</p>}
          <div className="flex flex-wrap items-center gap-2">
            <button type="submit" className={action + " bg-emerald-300 text-zinc-950 hover:bg-emerald-200"}>
              Créer ma consigne <ArrowRight aria-hidden className="size-4" />
            </button>
            {!question && !facts && <button type="button" className={action + " text-emerald-300 hover:underline"} onClick={() => {
              clearResult();
              setQuestion("Faut-il réserver pour une mise au point de vélo ?");
              setFacts("La mise au point se fait sur rendez-vous.\nPour une crevaison, on peut passer sans rendez-vous.\nLa réservation se fait par téléphone.");
              input.current?.focus();
            }}>Essayer un exemple fictif</button>}
          </div>
        </fieldset>
      </form>
      {text && <div className="demo-panel-in mt-6 border-t border-white/10 pt-5">
        <label className="block text-sm font-semibold">
          Ta consigne à copier
          <textarea ref={output} readOnly rows={9} className={field + " scroll-mt-32 leading-relaxed"} value={text} />
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" disabled={copy === "loading"} className={action + " bg-emerald-300 text-zinc-950 hover:bg-emerald-200"} onClick={copyText}>
            {copy === "loading" ? <Loader2 aria-hidden className="size-4 motion-safe:animate-spin" /> : copy === "done" ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
            {copy === "loading" ? "Copie en cours…" : copy === "done" ? "Consigne copiée" : "Copier la consigne"}
          </button>
          {download && <a download="consigne-article-francais.txt" href={download} className={action + " border border-white/20 hover:bg-zinc-800"}>
            <Download aria-hidden className="size-4" /> Télécharger le texte
          </a>}
        </div>
        {copy === "error" && <p role="alert" className="mt-3 text-sm text-amber-200">Copie automatique indisponible. Copie le texte sélectionné ou télécharge le fichier.</p>}
        <p role="status" className="mt-3 text-sm text-zinc-300">{copy === "done" ? "Tu peux maintenant coller ta consigne dans ton outil de rédaction." : "Après la rédaction, relis le brouillon avec les six vérifications du guide."}</p>
      </div>}
    </section>
  );
}
