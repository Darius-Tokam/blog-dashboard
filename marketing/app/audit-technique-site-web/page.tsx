import type { Metadata } from "next";
import Link from "next/link";
import { Bug, FileSearch, Gauge, Link2, Repeat, Search } from "lucide-react";

import { SeoLanding, type Benefit, type FaqItem } from "@/components/SeoLanding";

const PAGE_URL = "https://www.gridar.app/audit-technique-site-web";
const title = "Audit technique de site web après une refonte";
const description =
  "Une page manque dans Google après une refonte ? Pars du message de Search Console pour vérifier la redirection, la canonique ou le blocage et tester la correction.";

export const metadata: Metadata = {
  title: { absolute: title + " | Gridar" },
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: { title, description, url: PAGE_URL, type: "website", siteName: "Gridar", locale: "fr_CA" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

const CHECKS = [
  {
    label: "Google ne connaît pas cette URL",
    action: "Ouvre la fiche depuis une autre page du site. Vérifie que le lien mène directement à la bonne adresse et que cette adresse figure dans le sitemap. Corrige en priorité une fiche accessible uniquement par la recherche interne.",
    proof: "Depuis la catégorie, suis le lien vers la fiche. Vérifie que le test en ligne de la fiche réussit. La découverte par Google reste à confirmer.",
  },
  {
    label: "Page détectée, en attente d’exploration",
    action: "Google connaît l’adresse. Vérifie si le serveur renvoie régulièrement des erreurs 5xx et si le lien de la catégorie mène à une série de redirections. Donne au lecteur un lien direct vers la version publique.",
    proof: "Cherche une date de dernière exploration dans l’inspection de l’URL. Tant que la date manque, le test en ligne te renseigne seulement sur l’accès actuel.",
  },
  {
    label: "Page explorée, actuellement non indexée",
    action: "Compare la date de visite à la dernière mise à jour. Si Google a déjà vu la nouvelle version, ouvre le HTML exploré et compare le contenu principal avec celui de la fiche la plus proche. Une fiche de service devrait préciser son périmètre et les conditions propres à cette offre.",
    proof: "Vérifie que les éléments distinctifs apparaissent dans le rendu. Si tout est accessible, le message seul ne permet pas d’attribuer une cause au choix de Google.",
  },
  {
    label: "Google retient une autre adresse canonique",
    action: "Décide quelle adresse doit recevoir les visiteurs. Compare les deux pages, la balise canonique, le sitemap et les liens du menu. Si la bonne version est déjà retenue, garde l’autre comme variante. Pour un déplacement définitif, redirige l’ancienne adresse vers son équivalent.",
    proof: "Après une nouvelle exploration, compare la canonique sélectionnée par Google à celle que tu as déclarée. Le test en ligne seul ne donne pas ce choix.",
  },
  {
    label: "Accès bloqué ou instruction noindex",
    action: "Vérifie d’abord si la page doit être publique. Préserve la protection des espaces privés. Pour une page publique, examine la règle robots.txt qui limite l’exploration, puis cherche noindex dans le HTML et l’en-tête HTTP X-Robots-Tag. Google doit pouvoir lire la page pour voir cette instruction.",
    proof: "Le test en ligne de la page destinée à Google doit indiquer que l’exploration et l’indexation sont autorisées. Vérifie ensuite le verdict dans l’index.",
  },
  {
    label: "Redirection, erreur 404 ou erreur serveur",
    action: "Dans ton navigateur, ouvre l’onglet Réseau, conserve le journal et recharge l’ancienne adresse. Pour une page déplacée, vise un seul saut permanent vers la page équivalente. Si la fiche a disparu sans équivalent, retire les liens vers elle et garde une réponse 404 ou 410. En cas de 5xx, rétablis le service avant de changer le texte.",
    proof: "Une page active doit fournir le contenu attendu et répondre en 200. Une ancienne adresse redirigée peut rester exclue de l’index. Inspecte sa destination.",
  },
];

function Diagnostic() {
  return (
    <section id="diagnostic" aria-labelledby="diagnostic-title" className="mx-auto max-w-3xl scroll-mt-24 px-4 pt-6 md:px-6">
      <h2 id="diagnostic-title" className="text-2xl font-bold tracking-tight text-zinc-50 md:text-3xl">
        Que dit Google sur ta page ?
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-300">
        Dans <a className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200 focus-visible:outline-2" href="https://search.google.com/search-console">Search Console</a>,
        inspecte l’adresse complète de la fiche. Note la date de dernière exploration, puis ouvre le cas qui correspond au résultat.
      </p>
      <div className="mt-6 space-y-3">
        {CHECKS.map(({ label, action, proof }) => (
          <details key={label} className="group rounded-xl border border-white/10 bg-white/[0.02] open:border-emerald-400/40">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-semibold text-zinc-100 hover:bg-white/[0.03]">
              {label}
              <span aria-hidden="true" className="text-xl text-emerald-400 group-open:rotate-45 motion-safe:transition-transform">+</span>
            </summary>
            <div className="space-y-3 px-5 pb-5 leading-relaxed text-zinc-300">
              <p>{action}</p>
              <p><strong className="text-emerald-300">Contrôle</strong> • {proof}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

const BENEFITS: Benefit[] = [
  { icon: Repeat, title: "Chemin de la page", text: "Note l’adresse de départ, les codes HTTP et la destination finale. Vérifie aussi les liens du menu." },
  { icon: Bug, title: "Droit de lecture", text: "Ouvre la page sans connexion à ton compte. Une fiche publique qui exige une session mérite une vérification." },
  { icon: FileSearch, title: "Contenu rendu", text: "Cherche le nom du service et son tarif dans le rendu de Google. Un écran de chargement à leur place justifie un test du JavaScript." },
  { icon: Link2, title: "Adresse de référence", text: "Compare la canonique déclarée au lien de la catégorie et à l’URL du sitemap. Repère les différences de domaine et de langue." },
  { icon: Search, title: "Présence dans Google", text: "Relève le verdict d’indexation et sa date. Une page accessible aujourd’hui peut encore attendre une visite de Google." },
  { icon: Gauge, title: "Résultat au Canada", text: "Dans le rapport Performances, filtre par page et par pays. Compare les impressions et les clics sur deux périodes de même durée." },
];

const FAQ: FaqItem[] = [
  {
    question: "Comment faire un audit technique de site web après une refonte ?",
    answer: "Pars d’une adresse qui recevait des visites avant la refonte. Vérifie son trajet jusqu’à la page actuelle, inspecte cette destination dans Google et compare les dates. Répète le test sur une autre page du même modèle avant de généraliser la correction.",
  },
  {
    question: "Pourquoi le test en ligne réussit-il alors que la page reste hors de Google ?",
    answer: "Le test en ligne examine la page au moment de la demande. Le résultat initial de l’inspection décrit ce que Google a conservé. Une réponse 200 et une exploration autorisée ne garantissent ni indexation ni position.",
  },
  {
    question: "Faut-il retirer toutes les redirections ?",
    answer: "Garde les redirections qui conduisent les visiteurs d’anciennes adresses vers leurs équivalents. Mets à jour les liens internes pour qu’ils atteignent directement la page finale.",
  },
  {
    question: "Que vérifie l’audit gratuit de Gridar ?",
    answer: "Le test public analyse la page d’accueil du domaine. Pour une fiche produit ou une page de service, inspecte son adresse dans Search Console. Pour inventorier tous les liens cassés, il faut explorer le site au complet.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  description,
  url: PAGE_URL,
  inLanguage: "fr-CA",
  publisher: { "@type": "Organization", name: "Gridar", url: "https://www.gridar.app" },
};

export default function AuditTechniqueSiteWebPage() {
  return (
    <SeoLanding
      trail="Audit technique"
      badge="Diagnostic SEO par URL"
      badgeIcon={FileSearch}
      h1="Audit technique de site web après une refonte"
      lede="Ton accueil fonctionne, mais une fiche de service a disparu de Google ? Vérifie l’adresse exacte de la fiche pour savoir quoi corriger et comment contrôler le résultat."
      ctaPrimary={{ href: "#diagnostic", label: "Vérifier ma fiche" }}
      ctaSecondary={{ href: "/audit", label: "Tester mon accueil" }}
      afterHero={<Diagnostic />}
      benefitsTitle="Les six vérifications à garder dans ton rapport"
      benefits={BENEFITS}
      faqTitle="Questions sur l’audit technique"
      faq={FAQ}
      finalCtaTitle="La page à tester est ton accueil ?"
      finalCtaText="Entre ton domaine pour lancer le diagnostic gratuit de l’accueil. Tu peux aussi lire le rapport d’un atelier vélo avant de commencer."
      finalCtaPrimary={{ href: "/audit", label: "Tester mon accueil" }}
      finalCtaSecondary={{ href: "/audit#exemple-rapport", label: "Voir le rapport type" }}
      jsonLd={jsonLd}
    >
      <h2>Un cas au Québec avec deux adresses pour une seule page</h2>
      <p>
        Le 29 décembre 2026, nous avons vérifié la <Link href="/audit-seo-gratuit-quebec">page d’audit gratuit au Québec</Link> de Gridar.
        Dans Search Console, Google retenait encore l’adresse sans www. La dernière visite affichée pour la version avec www remontait au 1er juillet.
      </p>
      <ol>
        <li><strong>Ancienne adresse.</strong> Sans www, le serveur a répondu en 308 et envoyé le navigateur directement vers la version avec www.</li>
        <li><strong>Page actuelle.</strong> Avec www, elle a répondu en 200. Sa balise canonique indiquait bien cette même adresse.</li>
        <li><strong>Décision.</strong> Nous avons gardé la redirection. Pour confirmer le changement dans Google, il faudra relever la date de la prochaine exploration et la canonique choisie.</li>
      </ol>
      <p>
        Google explique le rôle des <a href="https://developers.google.com/search/docs/crawling-indexing/301-redirects?hl=fr">redirections permanentes</a>,
        les <a href="https://support.google.com/webmasters/answer/7440203?hl=fr">motifs d’exclusion</a> et les
        {" "}<a href="https://support.google.com/webmasters/answer/9012289?hl=fr">limites du test en ligne</a>.
      </p>

      <h2>Quelle correction demander à ton agence ?</h2>
      <p>
        Imagine un atelier de Québec qui a déplacé sa page de réparation de vélos. Le lien du menu mène encore à l’ancienne fiche. Voici une demande que l’équipe peut tester.
      </p>
      <blockquote>
        Après la refonte, le lien « Réparation » du menu ouvre /atelier et affiche une erreur 404.
        La fiche existe à /services/reparation. Peux-tu mettre à jour le menu et rediriger l’ancienne adresse en 301 ou 308 vers la nouvelle ?
        Pour valider, vérifie que le menu ouvre directement la fiche en 200 et que l’ancien favori y arrive en un seul saut.
      </blockquote>
      <p>
        Si tu demandes un devis, précise le nombre de modèles touchés et qui vérifiera les corrections.
        Le <Link href="/tools/services-seo-canada#request">modèle de demande de devis SEO au Canada</Link> aide à comparer les travaux inclus.
      </p>

      <h2>Si la page est déjà indexée</h2>
      <p>
        Filtre les performances sur le Canada et sur l’adresse exacte. Si les impressions se maintiennent et que les clics baissent, regarde les recherches concernées et
        {" "}<Link href="/seo#atelier">compare ton titre avec la question du lecteur</Link>. Si la position varie selon la ville, reprends le
        {" "}<Link href="/suivi-position-google-canada">suivi des positions au Canada</Link> avec la même requête et le même lieu.
      </p>
      <p>
        Pour choisir entre une correction sur tout le site et la reprise d’une seule fiche, vois comment
        {" "}<Link href="/referencement-pme-quebec">prioriser le référencement d’une PME au Québec</Link>.
      </p>
    </SeoLanding>
  );
}
