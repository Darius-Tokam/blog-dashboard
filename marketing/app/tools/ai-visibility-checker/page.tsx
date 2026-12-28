import type { Metadata } from "next";
import { AiVisibilityChecker } from "@/components/tools/AiVisibilityChecker";
import { ToolExample } from "@/components/tools/ToolExample";

const title = "Visibilité de ta marque dans les réponses IA";
const description =
  "Vérifie si les moteurs d’IA interrogés mentionnent ton entreprise. Examine les questions testées et les concurrents cités dans les réponses disponibles.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/ai-visibility-checker" },
  openGraph: {
    title, description, locale: "fr_CA", siteName: "Gridar",
    url: "https://www.gridar.app/tools/ai-visibility-checker",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function AiVisibilityCheckerPage() {
  return (
    <>
      <AiVisibilityChecker />
      <ToolExample
        title="Une entreprise de Longueuil veut savoir qui la recommande"
        steps={[
          "Un propriétaire cherche qui peut réparer sa thermopompe à Longueuil. L’entreprise vérifie si les questions proposées parlent de réparation ou d’installation. Elle traite ces deux besoins séparément.",
          "Sur quatre réponses reçues, deux mentionnent son domaine. Le premier réflexe consiste à relire les questions et les concurrents nommés. Un moteur indisponible ne compte pas comme une réponse négative.",
          "L’entreprise vérifie ensuite que sa page indique le type de panne, le territoire et les heures de service. Pour comparer deux tests, garde les mêmes questions et les mêmes moteurs. Une mention seule ne prouve aucune visite.",
        ]}
        href="/tools/ai-citation-checker"
        next="Examiner les domaines cités par Gemini"
      />
    </>
  );
}
