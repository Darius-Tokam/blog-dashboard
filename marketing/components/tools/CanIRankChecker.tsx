"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, Download, Loader2, Target } from "lucide-react";
import { ToolImageHero } from "@/components/tools/ToolImageHero";
import { checkedHost } from "@/lib/homepage-check";
import { keepPair, keywordNote, keywordResult, type KeywordReading } from "@/lib/keyword-review";

const action = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300 active:scale-[.97] motion-safe:transition-transform";

function Reading({ item }: { item: KeywordReading }) {
  return (
    <article className="min-w-0 rounded-2xl border border-white/15 bg-zinc-900/60 p-5 [overflow-wrap:anywhere]">
      <h3 className="text-xl font-medium text-white">{item.keyword}</h3>
      <p className="mt-3 text-sm text-zinc-300">Indice de préparation</p>
      <p className="mt-1 text-4xl font-medium tabular-nums text-emerald-300">{item.score}<span className="text-lg text-zinc-300">/100</span></p>
      <dl className="my-5 divide-y divide-white/10 text-sm">
        <div className="flex flex-wrap justify-between gap-2 py-3">
          <dt>Rang du domaine</dt><dd>{item.position ? "#" + item.position : "Non observé"}</dd>
        </div>
        <div className="flex flex-wrap justify-between gap-2 py-3">
          <dt>Champs avec les termes</dt><dd>{item.relevance / 25} sur 4</dd>
        </div>
        <div className="flex flex-wrap justify-between gap-2 py-3">
          <dt>Technique de l’accueil</dt><dd>{item.technical === null ? "Non mesurée" : item.technical + "/100"}</dd>
        </div>
      </dl>
      <details>
        <summary className="min-h-11 cursor-pointer rounded py-3 text-sm font-semibold text-emerald-300 focus-visible:ring-2 active:scale-[.97] motion-safe:transition-transform">Premiers résultats reçus ({item.entries.length})</summary>
        <ul className="mt-3 space-y-3 text-sm">
        {item.entries.map(e => (
          <li key={e.position} className="flex items-start gap-3">
            <span className="shrink-0 whitespace-nowrap text-emerald-300 tabular-nums">#{e.position}</span>
            <div className="min-w-0"><span className="font-medium text-white">{e.domain}</span>
              {e.title && <p className="mt-0.5 leading-relaxed text-zinc-300">{e.title}</p>}
            </div>
          </li>
        ))}
        </ul>
      </details>
      {item.suggestions.length > 0 && (
        <details className="mt-2">
          <summary className="min-h-11 cursor-pointer rounded py-3 text-sm font-semibold text-emerald-300 focus-visible:ring-2 active:scale-[.97] motion-safe:transition-transform">Pistes proposées par l’IA à vérifier</summary>
          {item.suggestions.map((suggestion, i) => (
            <p key={i} className="mt-3 text-sm text-zinc-300">
              <strong className="block text-white">{suggestion.title}</strong>{suggestion.description}
            </p>
          ))}
        </details>
      )}
    </article>
  );
}

export function CanIRankChecker() {
  const [domain, setDomain] = useState("");
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [items, setItems] = useState<KeywordReading[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const comparing = items.length > 0 && items[0].domain === checkedHost(domain);

  async function runAnalysis(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    const host = checkedHost(domain);
    const query = keyword.trim().replace(/\s+/g, " ");
    if (!host || !query) {
      setError("Entre un domaine sans chemin, comme exemple.ca, et une expression à tester.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/public/can-i-rank/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: host, keyword: query }),
        signal: AbortSignal.timeout(60000),
      });
      if (!res.ok) {
        setError(res.status === 429
          ? "Limite de recherches atteinte. Réessaie plus tard."
          : "Analyse indisponible. Vérifie le domaine et réessaie dans quelques minutes.");
        return;
      }
      const next = keywordResult(await res.json(), host, query);
      if (!next) {
        setError("Les résultats reçus ne permettent pas de vérifier cette recherche. Réessaie plus tard.");
        return;
      }
      setItems(previous => keepPair(previous, next));
      requestAnimationFrame(() => heading.current?.focus());
    } catch {
      setError("Le service n’a pas répondu. Vérifie ta connexion et réessaie.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <ToolImageHero
        imageSrc="/hero-canirank.webp"
        exampleLink
        title="Quelle est la difficulté de ce mot-clé pour ton site ?"
        subtitle="Vérifie où apparaît ton domaine sur Google au Canada en français. Essaie ensuite une autre expression pour comparer les deux résultats."
      >
        <Card className="mb-8">
          <CardContent className="p-4">
            <form onSubmit={runAnalysis} className="flex flex-col gap-4 text-left" aria-busy={loading}>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="domain">Ton domaine</Label>
                  <Input id="domain" placeholder="exemple.ca" autoCapitalize="none" className="min-h-11"
                    value={domain} onChange={e => setDomain(e.target.value)} disabled={loading} required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="keyword">Mot-clé à tester</Label>
                  <Input id="keyword" ref={input} placeholder="réparation de bottes" maxLength={120} className="min-h-11"
                    value={keyword} onChange={e => setKeyword(e.target.value)} disabled={loading} required />
                </div>
              </div>
              <Button type="submit" disabled={loading || !domain.trim() || !keyword.trim()}
                className={action + " h-auto w-full whitespace-normal bg-emerald-500 font-semibold text-zinc-950 hover:bg-emerald-400"}>
                {loading ? <Loader2 aria-hidden className="size-4 motion-safe:animate-spin" /> : <Target aria-hidden className="size-4" />}
                {loading ? "Analyse en cours…" : comparing ? "Analyser et comparer" : "Analyser gratuitement"}
              </Button>
              {error && <p role="alert" className="text-sm text-rose-200">{error}</p>}
            </form>
          </CardContent>
        </Card>
      </ToolImageHero>
      {items.length > 0 && (
        <section aria-labelledby="comparaison" className="mx-auto max-w-5xl px-5 py-12">
          <h2 ref={heading} id="comparaison" tabIndex={-1}
            className="scroll-mt-24 text-2xl font-medium text-white [overflow-wrap:anywhere] focus-visible:outline-emerald-300">
            {items.length === 2 ? "Deux recherches pour " : "Résultat pour "}{items[0].domain}
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-zinc-300">
            {items.length === 2 && items[0].score === items[1].score
              ? "Les notes sont identiques. Ouvre les premiers résultats de chaque recherche. Privilégie celle où les titres décrivent ce que ta page permet de faire."
              : "Plus la note est haute, plus les signaux mesurés sont favorables. Compare aussi les titres pour voir si les pages qui ressortent proposent le même service que toi."}
          </p>
          <div className={"mt-6 grid gap-5 " + (items.length === 2 ? "md:grid-cols-2" : "")}>
            {items.map(item => <Reading key={item.keyword} item={item} />)}
          </div>
          {items.some(item => item.position === null) && (
            <p className="mt-5 text-sm leading-relaxed text-zinc-300">
              « Non observé » signifie que ton domaine ne figure pas dans les résultats reçus. Sa position exacte reste inconnue.
            </p>
          )}
          {items.length === 2 && (items[0].technical === null) !== (items[1].technical === null) && (
            <p className="mt-3 text-sm text-amber-200">Une mesure technique manque. Les deux indices utilisent des poids différents. Compare les rangs et les titres en priorité.</p>
          )}
          <p className="mt-5 text-sm leading-relaxed text-zinc-300">
            Cette page garde les deux dernières expressions distinctes pour le même domaine. Télécharge le relevé avant de changer de site ou de fermer la page.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button type="button" disabled={loading} className={action + " h-auto whitespace-normal bg-emerald-400 text-zinc-950 hover:bg-emerald-300"}
              onClick={() => {
                setDomain(items[0].domain);
                setKeyword("");
                setError("");
                input.current?.focus();
              }}>
              Tester une autre expression
            </Button>
            <a className={action + " border border-white/20 hover:bg-white/5"} download="gridar-mots-cles.txt"
              href={"data:text/plain;charset=utf-8," + encodeURIComponent(keywordNote(items))}>
              <Download aria-hidden className="size-4" /> Télécharger le relevé
            </a>
          </div>
          <div className="mt-8 border-t border-white/15 pt-5">
            <h3 className="text-xl font-medium text-white">Quelle page améliorer ?</h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-zinc-300">
              Filtre la requête dans Search Console et ouvre l’onglet Pages. Si une fiche de service reçoit déjà les impressions, vérifie son contenu avant de modifier l’accueil.
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Link href="/audit" className={action + " text-emerald-300 hover:underline"}>Auditer l’accueil <ArrowRight aria-hidden className="size-4" /></Link>
              <Link href="/login" className={action + " text-emerald-300 hover:underline"}>Suivre mon site dans Gridar <ArrowRight aria-hidden className="size-4" /></Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
