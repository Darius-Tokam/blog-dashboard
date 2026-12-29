import type { Metadata } from "next";
import Link from "next/link";
import { Building2, ChevronDown, Coins, Languages, MapPin, Scale, Timer } from "lucide-react";

import { SeoLanding, type Benefit, type FaqItem } from "@/components/SeoLanding";

const PAGE_URL = "https://www.gridar.app/referencement-pme-quebec";
const title = "Référencement pour PME au Québec | Guide Gridar";
const description =
  "Google affiche la mauvaise page ou les visites ne donnent aucun appel ? Choisissez une action pour votre PME au Québec et mesurez son effet sur les demandes.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: { title, description, url: PAGE_URL, type: "website", siteName: "Gridar", locale: "fr_CA" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

const CASES = [
  {
    label: "Je ne trouve pas ma page dans Google",
    action: "Collez son adresse exacte dans l’inspection d’URL de Search Console. Si Google a choisi une autre adresse, ouvrez-la avant de créer une page de plus.",
    check: "Si la page manque dans l’index, lisez le motif et vérifiez qu’un lien du site permet de l’atteindre. Si elle est indexée, regardez les recherches qui la font apparaître.",
    href: "/audit-technique-site-web",
    link: "Distinguer exploration et indexation",
  },
  {
    label: "Google affiche la mauvaise page",
    action: "Dans le rapport Performances de Search Console, filtrez la recherche exacte puis ouvrez Pages. Comparez les deux adresses et vérifiez laquelle répond à la question du client.",
    check: "Sur la page qui reçoit les visites, ajoutez un lien vers le service demandé. Suivez les clics des deux adresses et leur total avant de décider de les regrouper.",
    href: "/suivi-position-google-canada",
    link: "Vérifier quelle page ressort pour une recherche",
  },
  {
    label: "Ma page apparaît, mais personne ne clique",
    action: "Prenez une recherche qui revient souvent. Lisez le titre affiché dans Google. Est-ce que votre client peut y reconnaître le service recherché et le secteur desservi ?",
    check: "Essayez un titre plus précis. À pays, appareil et position comparables, vérifiez si la part des impressions qui donnent un clic augmente.",
    href: "/seo",
    link: "Essayer un titre et télécharger le brouillon",
  },
  {
    label: "Je reçois des visites, mais peu de demandes",
    action: "Sur un téléphone, partez de la page visitée. Cherchez le prix ou la façon d’obtenir une soumission, la zone desservie et le prochain créneau. Testez le bouton de contact.",
    check: "Notez les demandes qui concernent réellement ce service. Comptez séparément les clics sur le numéro et les appels reçus.",
    href: "/rapport-seo-automatique",
    link: "Comparer les clics sur deux périodes de 28 jours",
  },
];

function Priorities() {
  return (
    <section id="priorites" aria-labelledby="choix-pme" tabIndex={-1}
      className="hero-reveal mx-auto max-w-3xl scroll-mt-24 px-4 pt-4 md:px-6">
      <div className="rounded-2xl border border-emerald-400/20 bg-zinc-900/50 px-5 pb-1 md:px-7">
        <h2 id="choix-pme" className="pt-6 pb-4 text-balance text-xl font-semibold tracking-tight md:text-2xl">
          Que voyez-vous sur le site ?
        </h2>
        {CASES.map((item, i) => (
          <details key={item.href} name="priorite-pme" className="group border-t border-white/10">
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 rounded py-4 font-medium hover:text-emerald-300 [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="font-mono text-sm text-zinc-400">0{i + 1}</span>
              {item.label}
              <ChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 text-emerald-300 group-open:rotate-180 motion-safe:transition-transform" />
            </summary>
            <div className="space-y-3 pb-4 text-base leading-relaxed text-zinc-300 md:pl-7">
              <p>{item.action}</p>
              <p><strong className="text-zinc-100">À suivre</strong>{" · "}{item.check}</p>
              <Link className="inline-flex min-h-11 items-center rounded font-medium text-emerald-300 underline underline-offset-4 hover:text-emerald-200 focus-visible:ring-2 focus-visible:ring-emerald-300 motion-safe:transition" href={item.href}>
                {item.link}
              </Link>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

const BENEFITS: Benefit[] = [
  {
    icon: MapPin,
    title: "Le marché",
    text: "Notez où le client peut acheter. Une réparation à l’atelier et une commande livrée au Canada ont des zones de service différentes.",
  },
  {
    icon: Languages,
    title: "La recherche",
    text: "Reprenez les mots d’un appel ou d’un courriel, dans la langue du client. Gardez une seule question pour ce premier essai.",
  },
  {
    icon: Building2,
    title: "La page",
    text: "Ouvrez la page qui répond déjà à la question. Où le client trouve-t-il la réponse et comment peut-il passer à l’étape suivante ?",
  },
  {
    icon: Scale,
    title: "Le point de départ",
    text: "Relevez les impressions, les clics et les demandes pour ce service. Précisez la période et la source de chaque chiffre.",
  },
  {
    icon: Timer,
    title: "La correction",
    text: "Notez ce que vous changez et à quelle date. Vérifiez ensuite si Google a revisité la page dans Search Console.",
  },
  {
    icon: Coins,
    title: "Le résultat",
    text: "Comparez les demandes qui ont mené à une réservation ou à une vente. Si le volume est faible, prolongez l’observation.",
  },
];

const FAQ: FaqItem[] = [
  {
    question: "Combien coûte le référencement pour une PME au Québec ?",
    answer: "Pour comparer deux soumissions, additionnez les frais de départ et les mensualités sur la durée du contrat. Ajoutez votre temps de révision et vérifiez qui paie les outils. Demandez quelle page sera corrigée, par qui et comment vous pourrez vérifier le travail.",
  },
  {
    question: "Pourquoi ma position change-t-elle selon la ville ?",
    answer: "Pour les résultats locaux, Google tient compte de la pertinence, de la distance et de la popularité. Comparez la même recherche dans chaque ville avec les mêmes réglages. Relevez séparément la place de votre site et la présence de votre fiche sur la carte.",
  },
  {
    question: "Quand faut-il proposer une page en anglais ?",
    answer: "Regardez les demandes reçues en anglais et les recherches qui amènent des clients. Si votre équipe peut servir ces personnes, commencez par le service le plus demandé. Donnez une adresse distincte à chaque version et reliez les deux pages.",
  },
  {
    question: "Une fiche d’établissement Google suffit-elle ?",
    answer: "La fiche peut renseigner sur vos heures et votre emplacement. Votre site peut préciser les conditions du service, présenter un exemple de réalisation et recevoir une demande de soumission. Une fiche complète ne garantit aucune place sur la carte.",
  },
  {
    question: "Quand pourrai-je mesurer les résultats ?",
    answer: "Vérifiez d’abord la date du dernier passage de Google. Quand la page a été revue, comparez deux périodes complètes de même durée. Pour une activité saisonnière, consultez aussi les mêmes semaines de l’année précédente. Aucun délai ne garantit une position.",
  },
  {
    question: "Faut-il créer une page pour chaque ville desservie ?",
    answer: "Une seule page suffit souvent pour décrire votre territoire. Une page locale devient utile quand elle précise par exemple un lieu de collecte, des horaires ou une équipe propres à cette ville. Évitez de recopier le même texte en changeant le nom de la municipalité.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Référencement naturel pour les PME du Québec",
  serviceType: "SEO local et technique pour PME",
  description: "Audit de la page d’accueil et suivi des positions dans Google au Canada pour les PME québécoises.",
  url: PAGE_URL,
  provider: { "@type": "Organization", name: "Gridar", url: "https://www.gridar.app" },
  areaServed: { "@type": "AdministrativeArea", name: "Québec, Canada" },
};

export default function ReferencementPmeQuebecPage() {
  return (
    <SeoLanding
      trail="Référencement PME Québec"
      badge="Guide pratique · Québec"
      badgeIcon={MapPin}
      h1="Référencement pour PME au Québec"
      lede="Votre site apparaît dans Google, mais le téléphone sonne peu ? Partez du problème que vous observez pour choisir la première page à corriger."
      ctaPrimary={{ href: "#priorites", label: "Choisir ma première action" }}
      ctaSecondary={{ href: "/audit", label: "Vérifier mon accueil" }}
      afterHero={<Priorities />}
      benefitsTitle="Que noter avant de modifier une page ?"
      benefits={BENEFITS}
      faqTitle="Questions des PME sur le référencement au Québec"
      faq={FAQ}
      finalCtaTitle="Quelle page trouve votre prochain client ?"
      finalCtaText="Prenez un service, une ville et une recherche précise. Notez la page qui apparaît et vérifiez si elle permet de demander une soumission."
      finalCtaPrimary={{ href: "/suivi-position-google-canada", label: "Vérifier ma position" }}
      finalCtaSecondary={{ href: "/tools", label: "Explorer les outils" }}
      jsonLd={serviceJsonLd}
    >
      <h2>Une même PME peut vendre à Lévis et partout au Canada</h2>
      <p>
        Prenons un atelier de vélos fictif à Lévis. Il règle les freins sur place et expédie des
        pièces au Canada. Pour choisir la page à améliorer, regardez ce que le client veut faire.
      </p>
      <h3>Le client veut faire régler ses freins à Lévis</h3>
      <p>
        Il lui faut le tarif, les heures de dépôt et un moyen de réserver. Si Google affiche
        l’accueil pour « réglage freins vélo Lévis », ajoutez-y un lien vers les tarifs de
        l’atelier. Vérifiez aussi les heures sur la fiche d’établissement. Vous pouvez{" "}
        <Link href="/logiciel-seo-local-quebec">comparer deux villes en séparant la carte et le site</Link>.
      </p>
      <h3>Le client cherche des pièces compatibles à faire livrer</h3>
      <p>
        Sur la fiche des plaquettes, indiquez les modèles de freins compatibles, le coût de livraison et
        les conditions de retour. Si des acheteurs vous écrivent en anglais, comparez leurs formulations
        à celles des clients francophones avant de traduire la fiche.
      </p>
      <p>
        Dans notre <Link href="/seo-bilingue-canada">étude bilingue de 48 recherches au Canada</Link>,
        la requête « seo agency canada » donne les trois mêmes noms d’hôte dans les deux langues,
        dans un ordre différent. Pour « seo consultant canada », un seul nom reste commun.
        L’échantillon porte sur le référencement. Pour les pièces de vélo, refaites la comparaison avec
        les mots de vos clients.
      </p>

      <h2>Comment savoir si la correction aide les clients ?</h2>
      <p>
        <strong>Exemple fictif sur deux périodes de 28 jours.</strong> Avant la correction,
        le site de l’atelier reçoit 120 clics sur 3 000 impressions, soit 4 %. Après la correction,
        il reçoit 144 clics sur 4 000 impressions, soit 3,6 %. Le site gagne 24 clics alors que
        le taux de clics baisse de 0,4 point. Vous pouvez retrouver ces chiffres dans le{" "}
        <Link href="/rapport-seo-automatique">rapport de l’atelier de Lévis</Link>.
      </p>
      <p>
        Pour savoir si ces visites ont aidé l’atelier, isolez la page des réparations. Comptez les
        réservations qui en proviennent. Si elles stagnent, vérifiez le parcours sur mobile et
        demandez aux clients ce qui leur manquait avant d’appeler. Google explique{" "}
        <a href="https://support.google.com/webmasters/answer/7042828?hl=fr">comment lire les impressions, les clics et la position</a>.
      </p>

      <h2>Que faire en interne et que confier à une agence ?</h2>
      <p>
        Votre équipe connaît les tarifs et les questions qui précèdent une vente. Commencez par une{" "}
        <Link href="/logiciel-seo-pme-quebec">routine SEO d’une heure par semaine</Link>.
        Pour les tâches répétitives, vérifiez{" "}
        <Link href="/logiciel-referencement-automatique">ce que le logiciel peut faire et ce que vous devez relire</Link>.
      </p>
      <p>
        Si vous recevez deux offres, <Link href="/tools/services-seo-canada">comparez les devis de
        services SEO au Canada</Link> sur la même durée. Faites préciser qui corrigera la page,
        qui validera les textes en français et en anglais et ce qui restera à payer à la fin du mandat.
      </p>
      <p>
        Avant de commander de nouveaux articles, utilisez le{" "}
        <Link href="/tools/competitor-gap">comparateur de sujets avec vos concurrents</Link> pour repérer
        une question utile. Si une page y répond déjà, améliorez-la. Sinon, placez la question dans votre{" "}
        <Link href="/blog/calendrier-editorial-seo-batir-un-rythme-que-tu-peux-tenir">calendrier éditorial</Link>.
      </p>

      <h2>Comment Google évalue-t-il le site et la fiche locale ?</h2>
      <p>
        Consultez les explications de Google sur{" "}
        <a href="https://support.google.com/business/answer/7091?hl=fr-CA">le classement local</a>,{" "}
        <a href="https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=fr">les versions linguistiques</a> et{" "}
        <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=fr">le délai avant de mesurer une modification</a>.
        Pour les contrôles de base de votre accueil, lancez un <Link href="/audit">audit gratuit</Link>.
        Pour connaître la page que Google a retenue, inspectez son adresse dans Search Console.
      </p>
    </SeoLanding>
  );
}
