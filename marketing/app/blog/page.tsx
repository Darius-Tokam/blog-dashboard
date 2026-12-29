import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ChevronDown, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GridarMark } from "@/components/GridarMark";
import { BlogList } from "@/components/BlogList";
import { fetchBlogPosts } from "@/lib/blog-api";
import { newestFirst } from "@/lib/blog-search";
import { positionGuide } from "@/lib/position-guides";
import { cad, quoteCost, quoteRoutes, sampleQuotes } from "@/lib/seo-quotes";

const title = "Référencement naturel au Québec | Guides SEO de Gridar";
const description =
  "Choisis la page à améliorer, vérifie son titre et suis sa position sur Google. Un exemple à Lévis et des guides SEO pour les PME du Québec.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    title, description, locale: "fr_CA", siteName: "Gridar",
    url: "https://www.gridar.app/blog", type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const revalidate = 3600;

const steps = [
  {
    question: "Quelle page améliorer ?",
    detail: "Un client cherche « mise au point vélo Lévis ». Si ton atelier a déjà une page sur ce service, indique le prix, ce qui est inclus et comment réserver. Un article de plus sur le vélo ne répondrait pas à sa question.",
    href: "/blog/recherche-de-mots-cles-seo-au-quebec-la-methode-qui-colle-a-ton-marche",
    label: "Trouver les mots de tes clients",
  },
  {
    question: "Que corriger sur le site ?",
    detail: "Remplace un titre vague comme « Nos services » par « Mise au point de vélo à Lévis ». Garde cette promesse dans la page. Depuis l’accueil, ajoute un lien vers le service avec un libellé précis.",
    href: "/audit",
    label: "Faire l’audit gratuit de l’accueil",
  },
  {
    question: "Est-ce que ça attire des clients ?",
    detail: "Note la date du changement. Dans Search Console, filtre la page et le pays Canada. Compare les clics sur deux périodes de 28 jours, puis les réservations issues de cette page. Une meilleure position peut laisser le carnet de commandes vide.",
    href: "/suivi-position-google-canada",
    label: "Vérifier ta position par ville",
  },
];

const action = "transition active:scale-[0.97] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300";
const seasonalQuote = quoteCost(sampleQuotes[1], 6);

export default async function BlogIndexPage() {
  const posts = (await fetchBlogPosts())
    .map(positionGuide)
    .map(({ slug, title, excerpt, published_at, tags }) => ({ slug, title, excerpt, published_at, tags }))
    .sort(newestFirst);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/5 bg-zinc-950/90 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-14 flex items-center gap-2 sm:gap-3">
          <Button asChild variant="ghost" size="sm" className={`-ml-2 text-zinc-400 hover:text-white hover:bg-white/5 ${action}`}>
            <Link href="/"><ArrowLeft aria-hidden="true" />Accueil</Link>
          </Button>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-2">
            <GridarMark className="h-5 w-5" />
            <span className="font-semibold max-[350px]:hidden">Gridar</span>
            <span className="text-zinc-400 hidden sm:inline">/ Blog</span>
          </div>
          <div className="flex-1" />
          <Button asChild size="sm" className={`bg-white text-zinc-950 hover:bg-zinc-200 ${action}`}>
            <Link href="/login">Commencer</Link>
          </Button>
        </div>
      </header>

      <main>
        <section className="border-b border-white/5 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.08),transparent_60%)]">
          <div className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-2 lg:gap-14 px-4 md:px-6 py-10 md:py-16 items-start">
            <div>
              <p className="text-xs font-mono text-emerald-300 uppercase tracking-wider mb-4">Blog Gridar · Guides SEO</p>
              <h1 className="text-[clamp(1.8rem,8.5vw,3.5rem)] font-bold tracking-tight leading-[1.08] mb-5">
                Référencement naturel{" "}
                <span className="bg-gradient-to-br from-emerald-300 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  au Québec
                </span>
              </h1>
              <p className="text-base md:text-lg text-zinc-300 max-w-lg leading-relaxed">
                Le référencement naturel (SEO) aide tes clients à trouver ton site dans les résultats
                non payants de Google. Commence par une question qu’ils te posent avant de réserver.
              </p>
              <a href="#articles" className={`inline-flex gap-2 items-center mt-4 py-2 text-sm font-medium text-emerald-300 hover:text-emerald-200 ${action}`}>
                Parcourir les articles <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <nav aria-label="Guides SEO pour débuter" className="mt-1 flex flex-wrap gap-x-5">
                <a href="/seo" lang="fr-CA" hrefLang="fr-CA" className={`flex min-h-11 items-center rounded text-sm text-emerald-300 hover:underline ${action}`}>
                  Débuter en SEO avec un exemple
                </a>
                <a href="/en/seo" lang="en-CA" hrefLang="en-CA" className={`flex min-h-11 items-center rounded text-sm text-emerald-300 hover:underline ${action}`}>
                  SEO guide in English
                </a>
              </nav>
              <Link href="/referencement-pme-quebec" className={`flex min-h-11 w-fit items-center rounded text-sm text-emerald-300 hover:underline ${action}`}>
                Choisir la première correction SEO pour ta PME
              </Link>
            </div>
            <div className="rounded-2xl border border-emerald-400/20 bg-zinc-900/50 px-5 md:px-7">
              <h2 className="pt-5 pb-3 text-xs uppercase font-mono tracking-wider text-emerald-300">Exemple · Un atelier à Lévis</h2>
              {steps.map((step, index) => (
                <details key={step.href} open={index === 0} className="group border-t border-white/10">
                  <summary className={`flex cursor-pointer items-center gap-3 py-4 font-semibold list-none [&::-webkit-details-marker]:hidden hover:text-emerald-300 ${action}`}>
                    <span aria-hidden="true" className="font-mono text-sm font-normal text-zinc-400">0{index + 1}</span>
                    {step.question}
                    <ChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 text-emerald-300 group-open:rotate-180 motion-safe:transition-transform" />
                  </summary>
                  <p className="text-sm leading-relaxed text-zinc-300">{step.detail}</p>
                  <Link href={step.href} className={`inline-flex items-center gap-2 text-sm py-3 mb-1 font-medium text-emerald-300 hover:underline ${action}`}>
                    {step.label}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                  </Link>
                </details>
              ))}
              <details id="devis-atelier" className="group border-t border-white/10">
                <summary className={`flex cursor-pointer items-center gap-3 py-4 font-semibold list-none [&::-webkit-details-marker]:hidden hover:text-emerald-300 ${action}`}>
                  <span aria-hidden="true" className="font-mono text-sm font-normal text-zinc-400">04</span>
                  Combien coûte une saison avec une agence&nbsp;?
                  <ChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 text-emerald-300 group-open:rotate-180 motion-safe:transition-transform" />
                </summary>
                <p className="pt-2 text-sm leading-relaxed text-zinc-300">
                  L’atelier envisage l’offre B du comparateur pour la saison d’avril à septembre. Dans cet exemple fictif, il paie {cad(true, seasonalQuote.period)} pour
                  six mois de SEO, frais de départ inclus. Le contrat dure un an. Il reste donc {cad(true, seasonalQuote.extra)} à payer
                  après la saison, pour un total de {cad(true, seasonalQuote.committed)} avant taxes.
                </p>
                <div className="my-2 flex flex-wrap gap-x-5">
                  <a href={quoteRoutes["fr-CA"] + "#quote-example"} hrefLang="fr-CA"
                     className={`inline-flex min-h-11 items-center rounded text-sm font-medium text-emerald-300 hover:underline ${action}`}>
                    Comparer deux devis SEO en dollars canadiens
                  </a>
                  <a href={quoteRoutes["en-CA"] + "#quote-example"} lang="en-CA" hrefLang="en-CA"
                     className={`inline-flex min-h-11 items-center rounded text-sm font-medium text-emerald-300 hover:underline ${action}`}>
                    Compare Canadian SEO quotes in English
                  </a>
                </div>
              </details>
              <Link href="/rapport-seo-automatique" className={`flex min-h-12 items-center gap-2 border-t border-white/10 py-3 text-sm font-medium text-emerald-300 hover:underline ${action}`}>
                Préparer un rapport de référencement sur 28 jours
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 md:px-6 py-10">
          <BlogList posts={posts} />
          <section className="mt-16 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">Tu rédiges sans équipe ?</h2>
            <p className="text-zinc-400 mb-5 max-w-xl mx-auto">
              Pars des questions de tes clients pour choisir un sujet et préparer ton prochain article.
              {" "}Si tu hésites entre un pigiste et un outil IA,{" "}
              <Link href="/redaction-seo-quebec" className={`inline-block text-emerald-300 underline underline-offset-4 ${action}`}>
                compare le coût de rédaction
              </Link>{" "}en comptant aussi ton temps de relecture.
            </p>
            <div className="flex flex-wrap gap-3 items-center justify-center">
              <Button asChild size="lg" className={`bg-white text-zinc-950 hover:bg-zinc-200 ${action}`}>
                <Link href="/blog/ranker-sur-google-sans-equipe-de-redaction-le-systeme-qui-tient-le-rythme">
                  <PenLine aria-hidden="true" />Lire la méthode
                </Link>
              </Button>
              <Link href="/login" className={`text-sm px-2 py-3 font-medium text-emerald-300 hover:underline ${action}`}>
                Essayer Gridar
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
