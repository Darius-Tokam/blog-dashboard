import type { Metadata } from "next";
import { AiCitationChecker } from "@/components/tools/AiCitationChecker";
import { ToolExample } from "@/components/tools/ToolExample";

const title = "Vérifier les sources citées par Gemini";
const description =
  "Retrouve les domaines proposés par Gemini pour des questions de ton secteur. Vérifie les sources avant de conclure qu’une page a servi à la réponse.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/ai-citation-checker" },
  openGraph: {
    title, description, locale: "fr_CA", siteName: "Gridar",
    url: "https://www.gridar.app/tools/ai-citation-checker",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function AiCitationCheckerPage() {
  return (
    <>
      <AiCitationChecker />
      <ToolExample
        title="Une citation suffit-elle à prouver la lecture d’une page ?"
        steps={[
          "Un atelier de ski à Québec publie les tarifs d’un entretien. Gemini nomme son domaine dans deux réponses sur huit, soit 25 % des réponses reçues. Le test demande des sources à Gemini à chaque fois.",
          "Le propriétaire vérifie si la réponse reprend les bons tarifs. Un domaine proposé peut être erroné ou manquer de précision. Le relevé ne fournit aucune preuve que Gemini a consulté la page des tarifs.",
          "Avant de modifier la page, note la question exacte et cherche le tarif dans le texte publié. Indique ce que le forfait comprend et sa date de validité. Pour mesurer les visites, consulte les sites référents dans ton outil d’analyse.",
        ]}
        href="/tools/ai-visibility-checker"
        next="Vérifier les mentions de ma marque dans les réponses IA"
      />
    </>
  );
}
