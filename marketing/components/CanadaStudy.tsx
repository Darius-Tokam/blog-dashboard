import type { Metadata } from "next";
import { quoteRoutes } from "@/lib/seo-quotes";
import { ArrowDown, ArrowRight, Download, Globe2 } from "lucide-react";
import { GridarMark } from "./GridarMark";
import { ToolImageHero } from "./tools/ToolImageHero";
import { CanadaResults } from "./CanadaResults";

const base = "https://www.gridar.app";
const english = "/canadian-seo";
const french = "/seo-bilingue-canada";
const csv = "/gridar-canada-2026-12-28.csv";
const action = "inline-flex min-h-11 items-center gap-2 rounded-lg text-emerald-300 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-4 focus-visible:ring-offset-zinc-950 active:scale-[.97] motion-safe:transition";
const heading = "text-balance text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl";

export function studyMetadata(fr: boolean): Metadata {
  const title = fr ? "SEO bilingue au Canada, 48 recherches Google comparées | Gridar"
    : "Canadian SEO study on 48 French and English searches | Gridar";
  const description = fr
    ? "Qui arrive en tête au Canada en français et en anglais ? Compare les trois premiers résultats de 12 paires de requêtes SEO et télécharge les 48 relevés."
    : "See who ranks in Canada for 12 pairs of French and English SEO queries. Compare the top three results and download all 48 observations as a CSV.";
  const url = base + (fr ? french : english);
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url, languages: { "fr-CA": base + french, "en-CA": base + english } },
    openGraph: { type: "article", locale: fr ? "fr_CA" : "en_CA", siteName: "Gridar", title, description, url },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function CanadaStudy({ fr }: { fr: boolean }) {
  const t = (en: string, french: string) => fr ? french : en;
  const language = fr ? "fr-CA" : "en-CA";
  const other = fr ? "en-CA" : "fr-CA";
  const title = t("Canadian SEO in French and English", "SEO bilingue au Canada");
  const dataset = {
    "@context": "https://schema.org", "@type": "Dataset", name: title,
    url: base + (fr ? french : english), description: studyMetadata(fr).description,
    creator: { "@type": "Organization", name: "Gridar", url: base },
    datePublished: "2026-12-28", temporalCoverage: "2026-12-28", spatialCoverage: "Canada",
    inLanguage: ["fr-CA", "en-CA"],
    distribution: { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: base + csv },
  };

  return <div lang={language}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dataset) }} />
    <header className="border-b border-white/10">
      <nav aria-label="Navigation" className="mx-auto flex min-h-[68px] max-w-6xl items-center justify-between gap-2 px-4 md:px-6">
        <a href="/" aria-label={t("Gridar home (French)", "Accueil Gridar")} className={action + " text-lg font-bold text-white"}>
          <GridarMark size={32} className="size-7" />Gridar
        </a>
        <a className={action + " text-sm"} href={fr ? english : french} lang={other} hrefLang={other}>
          <Globe2 size={16} aria-hidden="true" />{fr ? "English" : "Français"}
        </a>
      </nav>
    </header>
    <main lang={language} className="[&>section:first-child]:py-12 [&_.tool-hero-action]:mt-8">
      <ToolImageHero imageSrc="/hero-versus.webp" title={title}
        subtitle={t("Do the same sites rank when you translate a search? We compared the first three organic results for 12 pairs of SEO queries on Google in Canada.",
          "Quand tu traduis une recherche, retrouves-tu les mêmes sites ? On a comparé les trois premiers résultats naturels de 12 paires de requêtes SEO sur Google au Canada.")}>
        <div className="mx-auto max-w-md rounded-2xl border border-white/15 bg-zinc-950/85 px-5 py-6">
          <p className="text-xs font-medium tracking-wide text-zinc-300">
            <time dateTime="2026-12-28">{t("December 28, 2026", "28 décembre 2026")}</time> · {t("48 searches", "48 recherches")}
          </p>
          <p className="mt-4 text-5xl font-semibold tracking-tight text-emerald-300">{t("11 of 12", "11 sur 12")}</p>
          <p className="mx-auto mt-2 max-w-xs text-balance leading-6">{t("query pairs had no host in common in the top three.", "paires sans aucun nom d’hôte commun dans le top 3.")}</p>
          <a href="#results" className={action + " mt-4 bg-emerald-300 px-5 font-semibold text-zinc-950"}>
            {t("Compare the results", "Comparer les résultats")} <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
      </ToolImageHero>
      <div className="mx-auto max-w-5xl px-4 pb-16 md:px-8">
        <section id="results" className="hero-reveal py-10">
          <h2 className={heading}>{t("Who ranks in both languages?", "Qui se classe dans les deux langues ?")}</h2>
          <p className="my-4 max-w-3xl leading-7 text-zinc-300">
            {t("Only the services pair shared all three hosts. Even then, the first two swapped places. When we kept the words identical and switched the interface language, 6 of 24 searches kept the same three hosts in any order.",
               "Seule la paire sur les services retrouve les trois mêmes hôtes. Les deux premiers échangent leur place. À mots identiques, quand on change la langue de Google, 6 recherches sur 24 gardent les trois mêmes hôtes, quel que soit leur ordre.")}
          </p>
          <CanadaResults fr={fr} />
          <a className={action + " mt-4"} href={csv} download>
            <Download size={17} aria-hidden="true" className="shrink-0" />{t("Download the 48 searches (CSV)", "Télécharger les 48 relevés (CSV)")}
          </a>
        </section>
        <section className="hero-reveal border-y border-white/10 py-10">
          <h2 className={heading}>{t("Would your French page win the same clicks?", "Ta page française attirerait-elle les mêmes clics ?")}</h2>
          <div className="mt-5 max-w-3xl space-y-4 leading-7 text-zinc-300">
            <p>{t("Take the free audit query. Gridar’s Québec guide ranked third for the French phrase with a French interface. The same phrase with an English interface had three different hosts. A single ranking would hide that difference.",
              "Prenons la recherche « audit seo gratuit canada ». Avec Google en français, le guide québécois de Gridar arrive troisième. Avec Google en anglais, les mêmes mots donnent trois autres hôtes. Un suivi limité à une seule langue masquerait cet écart.")}</p>
            <p>{t("To check your own traffic, filter Search Console to Canada. Pick one query and check which page earns the clicks. Repeat for its translation. Compare clicks and average position over two equal periods for each query. If different pages attract the two audiences, improve each page with examples its readers need.",
              "Pour vérifier tes clics, filtre Search Console sur le Canada. Choisis une requête et regarde quelle page reçoit les clics. Refais la vérification pour sa traduction. Compare les clics et la position moyenne de chaque requête sur deux périodes égales. Si deux pages attirent ces publics, adapte les exemples de chacune aux besoins de ses lecteurs.")}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-6">
            <a href={fr ? "/tools/comparateur-positions-google" : "/tools/keyword-rank-tracker"} className={action}>
              {t("Compare two Search Console exports", "Comparer deux exports Search Console")} <ArrowRight size={17} aria-hidden="true" className="shrink-0" />
            </a>
            {fr && <a href="/blog/audit-seo-gratuit-quebec-ce-que-ca-revele" className={action}>Lire le guide sur l’audit SEO gratuit</a>}
            <a className={action} href={fr ? "/seo" : "/en/seo"}>{t("What is SEO? Learn the basics", "Comprendre les bases du SEO")}</a>
            {!fr && <a href="/tools/google-rank-checker-canada" className={action}>Check your Google rank in Canada</a>}
            {!fr && <a href="/seo-checker" className={action}>Run a free homepage SEO check</a>}
            <a href={quoteRoutes[fr ? "fr-CA" : "en-CA"]} className={action}>
              {t("Compare quotes for bilingual SEO work", "Comparer des soumissions pour un mandat SEO bilingue")}
            </a>
          </div>
        </section>
        <section id="method" className="hero-reveal max-w-3xl space-y-4 pt-10 leading-7 text-zinc-300">
          <h2 className={heading}>{t("How we counted", "Comment on a compté")}</h2>
          <p>{t("We chose 12 SEO topics and wrote one French and one English query for each. We ran each query through Serper with Google set to Canada (gl=ca) in French and English (hl=fr or en). We kept organic positions 1 to 3 and excluded ads and map results.",
             "On a choisi 12 sujets SEO et rédigé une recherche en français et une en anglais par sujet. Pour chaque recherche, Serper a interrogé Google au Canada (gl=ca) en français et en anglais (hl=fr ou en). On a retenu les positions naturelles 1 à 3, hors annonces et cartes.")}</p>
          <p>{t("We removed www. and compared hostnames regardless of rank. That keeps fr.capterra.ca and capterra.ca separate. Counting those two as one changes the number of pairs with no overlap from 11 to 10. None of the 12 pairs had the same host at number one.",
            "On a retiré le préfixe www. et comparé les noms d’hôte sans tenir compte du rang. On distingue donc fr.capterra.ca et capterra.ca. Si on les regroupe, 10 paires au lieu de 11 n’ont aucun hôte commun. Aucune des 12 paires ne place le même hôte en tête.")}</p>
          <p>{t("All times are Montréal local time. The English searches for “free seo audit canada” and “seo tools canada” on the English interface came from 2:17 am. The other 46 were recorded from 12:25 to 12:26 pm. These are single observations from a selected sample. Timing, location and wording can affect results. The data cannot isolate the effect of language or predict clicks for all of Canada.",
             "Heure de Montréal. Les recherches « free seo audit canada » et « seo tools canada » sur l’interface anglaise datent de 2 h 17. Les 46 autres relevés datent de 12 h 25 à 12 h 26. Chaque combinaison a été observée une fois. L’heure, le lieu et les mots peuvent influer sur le résultat. Cet échantillon choisi ne permet ni d’isoler l’effet de la langue ni de prédire les clics à l’échelle du Canada.")}</p>
          <div className="flex flex-wrap gap-x-6">
            <a href={"https://developers.google.com/search/docs/specialty/international/localized-versions?hl=" + (fr ? "fr" : "en")} className={action}>
              {t("How to tell Google about language versions", "Signaler les versions linguistiques à Google")}
            </a>
            {fr && <a className={action} href="/blog/hreflang-fr-ca-en-ca-guide-pratique">Guide pratique du hreflang au Canada</a>}
          </div>
        </section>
      </div>
    </main>
  </div>;
}
