import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, FileText, Timer, UserCheck } from "lucide-react";

import { SeoLanding, type Benefit, type FaqItem } from "@/components/SeoLanding";
import { QuoteCalculator } from "./QuoteCalculator";

const PAGE_URL = "https://www.gridar.app/redaction-seo-quebec";
const title = "Rédaction SEO au Québec | Prix et calculateur par article";
const description = "Comparez deux devis de rédaction web SEO au Québec en dollars canadiens. Ajoutez votre temps de relecture au prix par mot, à l’heure, par article ou au forfait.";
const action = "inline-block max-w-full rounded active:scale-[.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300 motion-safe:transition";

export const metadata: Metadata = {
  title: { absolute: title + " | Gridar" },
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: { title, description, url: PAGE_URL, type: "website", siteName: "Gridar", locale: "fr_CA" },
  robots: { index: true, follow: true },
};

const FAQ: FaqItem[] = [
  {
    question: "Combien coûte la rédaction SEO au Québec ?",
    answer: "Dans notre exemple fictif, 1 000 mots à 0,20 $ coûtent 200 $. Si vous passez 30 minutes à relire le texte à 60 $ l’heure, le coût total atteint 230 $. Remplacez ces chiffres par ceux de votre soumission.",
  },
  {
    question: "Comment comparer un forfait mensuel et un tarif au mot ?",
    answer: "Divisez le forfait par le nombre de textes que vous publiez dans le mois. Pour le tarif au mot, multipliez le prix par le nombre de mots facturés. Vérifiez si les deux offres couvrent la recherche, les corrections et la mise en ligne.",
  },
  {
    question: "Que faire si aucun article ne paraît dans le mois ?",
    answer: "Le forfait reste une dépense. Le coût par article publié ne peut pas se calculer ce mois-là. Prenez une période qui contient au moins une publication et additionnez toutes les factures de cette période avant de diviser.",
  },
  {
    question: "Comment tester un générateur de contenu SEO en français québécois ?",
    answer: "Donnez la même question et les mêmes faits à chaque outil. Demandez un premier paragraphe et un appel à l’action. Vérifiez les termes de votre métier, les prix et les délais. Chronométrez les corrections avant de comparer les coûts.",
  },
  {
    question: "Un texte produit avec l’IA peut-il apparaître dans Google ?",
    answer: "Oui. Vérifiez chaque fait et ajoutez une réponse que votre entreprise peut documenter. Le calculateur compare vos dépenses. Il ne prédit ni les visites ni la position dans Google.",
  },
];

const BENEFITS: Benefit[] = [
  { icon: FileText, title: "Le travail inclus", text: "Demandez si la personne choisit le sujet, rencontre votre équipe et rédige le titre qui apparaîtra sur la page." },
  { icon: UserCheck, title: "Les corrections", text: "Qui valide les faits ? Faites préciser le nombre de révisions comprises et le prix d’une correction supplémentaire." },
  { icon: Timer, title: "Le temps de publication", text: "Notez les minutes nécessaires pour ajouter les images, vérifier les liens et tester le formulaire sur un téléphone." },
];

export default function RedactionSeoQuebecPage() {
  return (
    <SeoLanding
      trail="Rédaction SEO Québec"
      badge="Calculateur gratuit · CAD"
      badgeIcon={Calculator}
      h1="Prix de la rédaction SEO au Québec"
      lede="Combien payez-vous pour un article une fois les corrections terminées ? Comparez un pigiste, une agence ou un outil IA en incluant votre temps."
      ctaPrimary={{ href: "#devis", label: "Comparer deux devis" }}
      ctaSecondary={{ href: "#tarifs", label: "Voir les tarifs publiés" }}
      afterHero={<QuoteCalculator />}
      benefitsTitle="Que comprend chaque soumission ?"
      benefits={BENEFITS}
      faqTitle="Questions sur le coût de la rédaction SEO"
      faq={FAQ}
      finalCtaTitle="Quel article mérite ce budget ?"
      finalCtaText="Regardez les recherches qui amènent les lecteurs chez vos concurrents. Choisissez une question à laquelle vous pouvez apporter une réponse précise."
      finalCtaPrimary={{ href: "/tools/competitor-gap", label: "Comparer les sujets" }}
      finalCtaSecondary={{ href: "/login", label: "Ouvrir Gridar" }}
      jsonLd={{ "@context": "https://schema.org", "@type": "WebPage", name: title, description,
        url: PAGE_URL, inLanguage: "fr-CA", publisher: { "@type": "Organization", name: "Gridar", url: "https://www.gridar.app" } }}
    >
      <h2 id="tarifs" className="scroll-mt-24">Deux exemples de tarifs de rédaction web au Québec</h2>
      <p>
        Le 28 décembre 2026, <a className={action} href="https://www.philippe-boivin.com/tarification">Philippe Boivin</a>{" "}
        affiche de 40 à 50 $ l’heure pour la rédaction web. Pour chiffrer un article, demandez
        une estimation des heures de recherche et de rédaction.
      </p>
      <p>
        <a className={action} href="https://www.abbiericher.com/services-marketing-numerique/redaction-web">Abbie Richer</a>{" "}
        affiche un prix de départ de 250 $ par page et un forfait de blogue à partir de 550 $ par mois
        à la même date. Vérifiez combien de textes votre devis inclut. Une page de service peut
        demander une entrevue que vous avez déjà réalisée pour un article.
      </p>
      <p>
        Ces exemples décrivent deux offres individuelles. Demandez une soumission à jour et vérifiez
        le traitement des taxes avant de comparer les montants.
      </p>

      <h2>Comment choisir un générateur de contenu SEO en français québécois ?</h2>
      <p>
        Prenez une question que vos clients posent au téléphone. Pour cet exemple fictif,
        un atelier de Lévis reçoit une demande de soumission en ligne. L’équipe rappelle le client
        avant de fixer une date. Le formulaire ne réserve aucune plage horaire.
      </p>
      <p>
        Donnez ces faits au pigiste et au générateur. Demandez à chacun de répondre à la question
        « Est-ce que mon rendez-vous est confirmé quand j’envoie le formulaire ? » en deux phrases,
        puis de proposer un libellé pour le bouton.
      </p>
      <p>
        <strong>Réponse de référence.</strong> « Après l’envoi, notre équipe vous rappelle pour
        convenir d’une date. Votre rendez-vous sera confirmé pendant cet appel. » Le bouton
        « Demander une soumission » décrit ce que la personne obtient.
      </p>
      <p>
        Écartez tout brouillon qui promet une date ou invente un délai. Pour les autres,
        chronométrez le temps de vérification et de correction, puis inscrivez-le dans le calculateur.
        Avec un abonnement, comptez les articles que vous avez pu publier.
      </p>
      <p>
        <Link className={action} href="/blog/generateur-articles-ia-en-francais-ce-quil-faut-verifier-avant-de-publier#consigne">
          Préparer la même consigne pour deux générateurs d’articles
        </Link>
      </p>
      <p>
        <a className={action} href="https://developers.google.com/search/docs/fundamentals/using-gen-ai-content?hl=fr">Google Search Central</a>{" "}
        recommande une vérification des faits avant la publication des contenus générés par IA.
        Gardez les documents qui justifient chaque prix et chaque délai.
      </p>

      <h2>Faut-il écrire un article ou améliorer une page existante ?</h2>
      <p>
        Cherchez la question dans Search Console avec le filtre Canada. Si votre page de service
        apparaît déjà, ajoutez la réponse près du formulaire et mesurez les demandes reçues.
        Vous pouvez aussi <Link className={action} href="/audit">auditer votre accueil</Link>{" "}
        ou <Link className={action} href="/tools/keyword-difficulty">comparer deux mots-clés au Canada</Link>.
      </p>
      <p>
        Si vous publiez une nouvelle page, notez sa date de mise en ligne, les clics et les demandes
        reçues pendant les quatre premières semaines. Pour choisir votre prochaine intervention,
        consultez le <Link className={action} href="/referencement-pme-quebec">guide SEO des PME québécoises</Link>.
      </p>
    </SeoLanding>
  );
}
