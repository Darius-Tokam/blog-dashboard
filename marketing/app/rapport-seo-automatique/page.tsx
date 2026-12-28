import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, Eye, FileText, Link2, Printer, ShieldCheck } from "lucide-react";

import { SeoLanding, type Benefit, type FaqItem } from "@/components/SeoLanding";
import { SeoReport } from "@/components/tools/SeoReport";

const PAGE_URL = "https://www.gridar.app/rapport-seo-automatique";
const title = "Rapport de référencement SEO gratuit et imprimable | Gridar";
const description = "Compare deux périodes de 28 jours au Canada. Calcule les écarts de clics, d’impressions et de position moyenne, puis imprime ton rapport SEO sans compte.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: { title, description, url: PAGE_URL, type: "website", siteName: "Gridar", locale: "fr_CA" },
  robots: { index: true, follow: true },
};

const FAQ: FaqItem[] = [
  {
    question: "Que doit contenir un rapport SEO mensuel ?",
    answer: "Indique les dates, le périmètre et la source des chiffres. Montre les clics, les impressions, le taux de clics et la position moyenne. Ajoute les changements effectués, ce qui bloque et la prochaine décision. Pour un mois civil, utilise les dates de ce mois dans Search Console. Ce modèle compare deux blocs de quatre semaines.",
  },
  {
    question: "Quelle partie du rapport SEO est automatique ?",
    answer: "Tu saisis les totaux de Search Console. Gridar calcule les dates, les taux de clics et les écarts dans ton navigateur. Ce modèle ne se connecte pas à ton compte Google et ne programme aucun envoi.",
  },
  {
    question: "Pourquoi ma position moyenne diffère-t-elle d’une recherche à Montréal ?",
    answer: "Google calcule la moyenne à partir des impressions enregistrées dans la période et le périmètre choisis. Une recherche à Montréal donne un classement à un instant précis. Compare les relevés locaux entre eux et les moyennes entre elles.",
  },
  {
    question: "Comment partager le rapport avec un client ?",
    answer: "Choisis « Imprimer ou enregistrer en PDF » après avoir vérifié les dates et les chiffres. Sélectionne une destination PDF si ton navigateur la propose. La page publique du modèle ne contient pas les valeurs que tu saisis.",
  },
];

const BENEFITS: Benefit[] = [
  { icon: CalendarClock, title: "Deux périodes comparables", text: "Chaque période contient quatre lundis et quatre fins de semaine. Note les jours fériés et les promotions." },
  { icon: Eye, title: "Une source précise", text: "Utilise les totaux de Search Console pour le Web au Canada. Garde les mêmes filtres d’appareil et de page." },
  { icon: FileText, title: "Un écart lisible", text: "De 4 % à 3,6 %, le taux de clics perd 0,4 point. Les clics peuvent tout de même progresser." },
  { icon: ShieldCheck, title: "Une mesure manquante", text: "Laisse la position vide si elle manque. Quand une période ne compte aucune impression, son taux de clics reste indéfini." },
  { icon: Link2, title: "Une piste à vérifier", text: "Ouvre les requêtes de la page qui a changé. Regarde ensuite les demandes, les appels ou les ventes que tu peux lui attribuer." },
  { icon: Printer, title: "Un bilan à conserver", text: "Ajoute une action datée puis imprime le résultat. Sauvegarde-le avant de fermer ou de recharger la page." },
];

export default function RapportSeoAutomatiquePage() {
  return (
    <SeoLanding
      trail="Rapport SEO automatique"
      badge="Modèle gratuit · Sans compte"
      badgeIcon={FileText}
      h1="Ton rapport de référencement SEO"
      lede="Tes pages gagnent en visibilité sur Google. Les clics suivent-ils ? Compare deux périodes de 28 jours au Canada."
      ctaPrimary={{ href: "#modele", label: "Utiliser le modèle" }}
      ctaSecondary={{ href: "#donnees", label: "Où trouver mes chiffres ?" }}
      afterHero={<SeoReport />}
      benefitsTitle="Comment lire ton rapport SEO"
      benefits={BENEFITS}
      faqTitle="Questions sur le rapport de référencement"
      faq={FAQ}
      finalCtaTitle="Une page a perdu des clics ?"
      finalCtaText="Repère les requêtes en baisse ou vérifie les problèmes techniques de ton site."
      finalCtaPrimary={{ href: "/tools/comparateur-positions-google", label: "Comparer mes requêtes" }}
      finalCtaSecondary={{ href: "/audit", label: "Faire un audit gratuit" }}
      jsonLd={{
        "@context": "https://schema.org", "@type": "WebApplication", name: "Rapport de référencement SEO",
        applicationCategory: "BusinessApplication", operatingSystem: "Navigateur web", inLanguage: "fr-CA",
        description, url: PAGE_URL, offers: { "@type": "Offer", price: "0", priceCurrency: "CAD" },
        provider: { "@type": "Organization", name: "Gridar", url: "https://www.gridar.app" },
      }}
    >
      <h2 id="donnees" className="scroll-mt-20">Où trouver les chiffres dans Search Console ?</h2>
      <ol>
        <li>Dans <a href="https://search.google.com/search-console/performance/search-analytics">Google Search Console</a>, choisis ton site. Ouvre les résultats de recherche, sélectionne Web et filtre le pays sur Canada.</li>
        <li>Choisis la dernière date dont les données sont complètes. Dans le <a href="#modele">modèle de rapport</a>, sélectionne « Saisir mes chiffres » et entre cette date. Les deux plages apparaissent sous les titres des périodes.</li>
        <li>Dans Google, choisis chaque plage à tour de rôle. Recopie les clics, les impressions et la position moyenne affichés au-dessus du graphique. Si nécessaire, active la position moyenne. Certains termes restent masqués dans la liste des requêtes, donc additionner ses lignes peut sous-estimer les totaux.</li>
        <li>Indique le changement apporté au site et la décision que tu veux prendre. Choisis « Créer mon rapport », relis-le et conserve une copie.</li>
      </ol>
      <p>Le <a href="https://support.google.com/webmasters/answer/7042828?hl=fr">guide des indicateurs de Google</a> explique comment les impressions, les clics et les positions sont comptés.</p>

      <h2>Comment expliquer une baisse du taux de clics à un client ?</h2>
      <p>
        Dans l’exemple fictif de Lévis, l’atelier obtient 24 clics de plus sur 1 000 impressions supplémentaires.
        Le taux passe de 120 ÷ 3 000, soit 4 %, à 144 ÷ 4 000, soit 3,6 %.
        Il reste à savoir si les nouvelles recherches portent sur des services offerts à Lévis.
      </p>
      <p>
        Dans Search Console, filtre la page des mises au point. Compare ses requêtes avant et après le 2 juin.
        Si les clics gagnés concernent surtout des tutoriels, sépare ces recherches des demandes de rendez-vous.
        Compte ensuite les réservations issues de la page. La date du changement ne suffit pas à expliquer le résultat.
      </p>

      <h2>Quand faut-il compléter le bilan par un audit ?</h2>
      <p>
        Un rapport mensuel montre l’évolution des résultats. Si une page importante disparaît des recherches,
        vérifie son indexation dans Search Console. L’<Link href="/audit">audit SEO de Gridar</Link> aide à identifier
        les obstacles techniques. Pour vérifier le classement d’une requête dans une ville,
        utilise le <Link href="/suivi-position-google-canada">suivi de position au Canada</Link>.
      </p>
      <p>
        Pour des bilans récurrents, précise qui vérifie les sources, qui décide des corrections et
        quelles étapes tu peux <Link href="/logiciel-referencement-automatique">automatiser dans ton suivi SEO</Link>.
      </p>
    </SeoLanding>
  );
}
