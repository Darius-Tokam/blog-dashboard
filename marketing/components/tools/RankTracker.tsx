import type { Metadata } from "next";
import { ArrowRight, Globe2, LockKeyhole } from "lucide-react";
import { GridarMark } from "@/components/GridarMark";
import { method } from "@/lib/position-guides";
import { ToolImageHero } from "./ToolImageHero";
import { RankComparison } from "./RankComparison";

const base = "https://www.gridar.app";
const enPath = "/tools/keyword-rank-tracker";
const frPath = "/tools/comparateur-positions-google";
const link = "inline-flex min-h-11 items-center gap-2 rounded text-emerald-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300 active:scale-[.97] motion-safe:transition";

export function rankMetadata(fr: boolean): Metadata {
  const t = (en: string, french: string) => fr ? french : en;
  const canonical = base + (fr ? frPath : enPath);
  const title = t("Free Keyword Rank Tracker for Canada | Gridar", "Comparer ses positions Google avec Search Console | Gridar");
  const description = t(
    "Compare two Google Search Console CSVs to track keyword positions in Canada. Find queries close to the top 3 and see which changes brought more clicks.",
    "Compare deux exports de Google Search Console. Repère les requêtes proches du top 3 au Canada et vérifie les gains de clics. Gratuit, sans compte Gridar.");
  return {
    title: { absolute: title }, description,
    alternates: { canonical, languages: { "fr-CA": base + frPath, "en-CA": base + enPath } },
    openGraph: { type: "website", locale: fr ? "fr_CA" : "en_CA", siteName: "Gridar", title, description, url: canonical },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function RankTracker({ fr }: { fr: boolean }) {
  const t = (en: string, french: string) => fr ? french : en;
  const language = fr ? "fr-CA" : "en-CA";
  const steps = fr ? [
    ["Choisis le marché", "Dans Performances, ouvre Résultats de recherche. Choisis le type Web et le pays Canada. Garde le même site et le même filtre d’appareil pour les deux périodes."],
    ["Exporte deux périodes", "Choisis 28 jours complets, puis les 28 jours précédents, sans chevauchement. Pour chaque période, active la position moyenne, ouvre Requêtes et exporte en CSV. Décompresse les deux fichiers."],
    ["Compare les requêtes", "Charge le CSV des requêtes de la période la plus ancienne à gauche ou en premier, puis le plus récent. Le CSV ne permet pas de vérifier le pays ni les dates. Assure-toi que les filtres correspondent."],
  ] : [
    ["Choose your market", "In Performance, open Search results. Set the search type to Web and filter Country to Canada. Use the same property and device filter for both periods."],
    ["Export two periods", "Select 28 complete days, then the previous 28 days with no overlap. For each period, turn on Average position, open Queries and export as CSV. Unzip both downloads."],
    ["Match the queries", "Choose the earlier Queries.csv first and the later one second. Check your dates and country filters before you start. The query files alone cannot confirm them."],
  ];
  return <div lang={language}>
    <header className="border-b border-white/10">
      <nav aria-label="Navigation" className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-3 px-4 md:px-6">
        <a href="/" aria-label={t("Gridar home (French)", "Accueil Gridar")} className={link + " text-lg font-bold text-white"}>
          <GridarMark size={32} className="size-7" />Gridar
        </a>
        <a className={link + " text-sm"} href={fr ? enPath : frPath} lang={fr ? "en-CA" : "fr-CA"} hrefLang={fr ? "en-CA" : "fr-CA"}>
          <Globe2 size={16} aria-hidden="true" />{fr ? "English" : "Français"}
        </a>
      </nav>
    </header>

    <main lang={language} className="[&>section:first-child]:py-10 [&_.tool-hero-action]:mt-8">
      <ToolImageHero imageSrc="/hero-roi.webp"
        title={t("Free keyword rank tracker for Canada", "Compare tes positions Google au Canada")}
        subtitle={t("Which searches moved up and brought you more clicks? Compare two Google Search Console exports, one query at a time.",
          "Quelles recherches ont gagné des places et des clics ? Compare deux exports de Google Search Console, requête par requête.")}>
        <RankComparison fr={fr} />
        <noscript><p className="mx-auto max-w-lg rounded-lg bg-zinc-950/85 p-4 text-zinc-100">
          {t("Enable JavaScript for file comparison, or follow the worked example below to compare by hand.",
             "Active JavaScript pour comparer les fichiers ou utilise l’exemple ci-dessous pour le faire à la main.")}
        </p></noscript>
        <p className="mt-4 flex justify-center items-center gap-2 text-sm text-zinc-200">
          <LockKeyhole size={14} aria-hidden="true" className="shrink-0 text-emerald-300" />
          {t("Your files stay in this tab. No Gridar account needed.", "Tes fichiers restent dans cet onglet. Aucun compte Gridar requis.")}
        </p>
        <a className={link + " mt-1 text-sm"} href="#exports">
          {t("How to get the two files", "Où trouver les deux fichiers")} <ArrowRight size={15} aria-hidden="true" />
        </a>
      </ToolImageHero>

      <div id="rank-results" className="mx-auto max-w-4xl px-4" />
      <section id="exports" className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          {t("Get your Canadian search data", "Récupère tes données de recherche au Canada")}
        </h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {steps.map(([heading, detail], i) => (
            <div key={heading} className="hero-reveal rounded-xl border border-white/10 bg-white/[0.025] p-5">
              <div aria-hidden="true" className="text-emerald-300 font-mono text-sm">0{i + 1}</div>
              <h3 className="mt-3 text-lg font-semibold text-white">{heading}</h3>
              <p className="mt-2 leading-relaxed text-zinc-300">{detail}</p>
            </div>
          ))}
        </div>
        <a className={link + " mt-4"} href={"https://support.google.com/webmasters/answer/12919797?hl=" + (fr ? "fr" : "en")}>
          {t("Google’s export instructions", "Instructions d’exportation de Google")} <ArrowRight size={16} aria-hidden="true" />
        </a>
      </section>
      <section className="mx-auto max-w-5xl px-4 pb-14">
        <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.04] p-5 md:p-9">
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-300">{t("Fictional example · Ottawa", "Exemple fictif · Lévis")}</p>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white">{t("Rankings improved. Did clicks follow?", "Une meilleure position a-t-elle amené plus de clics ?")}</h2>
          <p className="mt-4 max-w-3xl text-zinc-200 leading-relaxed">
            {t("For “bike rentals in Ottawa”, average position moved from 5.6 to 2.9. Subtract 2.9 from 5.6 to get a gain of 2.7 places. Clicks rose from 12 to 24, while impressions increased from 480 to 560.",
              "Pour « location de vélos à Lévis », la position moyenne passe de 5,6 à 2,9. Soustrais 2,9 de 5,6 pour obtenir un gain de 2,7 places. Les clics passent de 12 à 24 et les impressions de 480 à 560.")}
          </p>
          <p className="mt-3 max-w-3xl text-zinc-300 leading-relaxed">
            {t("Open that query in Search Console and select Pages. Check which page earned the clicks. Then check how many bookings came through that page before deciding whether to repeat the change.",
              "Ouvre la requête dans Search Console, puis sélectionne Pages. Vérifie quelle page a reçu les clics et combien de réservations elle a générées avant de répéter le changement ailleurs.")}
          </p>
          {fr && <>
            <h3 className="mt-6 text-lg font-semibold text-white">Plus d’impressions, moins de clics</h3>
            <p className="mt-3 max-w-3xl text-zinc-300 leading-relaxed">
              Pour « réparation de vélo », les impressions passent de 310 à 328 et les clics de 18 à 11.
              Le taux de clics tombe de 5,8 % à 3,4 %. La position moyenne recule aussi, de 2,3 à 4,1.
              Avant de changer le titre, vérifie si Google affiche encore la page de l’atelier pour cette recherche.
            </p>
            <a className={link + " mt-2"} href={"/blog/" + method}>Retrouver la page dans Search Console</a>
          </>}
        </div>
        <h2 className="mt-12 mb-4 text-2xl font-semibold">{t("Reading the report", "Comment lire le rapport")}</h2>
        <p className="max-w-3xl leading-relaxed text-zinc-300">
          {t("Average position describes your highest result across impressions. A 2.9 average does not guarantee a top 3 result in every city. To find opportunities, look at averages above 3 and up to 10, starting with the most impressions.",
             "La position moyenne repose sur le résultat le mieux classé de ton site à chaque impression. Une moyenne de 2,9 ne garantit pas une place dans le top 3 dans chaque ville. Examine d’abord les requêtes entre 3 et 10, en excluant 3 et en commençant par celles qui ont le plus d’impressions.")}
        </p>
        <p className="mt-4 max-w-3xl leading-relaxed text-zinc-300">
          {t("Search Console can omit queries and limits standard report exports to 1,000 rows. A missing row does not establish a drop. This tool compares two saved reports. It does not run live searches or schedule daily checks.",
             "Search Console peut masquer des requêtes et limite l’export standard à 1 000 lignes. Une absence ne prouve pas une baisse. Cet outil compare deux rapports enregistrés. Il ne lance ni recherche en direct ni relevé quotidien.")}
        </p>
        <a className={link + " mt-3"} href={"https://support.google.com/webmasters/answer/7576553?hl=" + (fr ? "fr" : "en")}>
          {t("How Google measures position", "Comment Google mesure la position")}
        </a>
        <div className="mt-6 flex flex-wrap gap-x-6 border-t border-white/10 pt-5 text-sm">
          <a className={link} href={fr ? "/suivi-position-google-canada" : "/tools/google-rank-checker-canada"}>{t("Check your Google rank in Canada now", "Vérifier une position par ville")}</a>
          <a className={link} href="/tools">{t("More SEO tools in French", "Tous les outils SEO")}</a>
          <a className={link} href={fr ? "/seo" : "/en/seo"}>{t("Learn how search works", "Comprendre le référencement naturel")}</a>
          {!fr && <a className={link} href="/seo-checker">Check your homepage SEO</a>}
          {!fr && <a className={link} href="/tools/local-seo">Compare Business Profile clicks with local enquiries</a>}
          <a className={link} href={fr ? "/seo-bilingue-canada" : "/canadian-seo"}>
            {t("Canadian SEO study of 48 French and English searches", "Étude de 48 recherches Google en français et en anglais au Canada")}
          </a>
          <a className={link + " hidden [@media(scripting:enabled)]:inline-flex"} href="#compare">{t("Back to the comparison", "Revenir au comparateur")}</a>
        </div>
      </section>
    </main>
  </div>;
}
