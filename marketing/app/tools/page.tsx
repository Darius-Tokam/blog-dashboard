import type { Metadata } from "next";
import Link from "next/link";
import { quoteRoutes } from "@/lib/seo-quotes";
import {
  Calculator,
  ReceiptText,
  Eye,
  Search,
  BarChart3,
  Target,
  TrendingUp,
  Quote,
  GitCompare,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Outils SEO gratuits au Canada pour auditer et suivre un site",
  description:
    "Lance un audit SEO gratuit, vérifie ta position au Québec et estime le coût de tes outils en dollars canadiens. Choisis la vérification adaptée à ton site.",
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "Outils SEO gratuits au Canada | Gridar",
    description:
      "Teste ton site, compare les résultats de tes concurrents et vérifie tes positions dans dix villes du Québec.",
    url: "https://www.gridar.app/tools",
    type: "website",
  },
};

type ToolCard = {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  available: boolean;
};

const tools: ToolCard[] = [
  {
    title: "Audit SEO gratuit",
    description:
      "Analyse ta page d’accueil et consulte les premières corrections proposées. Un exemple de rapport te montre comment les vérifier.",
    href: "/audit",
    icon: Search,
    badge: "Populaire",
    available: true,
  },
  {
    title: "Visibilité dans les réponses IA",
    description:
      "Découvre si les assistants interrogés mentionnent ton entreprise sur des questions liées à ton activité.",
    href: "/tools/ai-visibility-checker",
    icon: Eye,
    available: true,
  },
  {
    title: "Mots-clés des concurrents",
    description:
      "Compare les mots-clés de deux sites pour repérer une question que tes pages ne traitent pas encore.",
    href: "/tools/competitor-gap",
    icon: GitCompare,
    available: true,
  },
  {
    title: "Difficulté d’un mot-clé",
    description:
      "Évalue la difficulté d’une recherche pour ton domaine avant de consacrer du temps à un nouvel article.",
    href: "/tools/keyword-difficulty",
    icon: Target,
    available: true,
  },
  {
    title: "Rendement du SEO",
    description:
      "Compare trois scénarios de visites, de demandes et de ventes à partir de tes hypothèses.",
    href: "/tools/seo-roi-calculator",
    icon: TrendingUp,
    available: true,
  },
  {
    title: "Sources citées par l’IA",
    description:
      "Repère les domaines que Gemini propose quand on lui demande des sources sur ton activité.",
    href: "/tools/ai-citation-checker",
    icon: Quote,
    available: true,
  },
  {
    title: "Comparaison de concurrents",
    description:
      "Compare ton site à un concurrent pour choisir les différences à examiner en premier.",
    href: "/tools/competitor-compare",
    icon: GitCompare,
    available: true,
  },
  {
    title: "Suivi de position Google",
    description:
      "Vérifie la page classée pour ton mot-clé dans une des dix villes du Québec couvertes par Gridar.",
    href: "/suivi-position-google-canada",
    icon: BarChart3,
    available: true,
  },
  {
    title: "Google Rank Checker Canada",
    description: "Vérifie ton rang en anglais au Canada ou dans l’une des 16 villes proposées et enregistre ton relevé daté.",
    href: "/tools/google-rank-checker-canada",
    icon: BarChart3,
    available: true,
  },
  {
    title: "Évolution des positions Google",
    description: "Compare deux exports de Search Console pour trouver les requêtes proches du top 3 et vérifier les clics gagnés ou perdus.",
    href: "/tools/comparateur-positions-google",
    icon: TrendingUp,
    available: true,
  },
  {
    title: "Devis de services SEO au Canada",
    description:
      "Compare deux offres en dollars canadiens. Vérifie ce qu’il te restera à payer si ton mandat se termine avant la fin de l’engagement.",
    href: quoteRoutes["fr-CA"],
    icon: ReceiptText,
    available: true,
  },
  {
    title: "Budget des logiciels SEO",
    description:
      "Additionne tes abonnements, puis coche ceux que tu pourrais arrêter. Compare tes dépenses sur un mois et sur un an.",
    href: "/calculateur-prix-outils-seo-canada",
    icon: Calculator,
    available: true,
  },
];

const guides = [
  ["Auditer un site", [
    ["audit-seo-gratuit-quebec", "Audit gratuit au Québec"],
    ["audit-technique-site-web", "Audit technique"],
    ["audit-seo-quebec-instantane", "Contrôle du titre et du H1"],
    ["rapport-seo-automatique", "Lire un rapport SEO"],
  ]],
  ["Choisir un logiciel", [
    ["logiciel-seo-pme-quebec", "Outils pour PME"],
    ["logiciel-seo-local-quebec", "Référencement local"],
    ["logiciel-seo-quebec", "Logiciel SEO en français"],
    ["calculateur-prix-outils-seo-canada", "Coût des outils au Canada"],
    ["logiciel-referencement-automatique#calcul", "Valeur du temps gagné avec un logiciel SEO"],
  ]],
  ["Comparer les approches", [
    ["gridar-vs-ahrefs-quel-outil-seo-pour-le-quebec", "Gridar et Ahrefs"],
    ["gridar-vs-surfer-seo-quel-outil-choisir-au-quebec", "Gridar et Surfer SEO"],
    ["redaction-seo-quebec", "Rédaction SEO au Québec"],
    ["seo-automatique-quebec", "Automatisation du SEO"],
  ]],
] as const;

export default function ToolsHubPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 md:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1
          style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
          className="text-4xl md:text-6xl font-medium tracking-tight mb-5 text-white"
        >
          Outils SEO gratuits au Canada
        </h1>
        <p className="text-base md:text-lg text-zinc-400">
          Commence par un audit si tu ignores quelle page corriger. Pour une recherche précise,
          vérifie ton classement local ou compare les sites qui apparaissent déjà.
        </p>
        <a href="/en/tools" lang="en-CA" hrefLang="en-CA"
           className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium text-emerald-300 hover:underline focus-visible:ring-2 active:scale-[.97] motion-safe:transition">
          Choose an SEO tool in English <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tools.map((tool) => (
          <ToolCardComponent key={tool.href} tool={tool} />
        ))}
      </div>
      <a href="/seo-checker" lang="en-CA" hrefLang="en-CA"
         className="mt-4 mr-4 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium text-emerald-300 hover:underline focus-visible:ring-2 active:scale-[.97] motion-safe:transition">
        Free SEO checker in English <ArrowRight size={16} aria-hidden="true" />
      </a>
      <a href="/tools/keyword-rank-tracker" lang="en-CA" hrefLang="en-CA"
         className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium text-emerald-300 hover:underline focus-visible:ring-2 active:scale-[.97] motion-safe:transition">
        Keyword rank tracker for Canada in English <ArrowRight size={16} aria-hidden="true" />
      </a>
      <aside className="hero-reveal mt-10 rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:p-7">
        <h2 className="text-xl font-semibold">Les mêmes sites arrivent-ils en tête dans les deux langues ?</h2>
        <p className="mt-2 max-w-2xl leading-7 text-zinc-300">Explore les trois premiers résultats de 48 recherches Google au Canada et télécharge les données.</p>
        <div className="mt-3 flex flex-wrap gap-x-6 text-emerald-300">
          <a className="inline-flex min-h-11 items-center rounded hover:underline focus-visible:ring-2 active:scale-[.97] motion-safe:transition" href="/seo-bilingue-canada">Étude sur le SEO bilingue au Canada</a>
          <a className="inline-flex min-h-11 items-center rounded hover:underline focus-visible:ring-2 active:scale-[.97] motion-safe:transition" href="/canadian-seo" lang="en-CA" hrefLang="en-CA">Canadian SEO study in English</a>
        </div>
      </aside>
      <nav aria-label="Guides SEO" className="mt-12 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">
        {guides.map(([heading, links]) => (
          <div key={heading}>
            <h2 className="mb-3 font-semibold text-white">{heading}</h2>
            {links.map(([slug, label]) => (
              <Link key={slug} href={"/" + slug} prefetch={false} className="block w-fit rounded py-2 text-sm text-zinc-300 transition-all duration-200 hover:text-emerald-300 motion-safe:hover:translate-x-1 active:scale-[0.97] motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-emerald-300">
                {label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
    </div>
  );
}

function ToolCardComponent({ tool }: { tool: ToolCard }) {
  const Icon = tool.icon;
  const inner = (
    <div
      className={`group relative rounded-xl border p-6 transition-all duration-200 ${
        tool.available
          ? "border-white/10 bg-white/[0.02] hover:border-emerald-500/30 hover:bg-emerald-500/[0.03] cursor-pointer"
          : "border-white/5 bg-white/[0.01] opacity-60"
      }`}
    >
      <div className="flex flex-wrap items-start gap-3 justify-between mb-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
            <Icon className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-semibold text-zinc-100">{tool.title}</h2>
        </div>
        {tool.badge && (
          <span
            className={`text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full ${
              tool.badge === "Populaire"
                ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                : "bg-zinc-800 text-zinc-500 border border-zinc-700"
            }`}
          >
            {tool.badge}
          </span>
        )}
      </div>
      <p className="text-sm text-zinc-400 mb-4">{tool.description}</p>
      {tool.available && (
        <div className="flex items-center gap-1 text-sm font-medium text-emerald-400 group-hover:gap-2 transition-all">
          <span>Essayer gratuitement</span>
          <ArrowRight className="h-4 w-4" />
        </div>
      )}
    </div>
  );

  if (!tool.available) return inner;
  return <Link href={tool.href} className="min-w-0 rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-300 motion-safe:transition-transform active:scale-[0.97]">{inner}</Link>;
}
