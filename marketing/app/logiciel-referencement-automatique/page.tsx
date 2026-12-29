import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Bot, Clock3, FileCheck2, ScanSearch } from "lucide-react";

import { SeoLanding, type Benefit, type FaqItem } from "@/components/SeoLanding";
import { TimeEstimate } from "./TimeEstimate";

const PAGE_URL = "https://www.gridar.app/logiciel-referencement-automatique";
const title = "Logiciel de référencement automatique | Gridar";
const description =
  "Testez votre page d’accueil, vérifiez une position au Québec et comparez les tâches SEO que Gridar automatise. Estimez le temps gagné, relecture comprise.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: { title, description, url: PAGE_URL, type: "website", siteName: "Gridar", locale: "fr_CA" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

const TASKS = [
  {
    title: "Vérifier ma page d’accueil",
    access: "Aperçu gratuit",
    text: "Entrez votre domaine. Gridar vérifie entre autres le titre et le H1 de l’accueil. Il demande un courriel pour le rapport complet.",
    href: "/audit",
  },
  {
    title: "Trouver ma position au Québec",
    access: "Contrôle gratuit",
    text: "Saisissez votre domaine, une recherche et une ville. Vérifiez quelle page apparaît dans les résultats de ce relevé local.",
    href: "/suivi-position-google-canada",
  },
  {
    title: "Comparer mes concurrents",
    access: "Aperçu gratuit",
    text: "Entrez votre domaine et ceux de deux concurrents au maximum. Repérez les recherches où un concurrent apparaît sans que votre site figure dans les résultats examinés.",
    href: "/tools/competitor-gap",
  },
  {
    title: "Préparer des articles",
    access: "Compte et site configuré",
    text: "Choisissez les mots-clés et la fréquence. Une fois l’autopilote activé, les articles restent en brouillon par défaut. Voyez comment en vérifier un avant publication.",
    href: "/seo-automatique-quebec",
  },
];

function CompareTasks() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 md:px-6">
      <section id="comparaison" aria-labelledby="choix" className="hero-reveal scroll-mt-24 pt-4">
        <h2 id="choix" className="mb-4 text-balance text-xl font-semibold tracking-tight md:text-2xl">
          Quelle tâche SEO voulez-vous automatiser ?
        </h2>
        {TASKS.map(task => (
          <Link key={task.href} href={task.href}
            className="group block rounded-lg border-t border-white/10 px-2 py-4 hover:bg-white/[.03] focus-visible:ring-2 focus-visible:ring-emerald-300 motion-safe:transition">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-300 group-hover:underline">
                {task.title}
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </span>
              <span className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-zinc-300 sm:ml-auto">
                {task.access}
              </span>
            </span>
            <span className="mt-2 block text-sm leading-relaxed text-zinc-300">{task.text}</span>
          </Link>
        ))}
      </section>

      <section id="calcul" tabIndex={-1} aria-labelledby="valeur" className="hero-reveal scroll-mt-24 rounded-2xl border border-white/10 bg-white/[.02] p-4 focus-visible:outline-2 focus-visible:outline-emerald-300 sm:p-6">
        <h2 id="valeur" className="text-balance text-xl font-semibold tracking-tight md:text-2xl">
          Combien vaut le temps gagné ?
        </h2>
        <p className="mt-3 leading-relaxed text-zinc-300">
          Comparez le même travail sur un mois, relecture comprise. Multipliez les heures gagnées
          par la valeur d’une heure, puis retirez le coût mensuel du logiciel.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Exemple fictif, sans lien avec les tarifs de Gridar. Un rapport passe de 180 à 60 minutes.
          À 45 $ CA de l’heure, les deux heures gagnées valent 90 $ CA. Après 50 $ CA de frais,
          il reste 40 $ CA en temps économisé.
        </p>
        <TimeEstimate />
      </section>
    </div>
  );
}

const BENEFITS: Benefit[] = [
  {
    icon: Clock3,
    title: "Mesurez un cycle complet",
    text: "Incluez le paramétrage, la vérification des résultats et les corrections. Refaites le calcul le deuxième mois pour isoler le temps de mise en route.",
  },
  {
    icon: ScanSearch,
    title: "Vérifiez la page trouvée",
    text: "Un rang pour votre accueil ne vous dit pas si la page du service apparaît. Conservez la requête, la date, la ville et l’adresse du résultat.",
  },
  {
    icon: FileCheck2,
    title: "Relisez un brouillon",
    text: "Vérifiez les prix, les délais et les villes desservies. Si une information manque, demandez-la à la personne qui prépare les devis.",
  },
];

const FAQ: FaqItem[] = [
  {
    question: "Que fait un logiciel de référencement automatique ?",
    answer: "Il exécute des tâches SEO répétitives, par exemple lire les balises d’une page ou chercher une adresse dans les résultats de Google. Certaines tâches se lancent à la demande. D’autres, comme la préparation de brouillons, peuvent suivre un calendrier.",
  },
  {
    question: "Peut-on utiliser Gridar gratuitement sans créer de compte ?",
    answer: "Oui. Vous pouvez consulter les premiers résultats de l’audit de votre accueil, vérifier une position dans une ville du Québec et essayer la comparaison de concurrents. La génération planifiée demande un compte et un site configuré.",
  },
  {
    question: "L’audit gratuit vérifie-t-il toutes mes pages ?",
    answer: "Il analyse la page d’accueil du domaine. Pour savoir si Google a indexé une fiche produit ou une page de service, inspectez son adresse exacte dans Google Search Console.",
  },
  {
    question: "Gridar peut-il publier sans ma validation ?",
    answer: "La publication automatique est désactivée par défaut. Pour garder la relecture, laissez cette option désactivée lorsque vous programmez la génération. Vérifiez aussi que votre site dispose du mode de publication voulu.",
  },
  {
    question: "Quand un abonnement SEO vaut-il son coût ?",
    answer: "Comparez le prix mensuel à la valeur des heures réellement libérées à qualité égale. Si le résultat est négatif, un contrôle ponctuel peut suffire. La valeur du temps gagné ne garantit aucun revenu supplémentaire.",
  },
  {
    question: "Une bonne position dans une ville vaut-elle pour tout le Canada ?",
    answer: "Non. Un relevé à Québec concerne cette ville au moment du test. Pour suivre le pays, filtrez vos données Search Console sur le Canada et comparez la même recherche et la même page sur deux périodes de durée égale.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Gridar",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Navigateur web",
  url: PAGE_URL,
  description,
  inLanguage: "fr-CA",
  provider: { "@type": "Organization", name: "Gridar", url: "https://www.gridar.app" },
  featureList: TASKS.map(task => task.title),
};

export default function LogicielReferencementAutomatiquePage() {
  return (
    <SeoLanding
      trail="Logiciel de référencement"
      badge="Premiers résultats sans inscription"
      badgeIcon={Bot}
      h1="Logiciel de référencement automatique"
      lede="Testez gratuitement votre page d’accueil ou votre position sur Google au Québec. Pour vos articles, vous pouvez programmer la rédaction et garder la relecture."
      ctaPrimary={{ href: "/audit", label: "Tester ma page d’accueil" }}
      ctaSecondary={{ href: "#calcul", label: "Estimer le temps gagné" }}
      afterHero={<CompareTasks />}
      benefitsTitle="Comment tester un logiciel SEO avant de payer ?"
      benefits={BENEFITS}
      faqTitle="Questions sur le référencement automatique"
      faq={FAQ}
      finalCtaTitle="Essayez une première vérification"
      finalCtaText="Entrez votre domaine pour voir les premiers résultats de l’audit. Vous pourrez ensuite décider des tâches à programmer."
      finalCtaPrimary={{ href: "/tools", label: "Voir les outils gratuits" }}
      finalCtaSecondary={{ href: "/login", label: "Accéder à Gridar" }}
      jsonLd={serviceJsonLd}
    >
      <h2>Un exemple de suivi pour une entreprise québécoise</h2>
      <p>
        Un atelier de Laval cherche à savoir si les gens trouvent sa page de réparation
        de vélos électriques. Son accueil a un titre et un H1. Ce contrôle ne répond
        pourtant pas à sa question.
      </p>
      <p>
        L’atelier vérifie « réparation vélo électrique Laval » dans sa ville. Si Google
        affiche la page générale de l’atelier, le responsable vérifie que la page de
        réparation décrit les moteurs pris en charge et explique comment obtenir un devis.
        Il ajoute un lien vers ce service depuis l’accueil si le passage aide les clients.
      </p>
      <p>
        Au contrôle suivant, il note quelle adresse apparaît. Pour vérifier si les clics
        vers la page de réparation progressent, il peut aussi{" "}
        <Link href="/tools/comparateur-positions-google">comparer deux exports de Search Console</Link>.
        Une variation du rang lors d’un seul relevé ne suffit pas à évaluer cette modification.
      </p>
      <h2>Que peut-on confier à un agent IA ?</h2>
      <p>
        Avec le <Link href="/mcp">connecteur MCP de Gridar</Link>, vous pouvez demander
        à un agent de consulter les positions suivies ou de préparer un article.
        Donnez-lui la page visée et les informations à vérifier. Pour l’atelier, la liste
        des moteurs réparables doit venir du mécanicien.
      </p>
    </SeoLanding>
  );
}
