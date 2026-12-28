import type { Metadata } from "next";
import { PublicAuditPage } from "@/components/PublicAuditPage";

export const metadata: Metadata = {
  title: "Audit SEO gratuit avec exemple de rapport",
  description:
    "Teste ta page d’accueil sans inscription. Consulte un exemple de rapport, repère un titre manquant et vérifie la correction sur ton site.",
  alternates: { canonical: "/audit", languages: { "fr-CA": "/audit", "en-CA": "/seo-checker" } },
  openGraph: {
    title: "Audit SEO gratuit avec exemple de rapport",
    description: "Analyse ta page d’accueil et découvre comment vérifier chaque correction.",
    url: "https://www.gridar.app/audit",
    type: "website",
  },
};

export default function AuditPage() {
  return <PublicAuditPage />;
}
