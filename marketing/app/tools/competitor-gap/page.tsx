import type { Metadata } from "next";
import { CompetitorGapFinder } from "@/components/tools/CompetitorGapFinder";
import { ToolExample } from "@/components/tools/ToolExample";

const title = "Mots-clés des concurrents et écarts SEO";
const description =
  "Cherche les requêtes où un concurrent apparaît sans ton site. Compare jusqu’à deux concurrents de ton choix et décide quelle page améliorer.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/competitor-gap" },
  openGraph: {
    title, description, locale: "fr_CA", siteName: "Gridar",
    url: "https://www.gridar.app/tools/competitor-gap",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function CompetitorGapPage() {
  return (
    <>
      <CompetitorGapFinder />
      <ToolExample
        title="Faut-il créer une page pour la livraison à Québec ?"
        steps={[
          "Une boulangerie de Sainte-Foy vend des gâteaux sur commande. Deux concurrents apparaissent pour « gâteau anniversaire livraison Québec ». Son site reste absent du relevé. Elle vérifie d’abord si elle livre dans les quartiers demandés.",
          "Elle ouvre la page que Google affiche pour chaque concurrent. L’une explique les frais de livraison, l’autre le délai de commande. Ces informations manquent sur sa propre page de gâteaux.",
          "Elle ajoute les secteurs desservis, les frais et l’heure limite sur cette page. Si elle propose uniquement la cueillette, elle écarte la requête. L’absence dans un relevé ne suffit pas à justifier un nouvel article.",
        ]}
        href="/tools/keyword-difficulty"
        next="Vérifier une requête pour mon domaine"
      />
    </>
  );
}
