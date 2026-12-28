import type { Metadata } from "next";
import { CanIRankChecker } from "@/components/tools/CanIRankChecker";
import { ToolExample } from "@/components/tools/ToolExample";

const title = "Difficulté d’un mot-clé pour ton site au Canada";
const description =
  "Vérifie le rang de ton domaine, les premiers résultats Google et la présence du mot-clé sur ta page d’accueil avant de choisir la page à travailler.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/keyword-difficulty" },
  openGraph: {
    title, description, locale: "fr_CA", siteName: "Gridar",
    url: "https://www.gridar.app/tools/keyword-difficulty",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function KeywordDifficultyPage() {
  return (
    <>
      <CanIRankChecker />
      <ToolExample
        title="Comment choisir entre deux recherches à Sherbrooke ?"
        steps={[
          "Une boutique hésite entre « bottes hiver » et « réparation bottes Sherbrooke ». Elle vend des bottes et les répare. Elle teste les deux recherches séparément et ouvre les pages qui occupent les premières places.",
          "Pour la première recherche, elle trouve des catalogues. Pour la seconde, des ateliers qui indiquent tarifs et délais. Elle a déjà une page de réparation à laquelle il manque ces deux détails.",
          "Le score tient compte de l’accueil. Si la page de service répond mieux à la question, améliore cette page et relie-la à l’accueil. Vérifie dans Search Console quelle adresse gagne des clics. Le score ne prédit aucun rang.",
        ]}
        href="/tools/comparateur-positions-google"
        next="Comparer les positions et les clics au Canada"
      />
    </>
  );
}
