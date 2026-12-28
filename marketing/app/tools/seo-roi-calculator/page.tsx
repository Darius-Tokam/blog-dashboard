import type { Metadata } from "next";
import { SeoRoiCalculator } from "@/components/tools/SeoRoiCalculator";
import { ToolExample } from "@/components/tools/ToolExample";

const title = "Calculateur de ROI SEO en dollars canadiens";
const description =
  "Estime le revenu supplémentaire sur 12 mois et le budget SEO à couvrir. Compare trois hypothèses de trafic en dollars canadiens avec tes ventes réelles.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/seo-roi-calculator" },
  openGraph: {
    title, description, locale: "fr_CA", siteName: "Gridar",
    url: "https://www.gridar.app/tools/seo-roi-calculator",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function SeoRoiCalculatorPage() {
  return (
    <>
      <SeoRoiCalculator />
      <ToolExample
        title="Que change une vente de plus pour 100 visites ?"
        steps={[
          "Une boutique reçoit 1 000 visites par mois grâce à la recherche naturelle. Sur 20 demandes, 10 aboutissent à une vente de 500 $ en moyenne. Elle saisit 10 ventes, soit 1 % de conversion, et un budget SEO mensuel de 2 000 $.",
          "Si le trafic augmente progressivement de 70 % en douze mois, la simulation donne 25 395 $ de revenus supplémentaires pour 24 000 $ de dépenses. L’écart atteint 1 395 $, soit environ 6 % du budget.",
          "À 20 ventes pour le même trafic de départ, le taux passe à 2 %. Le même scénario donne 50 790 $ de revenus supplémentaires. Le calcul exclut les revenus existants. Déduis aussi le coût des produits vendus pour estimer ton bénéfice.",
        ]}
        href="/calculateur-prix-outils-seo-canada"
        next="Calculer le coût mensuel de mes outils SEO"
      />
    </>
  );
}
