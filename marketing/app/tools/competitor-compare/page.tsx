import type { Metadata } from "next";
import { CompetitorCompare } from "@/components/tools/CompetitorCompare";
import { ToolExample } from "@/components/tools/ToolExample";

const title = "Analyse SEO d’un site concurrent au Québec";
const description =
  "Compare deux domaines sur six critères SEO. Repère les écarts mesurés, les données manquantes et la première vérification à faire sur ton site.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/competitor-compare" },
  openGraph: {
    title, description, locale: "fr_CA", siteName: "Gridar",
    url: "https://www.gridar.app/tools/competitor-compare",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function CompetitorComparePage() {
  return (
    <>
      <CompetitorCompare />
      <ToolExample
        title="Comment un atelier de Laval se démarque-t-il ?"
        steps={[
          "Ton atelier répare des vélos électriques. Celui qui ressort sur « réparation vélo électrique Laval » le fait aussi. Entre les deux domaines dans le comparateur. Écarte les annuaires qui listent des dizaines d’ateliers.",
          "Supposons que ton concurrent fasse mieux pour le contenu, avec une vitesse mobile inconnue. Compare le titre et le H1 des deux accueils. Une mesure manquante ne donne l’avantage à personne.",
          "Le concurrent précise les marques qu’il répare et le délai pour un diagnostic. Si tes clients posent ces questions, ajoute tes réponses sur la page du service. Vérifie ensuite les clics locaux et les demandes de rendez-vous.",
        ]}
        href="/tools/competitor-gap"
        next="Trouver les recherches où le concurrent apparaît"
      />
    </>
  );
}
