"use client";

import { Suspense, useState, useEffect, useEffectEvent, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Gauge,
  Activity,
  TrendingUp,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Search,
  Loader2,
  ArrowRight,
  Download,
} from "lucide-react";
import { MarketingHeader } from "@/components/MarketingHeader";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { ToolImageHero } from "@/components/tools/ToolImageHero";
import { toast } from "sonner";
import {
  FullReportSections,
  type FullReport,
} from "@/components/audit/FullReportSections";
import { GbpVerdictSection } from "@/components/audit/GbpVerdictSection";
import { OnPageSection } from "@/components/audit/OnPageSection";
import { LessonResult } from "@/components/tools/AuditLesson";
import { useHomepageCheck } from "@/components/tools/useHomepageCheck";
import { auditReading, compareReadings } from "@/lib/audit-lesson";
import type { GbpVerdict } from "@/lib/report-api";

// Empty base = same-origin via Next.js rewrites (see next.config.ts).
// Keeps auth cookies on gridar.app so logged-in visitors hit /api/public/* without a cross-origin hop.
const API_BASE = "";

type AuditResult = {
  domain: string;
  audited_at: string | null;
  composite_score: number | null;
  /** Vrai quand une composante du score n'a pas pu etre mesuree et que le
   *  chiffre ne porte donc que sur celles qui restent. */
  score_partiel?: boolean;
  score_composantes?: {
    cle: string;
    valeur: number;
    poids_nominal: number;
    poids_effectif: number;
  }[];
  score_absentes?: { cle: string; raison: string | null }[];
  /** Les huit controles lus sur la page d'accueil. Contrairement a la vitesse
   *  et aux positions, ils sont mesurables sur tous les sites, des le premier
   *  jour, et le visiteur peut les corriger lui-meme. */
  onpage?: {
    score: number;
    controles: {
      cle: string;
      libelle: string;
      poids: number;
      reussi: boolean;
    }[];
  } | null;
  pagespeed: {
    performance?: number;
    seo?: number;
    accessibility?: number;
    avg?: number;
    error?: string;
  };
  crawl: {
    title?: string;
    h1?: string;
    meta_description?: string;
    error?: string;
  };
  // `checked` false means the lookup itself failed. Rendering that as "hors
  // top 50" told visitors their site ranked nowhere whenever our data source
  // was down or out of quota.
  top_keywords_estimated: {
    keyword: string;
    position: number | null;
    checked?: boolean;
    reason?: string;
  }[];
  // 'weak' = la page ne nomme pas son metier, les mots-cles sont notre
  // deduction et pas les siens. Les presenter sans le dire ferait passer une
  // supposition pour une mesure.
  keywords_confidence?: "strong" | "weak";
  /** "llm" quand un modele a lu la page pour en tirer de vraies requetes,
   *  "heuristique" quand on est retombe sur le decoupage en n-grammes. */
  keywords_source?: "llm" | "heuristique";
  recos_partial: { severity: "high" | "medium" | "low"; message: string }[];
  gbp?: GbpVerdict | null;
  full_report_gated: boolean;
  report_token?: string;
  full_report?: FullReport;
};

function scoreColor(s: number | null | undefined) {
  if (s == null) return "text-muted-foreground";
  if (s >= 80) return "text-emerald-500";
  if (s >= 60) return "text-amber-500";
  return "text-destructive";
}

function scoreLabel(s: number | null | undefined) {
  if (s == null) return "-";
  if (s >= 90) return "Excellent";
  if (s >= 80) return "Très bon";
  if (s >= 60) return "Correct";
  if (s >= 40) return "À améliorer";
  return "Critique";
}

// Isolate useSearchParams so the form and heading are in the static HTML.
function AuditQuery({ onLoad }: { onLoad: (domain: string, autorun: boolean) => void }) {
  const params = useSearchParams();
  const apply = useEffectEvent(onLoad);
  useEffect(() => {
    const domain = params.get("domain");
    if (domain) apply(domain, params.get("autorun") === "1");
  }, [params]);
  return null;
}

export function PublicAuditPage() {
  const check = useHomepageCheck("fr-CA");
  const { value: domain, edit: setDomain } = check;
  const [auditing, setAuditing] = useState(false);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [email, setEmail] = useState("");
  const [consented, setConsented] = useState(false);
  const [submittingLead, setSubmittingLead] = useState(false);
  const [leadCaptured, setLeadCaptured] = useState(false);
  const autorunFired = useRef(false);
  const typed = useRef(false);

  // The static input can already contain a visitor's domain before hydration.
  const restoreInput = useEffectEvent(() => {
    const value = check.field.current?.value;
    if (value) {
      typed.current = true;
      setDomain(value);
    }
  });
  useLayoutEffect(() => { restoreInput(); }, []);

  type Stats = {
    audits_this_month: number;
    leads_this_month: number;
    leads_this_week: number;
    total_leads: number;
  };
  const [stats, setStats] = useState<Stats | null>(null);
  useEffect(() => {
    fetch(`${API_BASE}/api/public/audit-stats/`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setStats(d))
      .catch(() => {});
  }, []);

  const runAuditFor = async (target: string) => {
    const clean = target.trim();
    if (!clean) return;
    setDomain(target);
    setAuditing(true);
    setResult(null);
    setLeadCaptured(false);
    try {
      const res = await fetch(`${API_BASE}/api/public/audit/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: clean }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Erreur audit");
      }
      const data = (await res.json()) as AuditResult;
      setResult(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setAuditing(false);
    }
  };

  const runAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (check.loading || auditing) return;
    await runAuditFor(domain);
  };

  const submitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmittingLead(true);
    try {
      const res = await fetch(`${API_BASE}/api/public/leads/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          domain: result?.domain || domain.trim(),
          consented_marketing: consented,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Erreur");
      }
      const body = (await res.json().catch(() => ({}))) as {
        payload?: AuditResult;
        report_token?: string;
      };
      // Server enriches the payload synchronously and returns it; fall back
      // to GET /api/public/report/<token>/ if the response shape changes or
      // the enrichment ran async.
      if (body.payload) {
        setResult(body.payload);
      } else if (body.report_token || result?.report_token) {
        const token = body.report_token || result?.report_token;
        try {
          const r = await fetch(`${API_BASE}/api/public/report/${token}/`);
          if (r.ok) {
            const data = (await r.json()) as AuditResult;
            setResult(data);
          }
        } catch {
          // non-fatal: lead is captured, fallback teasers stay hidden.
        }
      }
      setLeadCaptured(true);
      toast.success("Rapport complet débloqué.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setSubmittingLead(false);
    }
  };

  const original = result?.onpage && auditReading(result.domain, result.audited_at, result.onpage.controles);
  const baseline = original && (!check.previous || original.date > check.previous.date) ? original : check.previous;
  const diff = check.report && compareReadings(baseline, check.report);
  const recheckButton = (
    <Button type="submit" form="verifier-accueil" variant="outline"
      className="min-h-11 w-full whitespace-normal focus-visible:ring-2 active:scale-[.97] motion-safe:transition-transform sm:w-auto"
      disabled={auditing || check.loading || !(result?.domain || domain.trim())}>
      {check.loading && <Loader2 aria-hidden className="size-4 motion-safe:animate-spin" />}
      {check.loading ? "Lecture de l’accueil…" : "Vérifier mes corrections"}
    </Button>
  );
  const verification = (
    <form id="verifier-accueil" onSubmit={e => check.submit(e, result?.domain)}
      className={result || check.report || check.error ? "mb-6 min-w-0 rounded-xl border border-border bg-card p-4 sm:p-6" : ""}>
      {result && (
        <div className="print:hidden">
          <h2 className="font-semibold wrap-anywhere">Tu as modifié {result.domain} ?</h2>
          <p className="my-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Le rapport détaillé peut rester identique pendant une heure. Après publication, attends cinq minutes
            et vérifie les huit contrôles de l’accueil sans relancer l’audit complet.
          </p>
          {recheckButton}
        </div>
      )}
      {check.error && <p role="alert" className="mt-2 text-sm text-amber-200">{check.error}</p>}
      {check.report && diff && !diff.fresh && (
        <p role="status" className="mt-3 text-sm leading-6 text-amber-200">
          Aucune lecture plus récente pour {check.report.domain}. La copie de l’accueil peut durer cinq minutes.
          Réessaie après {new Date(check.report.date.getTime() + 300000).toLocaleString("fr-CA", {timeZone: "America/Toronto", dateStyle: "short", timeStyle: "medium"})} (heure du Québec).
        </p>
      )}
      {check.report && (!diff || diff.fresh) && (
        <LessonResult report={check.report} onAudit>
          {diff && (diff.changes.length ? (
            <ul className="mt-3 space-y-1 text-sm">
              {diff.changes.map(c => (
                <li key={c.key} className={c.passed ? "text-emerald-300" : "text-amber-200"}>
                  {c.passed ? "Maintenant réussi" : "À revoir depuis la dernière lecture"} · {c.label}
                </li>
              ))}
            </ul>
          ) : <p className="mt-3 text-sm">Nouvelle lecture, mêmes résultats sur les huit contrôles.</p>)}
        </LessonResult>
      )}
    </form>
  );
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Suspense fallback={null}>
        <AuditQuery onLoad={(value, autorun) => {
          if (typed.current) return;
          setDomain(value);
          if (autorun && !autorunFired.current) {
            autorunFired.current = true;
            void runAuditFor(value);
          }
        }} />
      </Suspense>
      <MarketingHeader trail="Audit SEO + GEO" />

      <ToolImageHero
        imageSrc="/hero-audit.webp"
        title="Audit SEO gratuit de ta page d’accueil"
        subtitle="Entre ton domaine pour voir quoi corriger en premier. Après publication, vérifie tes changements sans inscription."
      >
        <Card className="print:hidden">
          <CardContent className="p-4">
            <noscript>Active JavaScript pour lancer l’audit.</noscript>
            <form onSubmit={runAudit} className="flex flex-col sm:flex-row gap-2">
              <Input
                id="domaine-audite"
                ref={check.field}
                type="text"
                aria-label="Domaine à auditer"
                placeholder="tondomaine.com"
                value={domain}
                onChange={(e) => {
                  typed.current = true;
                  setDomain(e.target.value);
                }}
                disabled={auditing || check.loading}
                required
                className="min-h-11 scroll-mt-28 flex-1"
              />
              <Button type="submit" className="min-h-11 active:scale-[.97] transition-transform motion-reduce:transition-none" disabled={auditing || check.loading || !domain.trim()}>
                {auditing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Audit en cours...
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4 mr-2" />
                    Lancer l&apos;audit
                  </>
                )}
              </Button>
            </form>
            {!result && !auditing && (
              <div className="mt-3 flex flex-col items-center justify-between gap-2 border-t border-border pt-3 sm:flex-row">
                <p className="text-sm text-muted-foreground">Déjà publié une correction ?</p>
                {recheckButton}
              </div>
            )}
            {auditing && (
              <p role="status" className="text-xs text-muted-foreground mt-3 text-center">
                Analyse de ta page, de sa vitesse mobile et des positions disponibles…
              </p>
            )}
          </CardContent>
        </Card>
        {!result && !auditing && (
          <a href="#exemple-rapport" className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm text-zinc-200 underline underline-offset-4 hover:text-white focus-visible:ring-2 active:scale-[.97] motion-safe:transition-transform">
            Voir un exemple de rapport
          </a>
        )}
        <a href="/seo-checker" lang="en-CA" hrefLang="en-CA" className="inline-flex min-h-11 items-center rounded-md px-3 text-sm text-emerald-300 hover:underline focus-visible:ring-2 active:scale-[.97] motion-safe:transition">
          Homepage SEO checker in English
        </a>
      </ToolImageHero>

      <main className="max-w-5xl mx-auto px-4 pb-12">
        {!result && !auditing && verification}
        {!result && !auditing && (
          <section id="exemple-rapport" aria-labelledby="exemple-titre" className="scroll-mt-24 py-12 print:hidden">
            <p className="text-sm font-medium text-emerald-400">Exemple de rapport SEO · Cas fictif</p>
            <h2 id="exemple-titre" className="mt-3 max-w-2xl text-balance text-3xl font-medium leading-tight tracking-tight md:text-4xl" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
              Que corriger sur la page d’accueil d’un atelier vélo ?
            </h2>
            <ol className="my-7 grid gap-4 md:grid-cols-3">
              {[
                ["01", "Le constat", "Le nom de l’atelier apparaît dans le logo. Gridar ne trouve aucun titre principal (H1) dans le HTML de la page."],
                ["02", "La correction", "Donne un titre visible à la page. Par exemple, « Réparation de vélos à Québec ». Applique le style Titre 1 dans ton éditeur."],
                ["03", "La vérification", "Publie la page, attends cinq minutes et choisis « Vérifier mes corrections ». Vérifie que Gridar détecte un seul H1 avec le bon texte."],
              ].map(([number, title, body]) => (
                <li key={number} className="rounded-xl border border-border bg-card p-5">
                  <span aria-hidden="true" className="font-mono text-sm text-emerald-400">{number}</span>
                  <h3 className="mb-2 mt-3 font-semibold">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
                </li>
              ))}
            </ol>
            <div className="mb-6 border-l-2 border-emerald-400/50 pl-4 sm:pl-6">
              <h3 className="text-balance font-semibold">Quel titre verra le client sur Google&nbsp;?</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Le H1 accueille le visiteur sur la page. Google peut reprendre le titre HTML dans ses résultats ou choisir un autre texte.
                Pour cet atelier, essaie « Réparation de vélos à Québec | Vélo du Parc ». Dans la description, précise le délai et le tarif si la page les indique.
              </p>
              <div className="mt-2 flex flex-wrap gap-x-6 text-sm font-medium text-emerald-300">
                <a href="/seo#atelier" hrefLang="fr-CA"
                   className="inline-flex min-h-11 items-center rounded-md hover:underline focus-visible:ring-2 active:scale-[.97] motion-safe:transition-transform">
                  Rédiger mon titre et ma description
                </a>
                <a href="/en/seo#atelier" lang="en-CA" hrefLang="en-CA"
                   className="inline-flex min-h-11 items-center rounded-md hover:underline focus-visible:ring-2 active:scale-[.97] motion-safe:transition-transform">
                  Practise writing a page title in English
                </a>
              </div>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Ce contrôle porte sur la page d’accueil. Pour savoir si Google a indexé une fiche produit ou un article, inspecte son URL dans Google Search Console.
            </p>
            <a href="#domaine-audite" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-emerald-400 hover:underline focus-visible:ring-2 active:scale-[.97] motion-safe:transition-transform">
              Tester ma page d’accueil <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </section>
        )}
        {result && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex flex-col items-center md:items-start">
                    <div className="text-xs uppercase tracking-wide text-muted-foreground flex items-center gap-1.5 mb-1">
                      <Gauge className="h-3.5 w-3.5" />
                      Score SEO global
                    </div>
                    <div className={`text-6xl font-bold tabular-nums ${scoreColor(result.composite_score)}`}>
                      {result.composite_score ?? "-"}
                      <span className="text-2xl text-muted-foreground font-normal">/100</span>
                    </div>
                    <div className={`text-sm font-medium ${scoreColor(result.composite_score)}`}>
                      {scoreLabel(result.composite_score)}
                    </div>
                    {/* Un score calcule sur une seule composante doit le dire.
                        Sinon un site correct dont le PageSpeed n'a pas repondu
                        lit "10/100" comme un verdict sur son SEO. */}
                    {result.score_partiel && (
                      <p className="mt-2 max-w-xs text-center text-xs text-amber-300/90 md:text-left">
                        Score partiel :{" "}
                        {result.score_absentes
                          ?.map((c) =>
                            c.cle === "pagespeed" ? "la vitesse" : "les positions",
                          )
                          .join(" et ")}{" "}
                        n{"'"}a pas pu être mesuré. Le chiffre ne porte que sur le
                        reste.
                      </p>
                    )}
                  </div>
                  <div className="flex-1 text-sm text-muted-foreground">
                    <p className="mb-2">
                      Audit de <span className="font-mono text-foreground">{result.domain}</span>
                    </p>
                    {result.crawl.title && (
                      <p className="mb-1">
                        <span className="text-muted-foreground">Titre :</span>{" "}
                        <span className="text-foreground">{result.crawl.title}</span>
                      </p>
                    )}
                    {result.crawl.meta_description && (
                      <p className="line-clamp-2">
                        <span className="text-muted-foreground">Description :</span>{" "}
                        {result.crawl.meta_description}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline mt-2 bg-transparent border-0 p-0 cursor-pointer print:hidden"
                    >
                      <Download className="h-3 w-3" />
                      Sauvegarder en PDF (Ctrl+P)
                    </button>
                    {result.crawl.error && (
                      <p className="text-destructive">{result.crawl.error}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <OnPageSection onpage={result.onpage} />
            {verification}

            <GbpVerdictSection gbp={result.gbp} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Activity className="h-4 w-4" />
                    Performance mobile
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {result.pagespeed.error ? (
                    <p className="text-sm text-muted-foreground">{result.pagespeed.error}</p>
                  ) : "avg" in result.pagespeed ? (
                    <>
                      <div className={`text-3xl font-bold mb-3 ${scoreColor(result.pagespeed.avg)}`}>
                        {result.pagespeed.avg}/100
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="border rounded p-2">
                          <div className="text-[10px] uppercase text-muted-foreground">Perf</div>
                          <div className={`font-semibold ${scoreColor(result.pagespeed.performance)}`}>
                            {result.pagespeed.performance}
                          </div>
                        </div>
                        <div className="border rounded p-2">
                          <div className="text-[10px] uppercase text-muted-foreground">SEO</div>
                          <div className={`font-semibold ${scoreColor(result.pagespeed.seo)}`}>
                            {result.pagespeed.seo}
                          </div>
                        </div>
                        <div className="border rounded p-2">
                          <div className="text-[10px] uppercase text-muted-foreground">A11y</div>
                          <div className={`font-semibold ${scoreColor(result.pagespeed.accessibility)}`}>
                            {result.pagespeed.accessibility}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-muted-foreground">Pas de données</p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Mots-clés principaux (estimés)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {result.top_keywords_estimated.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      Pas réussi à extraire des mots-clés du site.
                    </p>
                  ) : (
                    <div className="space-y-1">
                      {result.keywords_confidence === "weak" && (
                        <p className="text-xs text-amber-500/90 mb-3 leading-relaxed">
                          Ta page d&apos;accueil ne nomme pas ton métier, alors
                          on a déduit ces mots-clés de son texte. Ce sont nos
                          suppositions, pas les tiennes.
                        </p>
                      )}
                      {/* D'ou viennent ces requetes : lues par un modele sur ta
                          page, ou decoupees dans son texte. Les deux methodes
                          n'ont pas la meme valeur, autant le dire. */}
                      {result.keywords_source === "llm" && (
                        <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                          Requêtes déduites de ta page d&apos;accueil, telles
                          qu&apos;un client les taperait dans Google.
                        </p>
                      )}
                      {result.top_keywords_estimated.map((kw, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between text-sm border-b border-border/30 py-1.5"
                        >
                          <span className="truncate">{kw.keyword}</span>
                          <span
                            className={`font-mono text-xs ${
                              kw.position == null
                                ? "text-muted-foreground"
                                : kw.position <= 10
                                ? "text-emerald-500"
                                : kw.position <= 30
                                ? "text-amber-500"
                                : "text-muted-foreground"
                            }`}
                          >
                            {kw.checked === false
                              ? "non vérifié"
                              : kw.position == null
                              ? "hors des premiers résultats"
                              : `#${kw.position}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  Recommandations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {result.recos_partial.map((reco, i) => (
                  <div
                    key={i}
                    className={`border rounded p-2 flex items-center gap-2 text-sm ${
                      reco.severity === "high"
                        ? "border-destructive/40 bg-destructive/5"
                        : reco.severity === "medium"
                        ? "border-amber-500/40 bg-amber-500/5"
                        : "border-muted bg-muted/20"
                    }`}
                  >
                    <AlertTriangle
                      className={`h-4 w-4 shrink-0 ${
                        reco.severity === "high"
                          ? "text-destructive"
                          : "text-amber-500"
                      }`}
                    />
                    <span>{reco.message}</span>
                  </div>
                ))}

                <div className="relative pt-2">
                  {!leadCaptured && (
                    <>
                      {/* Screen: blurred teaser + lock overlay. The teasers are
                          rendered but visually gated. */}
                      <div className="print:hidden">
                        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 backdrop-blur-sm bg-background/40 rounded">
                          <Lock className="h-6 w-6 text-primary" />
                          <p className="text-sm font-medium">
                            7 autres recos à débloquer
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Entre ton email plus bas pour les voir
                          </p>
                        </div>
                        <div className="opacity-30 select-none">
                          {[
                            { label: "Analyse de tes 3 principaux concurrents sur Google", sev: "medium" as const },
                            { label: "Liste des articles obsolètes à refresh en priorité", sev: "high" as const },
                            { label: "10 mots-clés ciblés que tu ne touches pas encore", sev: "medium" as const },
                            { label: "Backlinks: domaines référents + opportunités", sev: "low" as const },
                            { label: "Plan de génération d'articles pour les 30 prochains jours", sev: "medium" as const },
                            { label: "Schema.org + JSON-LD manquants sur tes pages clés", sev: "low" as const },
                            { label: "Comparatif Core Web Vitals desktop vs mobile", sev: "low" as const },
                          ].map((teaser, i) => (
                            <div
                              key={i}
                              className={`border rounded p-2 flex items-center gap-2 text-sm mb-2 ${
                                teaser.sev === "high"
                                  ? "border-destructive/40 bg-destructive/5"
                                  : teaser.sev === "medium"
                                  ? "border-amber-500/40 bg-amber-500/5"
                                  : "border-muted bg-muted/20"
                              }`}
                            >
                              <AlertTriangle
                                className={`h-4 w-4 shrink-0 ${
                                  teaser.sev === "high"
                                    ? "text-destructive"
                                    : teaser.sev === "medium"
                                    ? "text-amber-500"
                                    : "text-muted-foreground"
                                }`}
                              />
                              <span>{teaser.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Print: a single honest locked block. Browsers drop
                          backdrop-filter and opacity inconsistently when
                          rendering to PDF, which leaks the teasers in clear. */}
                      <div className="hidden print:flex flex-col items-center justify-center gap-2 border border-dashed rounded p-6 text-center">
                        <Lock className="h-6 w-6" />
                        <p className="text-sm font-medium">
                          7 autres recommandations sont verrouillées
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Débloque-les gratuitement en laissant ton email sur
                          gridar.app/audit
                        </p>
                      </div>
                    </>
                  )}
                  {leadCaptured && (
                    <div className="text-sm text-muted-foreground">
                      Rapport complet déverrouillé. Détails ci-dessous.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {leadCaptured && result.full_report && (
              <FullReportSections report={result.full_report} domain={result.domain} />
            )}

            {!leadCaptured && (
              <Card className="border-primary/40 bg-primary/5 print:hidden">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Lock className="h-5 w-5 text-primary" />
                    Débloque le rapport complet
                  </CardTitle>
                  <CardDescription>
                    Concurrents, articles obsolètes, top mots-clés à viser,
                    rapport détaillé avec 15+ actions concrètes. Laisse ton
                    email pour accéder à tout.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={submitEmail} className="space-y-3">
                    <div className="space-y-1">
                      <Label className="text-sm">Email professionnel</Label>
                      <Input
                        type="email"
                        placeholder="toi@tonentreprise.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={submittingLead}
                      />
                    </div>
                    <label className="flex items-start gap-2 text-xs text-muted-foreground cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consented}
                        onChange={(e) => setConsented(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-border"
                      />
                      <span>
                        J&apos;accepte de recevoir des conseils SEO gratuits par
                        email. Tu peux te désinscrire en 1 clic. Conforme Loi 25
                        (Québec) et RGPD.
                      </span>
                    </label>
                    <Button
                      type="submit"
                      disabled={submittingLead || !email.trim()}
                      className="w-full"
                    >
                      {submittingLead ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                      )}
                      Accéder au rapport complet
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}

            {leadCaptured && (
              <Card className="border-emerald-500/40 bg-emerald-500/10 print:hidden">
                <CardContent className="p-6 text-center space-y-3">
                  <CheckCircle2 className="h-10 w-10 mx-auto text-emerald-500" />
                  <h3 className="font-semibold">Rapport débloqué</h3>
                  <p className="text-sm text-muted-foreground">
                    Pour aller plus loin, crée un compte Gridar et connecte ton
                    Google Search Console. On saura mesurer tes vraies
                    positions et générer les articles qui manquent.
                  </p>
                  <Link href="/login">
                    <Button>
                      Créer mon compte
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </main>

      <CinematicFooter />
    </div>
  );
}
