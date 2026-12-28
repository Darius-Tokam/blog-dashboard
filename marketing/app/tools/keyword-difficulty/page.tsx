import type { Metadata } from "next";
import Link from "next/link";
import { CanIRankChecker } from "@/components/tools/CanIRankChecker";
import { ToolExample } from "@/components/tools/ToolExample";

const title = "Difficulté d’un mot-clé SEO au Canada | Comparateur";
const description =
  "Compare deux mots-clés pour ton site sur Google au Canada en français. Vérifie les positions, lis les premiers titres et télécharge ton relevé gratuit.";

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
      <section aria-labelledby="indice" className="mx-auto max-w-5xl px-5 pb-16 pt-12">
        <h2 id="indice" className="max-w-2xl text-balance text-3xl font-medium tracking-tight text-white md:text-4xl"
          style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
          Comment lire un indice de 70 sur 100 ?
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-zinc-300">
          Une note de 70 signale un point de départ favorable pour ton site. Elle ne donne ni tes chances en pourcentage ni la difficulté du mot-clé pour tous tes concurrents.
        </p>
        <dl className="my-7 grid gap-6 md:grid-cols-3">
          {[
            ["45 %", "Rang du domaine", "Toute page de ton domaine peut compter. Si Google ne montre pas le site dans les résultats reçus, cette partie vaut zéro."],
            ["30 %", "Termes sur l’accueil", "L’outil cherche les termes de plus de deux caractères dans le titre, le H1, la description et un extrait du texte. Chaque champ qui les réunit vaut 25 points sur 100."],
            ["25 %", "Contrôles techniques", "L’outil vérifie notamment le titre et les en-têtes de l’accueil. Si cette mesure manque, les poids du rang et du texte passent à 60 % et 40 %."],
          ].map(([weight, label, text]) => (
            <div key={label} className="border-t border-white/15 pt-4">
              <dt className="font-medium text-white"><span className="mb-2 block text-2xl tabular-nums text-emerald-300">{weight}</span>{label}</dt>
              <dd className="mt-2 leading-relaxed text-zinc-300">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-300">
          Une recherche peut rester en cache une heure. Pour mesurer un rang dans une ville, utilise le{" "}
          <Link className="inline-block rounded text-emerald-300 underline underline-offset-4 focus-visible:ring-2 active:scale-[.97] motion-safe:transition-transform" href="/suivi-position-google-canada">suivi de position au Québec</Link>.
        </p>
      </section>
      <ToolExample
        title="Comment choisir entre deux recherches à Sherbrooke ?"
        steps={[
          "Une boutique vend et répare des bottes. Pour « bottes hiver », les premiers titres annoncent des catalogues. Son site ne ressort pas. Avec deux champs sur quatre et une note technique de 80, elle obtient 35 sur 100.",
          "Pour « réparation bottes Sherbrooke », sa page de service arrive sixième. Le rang vaut 70 points. Avec trois champs sur quatre et la même note technique, le calcul donne 70 × 0,45 + 75 × 0,30 + 80 × 0,25, soit 74 sur 100.",
          "La boutique veut plus de réparations. Elle commence par sa page de service, indique les tarifs et les délais, puis compare les clics sur cette page et les demandes de devis après modification.",
        ]}
        href="/tools/comparateur-positions-google"
        next="Comparer les positions et les clics au Canada"
      />
    </>
  );
}
