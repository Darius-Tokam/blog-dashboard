import type { Metadata } from "next";
import { Fragment } from "react";
import { ArrowDown, Globe2, Search, FileText, MousePointer2 } from "lucide-react";
import { GridarMark } from "@/components/GridarMark";
import { SearchDraft } from "@/components/tools/SearchDraft";
import { quoteRoutes } from "@/lib/seo-quotes";
import data from "@/lib/canada.json";

const base = "https://www.gridar.app";
const routes = { "fr-CA": "/seo", "en-CA": "/en/seo" };
const link = "inline-flex min-h-11 items-center gap-2 rounded-md py-2 text-emerald-300 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-[.97] motion-safe:transition";
const heading = "text-balance text-3xl font-medium leading-tight tracking-tight text-white md:text-4xl";
const serif = { fontFamily: "var(--font-fraunces), Georgia, serif" };
const text = "mt-4 max-w-3xl text-base leading-7 text-zinc-300 md:text-lg md:leading-8";
const section = "hero-reveal scroll-mt-4 border-t border-white/10 py-10 sm:py-14";
const tools = data.find(row => row.key === "tools")!;

export function primerMetadata(fr: boolean): Metadata {
  const title = fr ? "SEO et référencement naturel au Canada | Guide du débutant"
    : "What Is SEO? A Beginner’s Guide for Canada | Gridar";
  const description = fr ? "Découvre comment Google trouve et classe une page. Choisis une requête, rédige ton premier titre et mesure les clics avec un exemple québécois."
    : "Learn how search engines find pages, choose a search query, write a title and measure clicks. Try a Canadian example and save your own SEO draft.";
  const url = base + routes[fr ? "fr-CA" : "en-CA"];
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url, languages: { "fr-CA": base + routes["fr-CA"], "en-CA": base + routes["en-CA"] } },
    openGraph: { type: "article", url, title, description, locale: fr ? "fr_CA" : "en_CA", siteName: "Gridar" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function SeoPrimer({ fr }: { fr: boolean }) {
  const t = (en: string, french: string) => fr ? french : en;
  const language = fr ? "fr-CA" : "en-CA";
  const other = fr ? "en-CA" : "fr-CA";
  const title = t("What is SEO?", "Qu’est-ce que le SEO ?");
  const study = fr ? "/seo-bilingue-canada" : "/canadian-seo";
  const google = "https://developers.google.com/search/docs/";
  const locale = fr ? "?hl=fr" : "?hl=en";
  const flow = [
    { icon: Search, label: t("Search", "Recherche"), value: t("skate sharpening in Verdun", "affûtage de patins à Verdun") },
    { icon: FileText, label: t("Page", "Page"), value: t("Sharpening prices and drop-off hours", "Tarifs d’affûtage et heures de dépôt") },
    { icon: MousePointer2, label: t("Action", "Action"), value: t("Book a drop-off", "Réserver un dépôt") },
  ];
  const stages = [
    [t("Crawling", "Exploration"), t("Google can discover the workshop page through a link in the shop’s service menu. Its crawler visits the address to read the page.",
      "Google peut découvrir la page de l’atelier en suivant un lien dans le menu des services. Son robot visite l’adresse pour lire la page.")],
    [t("Indexing", "Indexation"), t("Google analyses the page and decides whether to store it in its index. If multiple pages say much the same thing, it may choose one version to represent them.",
      "Google analyse la page et décide de la conserver ou non dans son index. Si plusieurs pages disent la même chose, il peut en retenir une pour représenter le groupe.")],
    [t("Ranking", "Classement"), t("When someone searches, Google selects relevant results. Their order can change with the words used, the person’s location and the language of the search.",
      "Quand un client fait une recherche, Google choisit des résultats pertinents. Leur ordre peut varier selon les mots employés, le lieu et la langue de la recherche.")],
  ];
  return <div lang={language}>
    <header className="border-b border-white/10">
      <nav aria-label="Navigation" className="mx-auto flex min-h-[68px] max-w-6xl items-center justify-between gap-2 px-4 md:px-6">
        <a href="/" aria-label={t("Gridar home (French)", "Accueil Gridar")} className={link + " text-lg font-bold text-white"}>
          <GridarMark size={32} className="size-7" />Gridar
        </a>
        <a className={link + " text-sm"} href={routes[other]} lang={other} hrefLang={other}>
          <Globe2 size={16} aria-hidden="true" />{fr ? "English" : "Français"}
        </a>
      </nav>
    </header>
    <main lang={language} className="bg-[radial-gradient(ellipse_55%_26rem_at_74%_5%,rgba(16,185,129,0.12),transparent)]">
      <article className="mx-auto max-w-6xl px-4 pb-12 md:px-6">
        <section className="grid items-center gap-8 py-10 sm:py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-20">
          <div className="min-w-0">
            <p className="mb-4 text-sm font-medium text-emerald-300">{t("A beginner’s guide · Canada", "Guide du débutant · Canada")}</p>
            <h1 style={serif} className="text-balance text-[clamp(2.4rem,5.5vw,4.75rem)] font-medium leading-[1.06] tracking-tight text-white">
              {title.replace(" ?", " ?").split(" ").map((word, i, all) =>
                <Fragment key={word}><span className="tool-hero-word inline-block" style={{animationDelay: (100 + 90 * i) + "ms"}}>{word}</span>{i < all.length - 1 ? " " : ""}</Fragment>)}
            </h1>
            <p className={text + " tool-hero-subtitle"}>{t(
              "SEO stands for search engine optimization. It means improving your website so people can find useful pages in unpaid search results. You can start with one question a customer asks you every week.",
              "Le SEO vient de l’anglais Search Engine Optimization. Le référencement naturel consiste à améliorer ton site pour que les gens trouvent une page utile dans les résultats non payants des moteurs de recherche. Pour commencer, prends une question que tes clients te posent chaque semaine.")}</p>
            <a className={link + " tool-hero-action mt-5 min-h-12 bg-emerald-300 px-5 font-semibold text-zinc-950 hover:bg-emerald-200 hover:no-underline"} href="#atelier">
              {t("Try the writing exercise", "Essayer l’exercice")}<ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-reveal min-w-0 rounded-3xl border border-emerald-100/15 bg-zinc-900/85 p-5 sm:p-7">
            <p className="text-sm text-zinc-300">{t("Example · Fictional Montréal skate shop", "Exemple · Atelier de patins fictif à Montréal")}</p>
            <ol className="mt-3">
              {flow.map(({icon: Icon, label, value}, index) =>
                <li key={label} className="hero-reveal relative flex items-start gap-4 py-3">
                  {index < 2 && <span aria-hidden="true" className="absolute bottom-[-12px] left-5 top-12 w-px bg-emerald-300/35" />}
                  <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-emerald-300/25 bg-zinc-950 text-emerald-300"><Icon size={18} aria-hidden="true" /></span>
                  <div><p className="text-xs text-emerald-300">{label}</p><p className="mt-1 text-lg font-medium leading-6">{value}</p></div>
                </li>)}
            </ol>
          </div>
        </section>

        <section className={section}>
          <h2 className={heading} style={serif}>{t("How does a page get into Google?", "Comment une page arrive-t-elle dans Google ?")}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {stages.map(([label, copy], i) => <div key={label} className="hero-reveal rounded-2xl border border-white/10 bg-white/[.025] p-5">
              <h3 className="text-xl font-medium"><span className="mr-2 text-sm text-emerald-300">0{i+1}</span>{label}</h3>
              <p className="mt-3 leading-7 text-zinc-300">{copy}</p>
            </div>)}
          </div>
          <p className={text}>{t("A paid ad can appear alongside those results. Buying an ad does not buy a higher organic position. The same workshop can receive visits from both sources, so measure them separately.",
            "Une publicité peut apparaître à côté de ces résultats. L’achat d’une annonce ne donne aucun avantage au classement naturel. L’atelier peut recevoir des visites des deux sources. Mesure-les séparément.")}</p>
          <a href={google + "fundamentals/how-search-works" + locale} className={link}>{t("How Google Search works", "Le fonctionnement de la recherche Google")}</a>
        </section>
        <section className={section}>
          <h2 className={heading} style={serif}>{t("Which page should answer the search?", "Quelle page doit répondre à la recherche ?")}</h2>
          <p className={text}>{t("Consider two customers who use almost the same words. One wants to learn a skill. The other is leaving for the rink in an hour.",
            "Deux clients emploient presque les mêmes mots. Le premier veut apprendre un geste. Le second part à la patinoire dans une heure.")}</p>
          <dl className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="hero-reveal border-l-2 border-emerald-300/60 pl-5">
              <dt className="text-lg font-medium">{t("“How do I know if my skates need sharpening?”", "« Comment savoir si je dois faire affûter mes patins ? »")}</dt>
              <dd className="mt-2 leading-7 text-zinc-300">{t("A guide can show what a worn edge looks like. Include photos and explain when to ask a technician. Link to the service if the reader wants help.",
                "Un guide peut montrer une lame usée en photo et expliquer quand consulter un technicien. Ajoute un lien vers le service pour le lecteur qui veut de l’aide.")}</dd>
            </div>
            <div className="hero-reveal border-l-2 border-emerald-300/60 pl-5">
              <dt className="text-lg font-medium">{t("“Skate sharpening near Verdun metro”", "« Affûtage de patins près du métro Verdun »")}</dt>
              <dd className="mt-2 leading-7 text-zinc-300">{t("A service page should give the address, price per pair, drop-off hours and the next available pickup. Check those details before promising same-day service.",
                "La page du service doit donner l’adresse, le prix par paire, les heures de dépôt et le délai. Vérifie ces détails avant de promettre un retour le jour même.")}</dd>
            </div>
          </dl>
          <p className={text}>{t("Search for the phrase your customer uses. Compare the pages that appear. If one of your pages already solves the same problem, improve it and link to it from a related page. Avoid publishing a second copy just to change a few words.",
            "Fais la recherche dans les mots de ton client et compare les pages proposées. Si une de tes pages répond déjà à ce besoin, améliore-la et ajoute un lien depuis une page pertinente. Une variante de la même phrase ne justifie pas une deuxième page.")}</p>
        </section>

        <section className={section} id="atelier">
          <h2 className={heading} style={serif}>{t("Write your first search result", "Prépare ton premier résultat de recherche")}</h2>
          <p className={text}>{t("A title like “Our services” gives a skater little reason to choose this shop. Name the service and the area. Use the description to say what the visitor will find. Then put the promised information near the top of the page.",
            "Avec « Nos services » comme titre, le client doit deviner ce que fait l’atelier. Nomme le service et le quartier. Utilise la description pour annoncer ce que le visiteur trouvera. Place ensuite les renseignements promis en haut de la page.")}</p>
          <SearchDraft fr={fr} />
          <div className="mt-4 flex flex-wrap gap-x-6">
            <a className={link} href={google + "appearance/title-link" + locale}>{t("How Google chooses titles", "Comment Google choisit les titres")}</a>
            <a className={link} href={google + "appearance/snippet" + locale}>{t("Where snippets come from", "D’où viennent les extraits")}</a>
          </div>
        </section>

        <section className={section}>
          <h2 className={heading} style={serif}>{t("Do Canadian searches change with language?", "La langue change-t-elle les résultats au Canada ?")}</h2>
          <p className={text}>{t("On December 28, 2026, Gridar compared these searches in Canada. Each phrase used the Google interface in its own language. The first three organic results had no host in common.",
            "Le 28 décembre 2026, Gridar a comparé ces deux recherches au Canada. Chacune utilisait l’interface Google dans sa langue. Les trois premiers résultats naturels ne partageaient aucun nom d’hôte.")}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[{lang: "fr-CA", query: tools.fr, hosts: tools.ff}, {lang: "en-CA", query: tools.en, hosts: tools.ee}].map(({lang, query, hosts}) =>
              <div key={lang} className="hero-reveal min-w-0 rounded-2xl border border-white/10 bg-zinc-900 p-5">
                <h3 lang={lang} className="text-lg font-medium text-emerald-300">{query}</h3>
                <ol className="mt-3 list-inside list-decimal space-y-2 text-zinc-200 marker:text-zinc-400">
                  {hosts.map(host => <li className="[overflow-wrap:anywhere]" key={host}>{host}</li>)}
                </ol>
              </div>)}
          </div>
          <p className={text}>{t("Both the query and the interface changed, so this comparison cannot isolate the effect of either one. If you serve both audiences, collect the words customers actually use in each language. Check the results separately before translating a page.",
            "La requête et l’interface ont changé ensemble. Cette comparaison ne permet pas d’isoler l’effet de l’une ou de l’autre. Si tu sers les deux publics, relève les mots que tes clients emploient dans chaque langue et vérifie les résultats avant de traduire la page.")}</p>
          <a className={link} href={study}>{t("Explore all 48 searches and the method", "Consulter les 48 relevés et la méthode")}</a>
        </section>

        <section className={section}>
          <h2 className={heading} style={serif}>{t("How will you know if SEO helped?", "Comment savoir si ton SEO fonctionne ?")}</h2>
          <p className={text}>{t("First, inspect the page URL in Google Search Console to check indexing. In the Performance report, use Web search, filter to Canada and select the exact page. Compare two equal periods and check the queries that led to clicks.",
            "Commence par vérifier l’indexation de l’adresse dans Google Search Console. Dans le rapport Performances, sélectionne la recherche Web, le Canada et la page exacte. Compare deux périodes de même durée et regarde quelles requêtes ont apporté des clics.")}</p>
          <figure className="my-6 max-w-3xl rounded-2xl border border-white/10 bg-zinc-900 px-4 py-5 sm:p-7">
            <figcaption className="mb-4 text-sm text-emerald-300">{t("Fictional shop · Two 28-day periods", "Atelier fictif · Deux périodes de 28 jours")}</figcaption>
            <table className="w-full text-left text-sm tabular-nums sm:text-base">
              <thead><tr><th scope="col" className="pb-2">{t("Metric", "Mesure")}</th>
                <th scope="col" className="pb-2 text-right">{t("Before", "Avant")}</th>
                <th scope="col" className="pb-2 text-right">{t("After", "Après")}</th></tr></thead>
              <tbody>
                {[["Impressions", "500", "800"], [t("Clicks", "Clics"), "10", "24"],
                  [t("Click rate", "Taux de clics"), "2 %", "3 %"], [t("Bookings", "Réservations"), "2", "2"]].map(([name, before, after]) =>
                  <tr className="border-t border-white/10" key={name}>
                    <th scope="row" className="py-3 font-normal text-zinc-300">{name}</th>
                    <td className="py-3 text-right">{before}</td><td className="py-3 text-right">{after}</td>
                  </tr>)}
              </tbody>
            </table>
          </figure>
          <p className={text}>{t("The shop earned 24 clicks from 800 impressions, a 3% click rate. Its own booking records still show two reservations. Try booking on a phone and check whether the available times fit customers’ needs. Ice season can change demand, so compare with the same weeks last year when you can.",
            "L’atelier obtient 24 clics pour 800 impressions, soit un taux de clics de 3 %. Son registre indique toujours deux réservations. Essaie de réserver sur un téléphone et regarde si les horaires conviennent aux clients. La demande varie avec la saison de patinage. Compare aussi les mêmes semaines de l’année précédente si tu as les chiffres.")}</p>
          <p className={text}>{t("Google may take days or weeks to reflect a change. A single position check captures one search. Search Console reports averages across real impressions. Keep the date of each edit and give the page time to collect new impressions.",
            "Google peut mettre des jours ou des semaines à refléter une modification. Un relevé de position montre une seule recherche. Search Console calcule une moyenne sur des impressions réelles. Note la date du changement et attends de nouvelles impressions avant de conclure.")}</p>
          <div className="mt-5 flex flex-wrap gap-x-6">
            {!fr && <a className={link} href="/en/tools">Compare free SEO tools for Canada</a>}
            {!fr && <a className={link} href="/tools/seo-roi-canada">How many extra bookings cover your SEO costs?</a>}
            <a className={link} href={quoteRoutes[fr ? "fr-CA" : "en-CA"]}>{t("Compare SEO service quotes in Canada", "Comparer deux devis de services SEO au Canada")}</a>
            <a className={link} href={fr ? "/audit" : "/seo-checker"}>{t("Check your homepage", "Vérifier ton accueil")}</a>
            <a className={link} href={fr ? "/suivi-position-google-canada" : "/tools/google-rank-checker-canada"}>{t("Check a Canadian ranking", "Vérifier une position au Québec")}</a>
            <a className={link} href={fr ? "/tools/comparateur-positions-google" : "/tools/keyword-rank-tracker"}>{t("Compare two exports", "Comparer deux exports")}</a>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-6 border-t border-white/10 pt-5 text-sm">
            <a className={link} href={google + "fundamentals/seo-starter-guide" + locale}>{t("Google’s SEO starter guide", "Guide SEO de Google")}</a>
            <a className={link} href={"https://support.google.com/webmasters/answer/7576553" + locale}>{t("Search Console metrics", "Mesures de Search Console")}</a>
            {fr && <a className={link} href="/blog">Guides pour les entreprises du Québec</a>}
          </div>
        </section>
      </article>
    </main>
  </div>;
}
