import type { Metadata } from "next";
import Link from "next/link";
import { MarketingHeader } from "@/components/MarketingHeader";
import { MarketingFooter } from "@/components/MarketingFooter";
import { method, worksheet, average, csv } from "@/lib/position-guides";
import { PositionCheckTool } from "@/components/PositionCheckTool";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Globe,
  CalendarClock,
  ArrowRight,
} from "lucide-react";

const PAGE_URL = "https://www.gridar.app/suivi-position-google-canada";

const title = "Suivi de position Google au Canada | Outil gratuit Gridar";
const description = "Vérifie quelle page de ton site se classe sur Google dans dix villes du Québec. Compare ton rang local à tes données au Canada avec un tableau gratuit.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: PAGE_URL, languages: {
    "fr-CA": PAGE_URL, "en-CA": "https://www.gridar.app/tools/google-rank-checker-canada",
  } },
  openGraph: {
    title, description, url: PAGE_URL, type: "website", siteName: "Gridar", locale: "fr_CA",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

const FAQ_ITEMS = [
  {
    question: "Comment suivre ma position Google pour tout le Canada ?",
    answer: "Dans Search Console, sélectionne le pays Canada et le type de recherche Web. Filtre par requête puis ouvre Pages. Compare deux périodes de même durée avec le même appareil. Le vérificateur de cette page mesure une ville à la fois.",
  },
  {
    question: "Quelles villes puis-je vérifier gratuitement ?",
    answer: "Montréal, Québec, Gatineau, Laval, Longueuil, Sherbrooke, Trois-Rivières, Saguenay, Lévis et Terrebonne. La vérification ponctuelle ne demande ni compte ni carte de crédit. Des limites de fréquence s’appliquent.",
  },
  {
    question: "Est-ce que mon classement dans Google Maps est inclus ?",
    answer: "Gridar examine les résultats naturels du Web. Les annonces et les fiches du bloc de résultats sur la carte sont exclues du classement affiché ici.",
  },
  {
    question: "Pourquoi mon site est-il introuvable pour un mot-clé ?",
    answer: "Seuls les résultats reçus sont vérifiés. Si ton site est absent de ces résultats, vérifie le domaine saisi, y compris le sous-domaine, puis inspecte l’URL dans Search Console pour connaître son état d’indexation.",
  },
  {
    question: "À quelle fréquence faut-il refaire la mesure ?",
    answer: "Pour repérer une tendance, conserve la même ville et la même requête d’une semaine à l’autre. Gridar peut réutiliser une mesure pendant dix minutes pour une vérification identique.",
  },
];

const BENEFITS = [
  {
    icon: MapPin,
    title: "Un rang par ville",
    text: "La recherche est configurée en français au Canada pour la ville choisie. Deux personnes peuvent voir des résultats différents.",
  },
  {
    icon: Globe,
    title: "La page trouvée",
    text: "Gridar cherche la première page de ton domaine dans les résultats naturels. Vérifie si c’est bien celle que tu veux faire connaître.",
  },
  {
    icon: CalendarClock,
    title: "Une comparaison dans le temps",
    text: "Note la date, la ville et la page dans le tableau. À la prochaine mesure, tu sauras si la même page a gagné des places.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Suivi de position Google au Canada",
  description,
  url: PAGE_URL,
  serviceType: "Suivi de positionnement SEO local",
  provider: {
    "@type": "Organization",
    name: "Gridar",
    url: "https://www.gridar.app",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Québec, Canada",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function SuiviPositionGoogleCanadaPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <MarketingHeader trail="Suivi de position" />


      <main className="relative z-10">
        {/* 1. HERO */}
        <section className="max-w-4xl mx-auto px-4 md:px-6 pt-14 pb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/[0.06] px-3 py-1 text-xs text-emerald-300">
            <MapPin className="h-3.5 w-3.5" />
            Outil gratuit pour 10 villes du Québec
          </span>
          <h1 className="mt-5 text-3xl md:text-5xl font-bold tracking-tight text-zinc-50">
            Suivi de position Google au Canada
          </h1>
          <p className="mt-5 text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto">
            Où apparaît ton site quand un client cherche ton service ? Entre ton domaine,
            le mot-clé et une ville du Québec pour trouver la page classée et les premiers résultats.
          </p>
          <a href="/tools/google-rank-checker-canada" lang="en-CA" hrefLang="en-CA"
            className="mt-2 inline-flex min-h-11 items-center rounded text-sm text-emerald-300 hover:underline focus-visible:ring-2 active:scale-[.97] motion-safe:transition">
            Check English results across Canada
          </a>
        </section>

        {/* 2. L'OUTIL interactif */}
        <section id="outil" className="scroll-mt-24 px-4 md:px-6 pb-4">
          <PositionCheckTool />
          <noscript>
            <p className="mx-auto max-w-2xl text-center">Active JavaScript pour vérifier une ville ou utilise le tableau ci-dessous.</p>
          </noscript>
          <p className="mt-5 text-center text-sm text-zinc-300">
            Tu cibles tout le pays ?{" "}
            <Link className="inline-block text-emerald-300 underline underline-offset-4 transition-transform active:scale-[0.97] focus-visible:ring-2" href={`/blog/${method}`}>
              Suivre tes positions au Canada avec Search Console
            </Link>
          </p>
          <p className="mt-2 text-center text-sm text-zinc-300">
            Tu as déjà deux exports ?{" "}
            <a href="/tools/comparateur-positions-google" className="inline-block rounded text-emerald-300 underline underline-offset-4 motion-safe:transition-transform active:scale-[.97] focus-visible:ring-2">
              Comparer les positions et les clics par requête
            </a>
          </p>
        </section>

        {/* 3. BENEFICES */}
        <section className="max-w-5xl mx-auto px-4 md:px-6 py-16">
          <h2 className="text-center text-2xl md:text-3xl font-bold text-zinc-50 mb-10">
            Comment lire ton résultat
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 mb-3">
                    <Icon className="h-5 w-5 text-emerald-400" />
                  </div>
                  <h3 className="font-semibold text-zinc-100 mb-1.5">
                    {b.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {b.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. CONTENU */}
        <section className="max-w-3xl mx-auto px-4 md:px-6 pb-16">
          <article
            className="prose prose-invert max-w-none
                       prose-headings:text-zinc-100 prose-headings:tracking-tight
                       prose-h2:mt-12 prose-h2:border-t prose-h2:border-white/10 prose-h2:pt-8 prose-h2:text-2xl
                       prose-h3:text-xl prose-h3:text-zinc-100
                       prose-p:text-zinc-300 prose-li:text-zinc-300
                       prose-strong:text-zinc-100
                       prose-a:text-emerald-400 prose-a:no-underline hover:prose-a:text-emerald-300 hover:prose-a:underline"
          >
            <h2>Une position à Montréal, une moyenne au Canada</h2>
            <p>
              Imagine que ton atelier de vélo arrive en quatrième position à Montréal
              pour « réparation vélo ». Search Console indique une moyenne de 9,2 pour la même
              requête au Canada. La première mesure porte sur une recherche locale.
              La seconde regroupe les impressions obtenues pendant la période choisie.
            </p>
            <p>
              Avant de modifier la page, vérifie quelle URL reçoit les impressions.
              Si Google affiche ta page d’accueil et que les tarifs sont sur une autre page,
              ajoute un lien clair vers les tarifs depuis l’accueil.
              Tu peux aussi <Link href={`/blog/${average}`}>refaire le calcul de la position moyenne</Link>.
            </p>
            <h2>Ton tableau de suivi des positions Google</h2>
            <p>
              <a href={csv} download>Télécharger le modèle CSV gratuit</a>.
              Il contient deux semaines d’exemple fictif. Remplace les chiffres par les tiens
              et garde les clics et impressions du Canada séparés du rang de chaque ville.
            </p>
            <p>
              <Link href={`/blog/${worksheet}`}>Voir comment remplir le tableau chaque semaine</Link>.
            </p>
          </article>
        </section>

        {/* 5. FAQ */}
        <section className="max-w-3xl mx-auto px-4 md:px-6 pb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-50 mb-8 text-center">
            Questions sur le suivi de position
          </h2>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-white/10 bg-white/[0.02] p-5"
              >
                <summary className="cursor-pointer transition-transform active:scale-[0.97] focus-visible:ring-2 list-none font-semibold text-zinc-100 flex items-center justify-between gap-4">
                  {item.question}
                  <span className="text-emerald-400 transition-transform group-open:rotate-45 text-xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* 6. CTA FINAL */}
        <section className="max-w-3xl mx-auto px-4 md:px-6 pb-20">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-emerald-500/[0.08] to-transparent p-8 md:p-10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-50">
              Quelle page améliorer en premier ?
            </h2>
            <p className="mt-4 text-zinc-300 max-w-xl mx-auto">
              Lance un audit gratuit pour repérer les problèmes techniques de ton site.
              Garde ensuite la requête et la page à vérifier lors du prochain relevé.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                size="lg"
                className="active:scale-[0.97] bg-emerald-500 text-zinc-950 hover:bg-emerald-400 font-semibold"
              >
                <Link href="/audit">
                  Audit SEO gratuit
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="active:scale-[0.97] border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10 hover:text-emerald-200"
              >
                <Link href="/login">Ouvrir Gridar</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
