"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Check, CircleAlert, LoaderCircle, ScanSearch } from "lucide-react";
import { firstRepair, frenchChecks } from "@/lib/audit-lesson";
import type { HomepageReport } from "@/lib/homepage-check";
import { useHomepageCheck } from "./useHomepageCheck";

const link = "inline-flex min-h-11 items-center gap-2 rounded-lg py-2 text-sm font-medium text-emerald-300 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-emerald-200 active:scale-[.97] motion-safe:transition";

export function LessonResult({ report, onAudit = false, children }: {
  report: HomepageReport; onAudit?: boolean; children?: React.ReactNode;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }, [report]);

  const repair = firstRepair(report);
  const passed = report.checks.filter(c => c.passed).length;
  return (
    <div id="diagnostic-accueil" className="hero-reveal mt-5 border-t border-white/15 pt-5">
      <h3 ref={heading} tabIndex={-1} className="scroll-mt-24 wrap-anywhere text-lg font-semibold text-white outline-none">
        {report.domain} · {passed} contrôles réussis sur 8
      </h3>
      <p className="mt-1 text-sm text-zinc-400">
        HTML de l’accueil · {report.date.toLocaleString("fr-CA", { timeZone: "America/Toronto", dateStyle: "long", timeStyle: "medium" })} (heure du Québec)
      </p>
      {children}
      <div className="mt-4 rounded-xl border border-emerald-300/20 bg-emerald-300/5 p-4">
        <p className="font-semibold text-emerald-200">{repair.finding}</p>
        <p className="mt-1 text-base leading-7 text-zinc-200">{repair.advice}</p>
        {repair.sample && <p className="mt-3 rounded-lg bg-zinc-950/80 p-3 text-sm leading-6 text-zinc-300">
          Exemple fictif · {repair.sample}
        </p>}
      </div>
      <dl className="mt-4 grid gap-3 text-sm">
        {report.fields.map(([, value], i) => (
          <div key={i}>
            <dt className="font-medium text-zinc-400">{["Titre de la page", "Titre principal (H1)", "Méta-description"][i]}</dt>
            <dd className="mt-1 wrap-anywhere text-base text-white">{value.trim() || "Non détecté dans le HTML lu"}</dd>
          </div>
        ))}
      </dl>
      <details className="mt-3">
        <summary className="min-h-11 cursor-pointer rounded-lg py-2 font-medium text-emerald-300 focus-visible:ring-2 active:scale-[.97] motion-safe:transition">
          Voir les huit contrôles
        </summary>
        <ul className="divide-y divide-white/10">
          {report.checks.map(check => (
            <li key={check.key} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2 text-sm">
              <span>{frenchChecks[check.key].label}</span>
              {check.passed
                ? <span className="inline-flex items-center gap-1 text-emerald-300"><Check size={16} aria-hidden />Réussi</span>
                : <span className="inline-flex items-center gap-1 text-amber-200"><CircleAlert size={16} aria-hidden />À vérifier</span>}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm leading-6 text-zinc-400">Les longueurs et le nombre de titres sont des repères de rédaction. La détection d’un bloc JSON-LD ne valide pas son contenu.</p>
      </details>
      <p className="mt-2 text-sm leading-6 text-zinc-300">Après une correction, attends cinq minutes avant de relancer le contrôle. {onAudit ? "Le score global et les positions restent ceux du dernier audit détaillé." : "Pour vérifier la page que Google retient, suis le guide ci-dessous."}</p>
      <a href={onAudit ? "#domaine-audite" : "#domaine-accueil"} className={link}>Modifier le domaine</a>
    </div>
  );
}

export function AuditLesson() {
  const { value, edit, field, error, loading, report, submit } = useHomepageCheck("fr-CA");
  return (
    <section id="tester-accueil" aria-labelledby="test-titre" className="not-prose hero-reveal mb-8 min-w-0 scroll-mt-24 rounded-2xl border border-white/15 bg-zinc-900 p-4 text-zinc-200 sm:p-6">
      <div className="flex items-center gap-2 text-sm font-medium text-emerald-300">
        <ScanSearch size={18} aria-hidden />Diagnostic gratuit · Sans courriel
      </div>
      <h2 id="test-titre" className="mt-2 text-balance text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
        Que faut-il corriger sur ton accueil ?
      </h2>
      <p id="portee-accueil" className="mt-2 text-base leading-7 text-zinc-300">
        Vérifie le titre, les en-têtes et la description de ton site. Ces huit contrôles portent sur le HTML de l’accueil public. Ils ne mesurent ni le classement ni l’indexation.
      </p>
      <form onSubmit={submit} noValidate className="mt-4 [@media(scripting:none)]:hidden">
        <label htmlFor="domaine-accueil" className="block text-sm font-medium text-white">Ton domaine</label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input id="domaine-accueil" ref={field} type="text" inputMode="url" autoComplete="url" spellCheck={false} autoCapitalize="none"
            className="min-h-12 min-w-0 flex-1 scroll-mt-24 rounded-lg border border-white/25 bg-zinc-950 px-3 text-base text-white outline-none placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-emerald-300"
            aria-describedby={error ? "portee-accueil erreur-accueil" : "portee-accueil"} aria-invalid={!!error}
            placeholder="atelier.ca" value={value} onChange={e => edit(e.target.value)} required maxLength={270} disabled={loading} />
          <button type="submit" disabled={loading}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald-300 px-4 text-base font-semibold text-zinc-950 hover:bg-emerald-200 focus-visible:ring-2 focus-visible:ring-white active:scale-[.97] disabled:cursor-wait disabled:opacity-80 motion-safe:transition">
            {loading ? <><LoaderCircle size={17} className="motion-safe:animate-spin" aria-hidden />Vérification…</>
              : <>Vérifier mon accueil<ArrowRight size={17} aria-hidden /></>}
          </button>
        </div>
        {loading && <p role="status" className="mt-3 text-sm text-emerald-300">Lecture du HTML de ton accueil…</p>}
        {error && <p id="erreur-accueil" role="alert" className="mt-3 text-sm text-amber-200">{error}</p>}
      </form>
      <noscript>
        <p className="mt-4 text-sm text-zinc-300">Le contrôle automatique demande JavaScript. Suis l’exemple de l’atelier ci-dessous pour vérifier ton site à la main.</p>
      </noscript>
      {report && <LessonResult report={report} />}
      <div className="mt-2 flex flex-wrap gap-x-5">
        <a className={link} href={report ? "/audit?domain=" + encodeURIComponent(report.domain) : "/audit"}>
          {report ? "Préremplir l’audit détaillé" : "Ouvrir l’audit détaillé"} <ArrowRight size={15} aria-hidden />
        </a>
        <a className={link} href="/audit#exemple-rapport">Voir un exemple de rapport</a>
      </div>
      <div className="mt-3 border-t border-white/10 pt-4">
        <p className="text-sm leading-6">
          Ton titre se limite à « Accueil » ? « Affûtage de patins à Verdun » dit au client quel service il trouvera et où.
          Adapte cet exemple à ta page et vérifie l’aperçu.
        </p>
        <div className="mt-1 flex flex-wrap gap-x-5">
          <a className={link} href="/seo#atelier" hrefLang="fr-CA" lang="fr-CA">
            Rédiger un titre en français <ArrowRight size={15} aria-hidden />
          </a>
          <a className={link} href="/en/seo#atelier" hrefLang="en-CA" lang="en-CA">
            Write a title in English <ArrowRight size={15} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
