import type { Metadata } from "next";
import Link from "next/link";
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
      >
        <div className="mb-5 max-w-2xl text-base leading-relaxed text-zinc-300">
          <h3 className="mb-2 text-lg font-semibold text-white">Ton budget inclut-il les corrections ?</h3>
          <p>
            Si l’agence ajoute 150 $ par mois pour modifier les pages, le budget annuel passe de 24 000 $ à 25 800 $.
            À ventes égales, les 25 395 $ de revenus supplémentaires du premier scénario laissent un manque de 405 $,
            avant même le coût des produits.
          </p>
          <div className="mt-2 flex flex-wrap gap-x-5">
            <Link href="/tools/services-seo-canada#extras" className="inline-flex min-h-11 items-center rounded-md text-sm font-medium text-emerald-300 underline underline-offset-4 hover:text-emerald-200 focus-visible:ring-2 active:scale-[0.97] motion-safe:transition-transform">
              Comparer deux soumissions SEO en dollars canadiens
            </Link>
            <Link href="/tools/seo-services-canada#extras" hrefLang="en-CA" lang="en-CA" className="inline-flex min-h-11 items-center rounded-md text-sm font-medium text-emerald-300 underline underline-offset-4 hover:text-emerald-200 focus-visible:ring-2 active:scale-[0.97] motion-safe:transition-transform">
              Compare quotes in English
            </Link>
          </div>
        </div>
        <div className="mb-5 max-w-2xl text-base leading-relaxed text-zinc-300">
          <h3 className="mb-2 text-lg font-semibold text-white">Et si tes ventes restent stables ?</h3>
          <p>
            Préparer ton rapport mensuel te prend une heure au lieu de trois, relecture comprise.
            À 45 $ l’heure, les deux heures gagnées valent 90 $. Déduis les 50 $ du logiciel.
            La valeur nette du temps gagné atteint 40 $ CA par mois. Garde ce montant à part des ventes.
          </p>
          <Link href="/logiciel-referencement-automatique#calcul"
            className="mt-2 inline-flex min-h-11 items-center rounded-md text-sm font-medium text-emerald-300 underline underline-offset-4 hover:text-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300 active:scale-[0.97] motion-safe:transition-transform">
            Calculer la valeur du temps gagné
          </Link>
        </div>
      </ToolExample>
    </>
  );
}
