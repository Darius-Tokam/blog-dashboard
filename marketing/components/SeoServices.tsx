import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Globe2, MapPin, ShoppingBag } from "lucide-react";
import { GridarMark } from "@/components/GridarMark";
import { SeoQuotes } from "@/components/tools/SeoQuotes";
import { QuoteRequest } from "@/components/tools/QuoteRequest";
import { cad, monthlyExtraLimit, quoteCost, quoteRoutes, sampleQuotes } from "@/lib/seo-quotes";

const base = "https://www.gridar.app";
const link = "inline-flex min-h-11 items-center gap-2 rounded-md py-2 font-medium text-emerald-300 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-[.97] motion-safe:transition";
const serif = { fontFamily: "var(--font-fraunces), Georgia, serif" };
const heading = "text-balance text-3xl font-medium tracking-tight text-white md:text-4xl";
const paragraph = "mt-4 max-w-3xl leading-7 text-zinc-300";
const [a,b] = sampleQuotes.map(quote => quoteCost(quote,6));
const limit = monthlyExtraLimit([a,b], 6);

export function servicesMetadata(fr: boolean): Metadata {
  const title = fr ? "Services SEO au Canada | Comparer deux devis en dollars CA" : "SEO Services in Canada | Compare Agency Quotes in CAD";
  const description = fr
    ? "Consulte trois tarifs SEO au Canada, vérifie ce que chaque forfait couvre et calcule le coût de deux devis en dollars canadiens sur toute la durée du mandat."
    : "See three Canadian SEO plans and what each one covers. Compare agency quotes in CAD, including setup fees and the full cost of a minimum term.";
  const languages = { "fr-CA": base + quoteRoutes["fr-CA"], "en-CA": base + quoteRoutes["en-CA"] };
  const url = languages[fr ? "fr-CA" : "en-CA"];
  return {
    title: { absolute: title }, description, alternates: { canonical: url, languages },
    openGraph: { type: "website", title, description, siteName: "Gridar", locale: fr ? "fr_CA" : "en_CA", url },
    twitter: { card: "summary_large_image", title, description },
  };
}

function PublishedRates({ fr }: { fr: boolean }) {
  const t = (english: string, french: string) => fr ? french : english;
  const plans = [
    {
      location: "Québec", name: "BizGO", url: "https://www.bizgo.co/referencement-seo/",
      monthly: 497, months: 6, from: false,
      scope: t("Fondations SEO updates one existing page a month and tracks five keywords. It excludes new content.",
        "Avec Fondations SEO, l’équipe optimise une page existante par mois et suit cinq mots-clés. Le forfait exclut la rédaction de nouveaux contenus."),
    },
    {
      location: "Toronto", name: "LocalRank Agency", url: "https://localrank.agency/pricing/",
      monthly: 349, months: 1, from: false,
      scope: t("The Maps plan covers your Google Business Profile and a monthly check of your position on the local map.",
        "Le forfait Maps couvre la gestion de ta fiche Google et un relevé mensuel de ta position sur la carte locale."),
    },
    {
      location: "Vancouver", name: "North SEO", url: "https://northseo.ca/services/gbp-management",
      monthly: 500, months: 3, from: true,
      scope: t("Ongoing profile management includes weekly posts and review replies. The one-time setup is a separate offer.",
        "La gestion de la fiche Google comprend des publications chaque semaine et des réponses aux avis. La configuration ponctuelle est une offre distincte."),
    },
  ];
  const price = (dollars: number) => <data value={dollars} className="whitespace-nowrap tabular-nums">{cad(fr, dollars * 100)}</data>;
  return <section id="rates" className="scroll-mt-6 pb-12 pt-4">
    <div className="hero-reveal">
      <h2 style={serif} className={heading}>{t("What do three months of SEO cost in Canada?", "Quel budget prévoir pour trois mois de SEO au Canada ?")}</h2>
      <p className={paragraph}>{t("A store that needs new product pages will get little use from a plan that only manages its Google listing. Check what the team will change before comparing prices.",
        "Si ta boutique a besoin de nouvelles fiches produits, un forfait limité à ta fiche Google ne couvrira pas ce travail. Vérifie ce que l’équipe va modifier avant de comparer les prix.")}</p>
    </div>
    <div className="mt-6 grid gap-4 lg:grid-cols-3">
      {plans.map(plan => <article key={plan.url} className="hero-reveal flex flex-col rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:p-6">
        <h3 className="font-medium text-zinc-100">{plan.name} · {plan.location}</h3>
        <p className="mt-4 text-sm font-medium text-emerald-300">
          {plan.from && t("From ", "Dès ")}{price(plan.monthly)} {t("per month", "par mois")}
        </p>
        <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
          <span style={serif} className="text-3xl text-white">{plan.from && t("From ", "Dès ")}{price(plan.monthly * 3)}</span>
          <span className="text-sm text-zinc-300">{t("over three months", "sur trois mois")}</span>
        </p>
        <p className="mt-4 leading-7 text-zinc-300">{plan.scope}</p>
        <p className="my-4 border-l-2 border-emerald-300/50 pl-3 leading-6 text-zinc-100">
          {plan.months === 6 ? <>
            {t("Six-month commitment. Budget ", "Engagement de six mois. Prévois ")}{price(plan.monthly * plan.months)}
            {t(" in total, including ", " au total, dont ")}{price(plan.monthly * (plan.months - 3))}
            {t(" for the last three months.", " pour les trois derniers mois.")}
          </> : plan.months === 3
            ? t("Three months to start, then month to month.", "Trois mois au départ, puis un mois à la fois.")
            : t("Month to month, with no setup fee.", "Au mois, sans frais de démarrage.")}
        </p>
        <a className={link + " mt-auto self-start"} href={plan.url}>{t("Rates from ", "Tarifs de ")}{plan.name}<ArrowUpRight size={16} aria-hidden /></a>
      </article>)}
    </div>
    <p className="mt-5 max-w-3xl text-sm leading-6 text-zinc-400">
      {t("Gridar checked these three offers on ", "Gridar a vérifié ces trois offres le ")}
      <time dateTime="2026-12-30">{t("December 30, 2026", "30 décembre 2026")}</time>.
      {" "}{t("We multiplied the advertised monthly fee in CAD by the number of months, excluding taxes, setup and optional work. These examples cover different services. Check the terms with each provider.",
        "Nous avons multiplié le tarif mensuel en dollars canadiens par le nombre de mois, hors taxes, frais de démarrage et options. Les prestations diffèrent. Confirme les conditions auprès de chaque entreprise.")}
    </p>
  </section>;
}

export function SeoServices({ fr }: { fr: boolean }) {
  const t = (english: string, french: string) => fr ? french : english;
  const money = (n: number) => cad(fr,n);
  const lang = fr ? "fr-CA" : "en-CA";
  const other = fr ? "en-CA" : "fr-CA";
  const examples = [
    { icon: MapPin, title: t("One storefront", "Un commerce local"),
      provider: "SEO Canada", href: "https://www.seo-canada.ca/",
      description: t("The Edmonton provider describes both one-time work and ongoing maintenance.",
        "L’entreprise d’Edmonton distingue les interventions ponctuelles du suivi régulier."),
      question: t("After the initial work, who updates our business profile and checks calls from each location?",
        "Après le premier mois, qui mettra à jour notre fiche et vérifiera les appels reçus par établissement ?") },
    { icon: Globe2, title: t("Two languages", "Deux langues"),
      provider: "Bollé Communications", href: "https://www.bolle.ca/services/referencement-seo/montreal",
      description: t("The Montréal team describes French and English keyword research. Check how the agency counts pages.",
        "L’équipe de Montréal décrit sa recherche de mots-clés dans les deux langues. Vérifie comment elle compte les pages."),
      question: t("Does a quote for four pages cover four topics in both languages, or just two topics translated?",
        "Un devis pour quatre pages couvre-t-il quatre sujets dans les deux langues ou seulement deux sujets traduits ?") },
    { icon: ShoppingBag, title: t("Online store", "Boutique en ligne"),
      provider: "First Rank", href: "https://firstrank.ca/canada-seo/",
      description: t("First Rank distinguishes local search from e-commerce work. The effort can depend on who edits your store.",
        "First Rank distingue le référencement local du commerce en ligne. Le coût dépend aussi de qui intervient sur ta boutique."),
      question: t("Which category pages will you change, who will publish the edits and how will we check orders?",
        "Quelles catégories allez-vous modifier, qui publiera les changements et comment suivrons-nous les commandes ?") },
  ];
  return <div lang={lang}>
    <header className="border-b border-white/10">
      <nav aria-label="Navigation" className="mx-auto flex min-h-[68px] max-w-6xl items-center justify-between gap-3 px-4 md:px-6">
        <a href="/" className={link + " text-lg font-bold text-white"} aria-label={t("Gridar home (French)", "Accueil Gridar")}>
          <GridarMark size={32} className="size-7" />Gridar
        </a>
        <a className={link + " text-sm"} href={quoteRoutes[other]} lang={other} hrefLang={other}>
          <Globe2 size={16} aria-hidden />{t("Français", "English")}
        </a>
      </nav>
    </header>
    <main lang={lang} className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
      <section className="grid items-start gap-5 py-7 md:py-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
        <div className="lg:pt-7">
          <h1 style={serif} className="text-balance text-[clamp(2.1rem,10.4vw,3.75rem)] font-medium leading-[1.05] tracking-tight text-white lg:text-[clamp(3rem,5vw,3.75rem)]">
            <span className="tool-hero-word inline-block">{t("Compare SEO services", "Compare les services SEO")}</span>{" "}
            <span className="tool-hero-word inline-block text-emerald-300 [animation-delay:.12s]">{t("in Canada", "au Canada")}</span>
          </h1>
          <p className="tool-hero-subtitle mt-4 max-w-lg leading-7 text-zinc-300 md:text-lg md:leading-8">{t(
            "The lower monthly fee may tie you to a longer contract. Compare quotes from agencies or consultants and see how much you would still owe.",
            "Le forfait le moins cher par mois peut t’engager plus longtemps. Compare deux soumissions et vois combien il te resterait à payer.")}</p>
          <div className="tool-hero-action mt-3 flex flex-wrap gap-x-5">
            <a className={link} href="#rates">{t("See three published rates", "Voir trois tarifs publiés")} <ArrowDown size={16} aria-hidden /></a>
            <a className={link} href="#request">{t("Prepare my quote request", "Préparer ma demande de devis")} <ArrowDown size={16} aria-hidden /></a>
            <a className={link} href="#quote-example">{t("See the numbers", "Voir le calcul")} <ArrowDown size={16} aria-hidden /></a>
            <a className={link} href="#scope">{t("Questions for agencies", "Questions à poser")} <ArrowDown size={16} aria-hidden /></a>
          </div>
          <p className="hero-reveal mt-3 text-sm leading-6 text-zinc-400">{t("Free, no account. Figures stay in your browser.", "Gratuit, sans compte. Tes chiffres restent dans ton navigateur.")}</p>
        </div>
        <SeoQuotes fr={fr} />
        <noscript><p className={paragraph}>{t("The calculator needs JavaScript. Use the worked example below to compare by hand.",
          "Le calculateur demande JavaScript. Utilise l’exemple ci-dessous pour faire le calcul à la main.")}</p></noscript>
      </section>

      <PublishedRates fr={fr} />
      <section id="quote-example" className="hero-reveal scroll-mt-6 rounded-3xl border border-white/10 bg-white/[.03] p-5 sm:p-8">
        <p className="mb-3 text-sm font-medium text-emerald-300">{t("Fictional example · CAD before tax", "Exemple fictif · Dollars canadiens avant taxes")}</p>
        <h2 style={serif} className={heading}>{t("Six months of work or a full year?", "Six mois de travail ou une année complète ?")}</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-12">
          <table className="w-full table-fixed text-right text-sm tabular-nums text-white">
            <caption className="sr-only">{t("Comparison over six months", "Comparaison sur six mois")}</caption>
            <thead><tr className="text-emerald-300"><th className="w-[46%] text-left">CAD</th><th scope="col">{t("Quote A", "Offre A")}</th><th scope="col">{t("Quote B", "Offre B")}</th></tr></thead>
            <tbody>{[
              [t("Setup", "Départ"), 60000, 180000],
              [t("Monthly fee", "Forfait mensuel"), 95000, 90000],
              [t("Monthly extras", "Extras par mois"), 25000, 0],
              [t("Over six months", "Sur six mois"), a.period, b.period],
              [t("Minimum term", "Durée minimale"), t("3 mo.", "3 mois"), t("12 mo.", "12 mois")],
              [t("Minimum cost", "Coût minimal"), a.minimum, b.minimum],
              [t("Left after six months", "Reste après six mois"), a.extra, b.extra],
              [t("Total budget", "Budget à prévoir"), a.committed, b.committed],
            ].map(([label,first,second]) => <tr key={label} className="border-t border-white/10">
              <th scope="row" className="py-2 pr-1 text-left font-normal text-zinc-300">{label}</th>
              {[first,second].map((amount,i) => <td key={i} className="py-2 text-[13px] sm:text-sm">{typeof amount === "number" ? money(amount) : amount}</td>)}
            </tr>)}</tbody>
          </table>
          <div className="space-y-4 leading-7 text-zinc-300">
            <p>{t("A Montréal shop wants six months of help. Quote A includes a monthly writing fee. Quote B includes writing in its retainer and requires a full year.",
              "Une boutique de Montréal veut six mois d’aide. L’offre A facture la rédaction en supplément chaque mois. L’offre B l’inclut dans son forfait et demande un engagement annuel.")}</p>
            <p className="font-medium text-emerald-200">{t(
              `If the minimum terms apply, A costs ${money(b.committed - a.committed)} less. Budget ${money(a.committed)} for six months with A or ${money(b.committed)} for a year with B. B saves ${money(a.period - b.period)} in the first six months and requires another ${money(b.extra)} after that.`,
              `Si les durées minimales s’appliquent, l’offre A coûte ${money(b.committed - a.committed)} de moins. La boutique doit prévoir ${money(a.committed)} pour six mois avec A ou ${money(b.committed)} pour un an avec B. Avec B, elle économise ${money(a.period - b.period)} les six premiers mois, puis doit encore payer ${money(b.extra)}.`)}</p>
            <p>{t("Add the monthly fee and recurring extras. Multiply by the number of months and add setup once. Repeat with the minimum term. The remaining amount covers only months beyond your chosen period.",
              "Additionne le forfait et les suppléments mensuels. Multiplie par le nombre de mois puis ajoute les frais de départ une fois. Refais le calcul pour la durée minimale. Le solde couvre seulement les mois qui dépassent la période choisie.")}</p>
            {limit && <div id="extras" className="scroll-mt-24 border-l-2 border-emerald-400 pl-4">
              <h3 className="font-semibold text-white">{t("How much could extra work cost?", "Quels suppléments annuleraient l’économie ?")}</h3>
              <p className="mt-1">{t(
                `A quotes ${money(a.committed)} for six months. B quotes ${money(b.committed)} for a year. Suppose only A bills separately for technical fixes. Divide the ${money(b.committed - a.committed)} gap by six. At an extra ${money(limit.cents)} a month, both contracts cost the same. Ask who will make the fixes and how many hours the fee includes.`,
                `A propose ${money(a.committed)} pour six mois et B, ${money(b.committed)} pour un an. Si seule l’agence A facture les corrections techniques à part, divise l’écart de ${money(b.committed - a.committed)} par six. À ${money(limit.cents)} de plus par mois, les deux contrats coûtent autant. Demande qui fera les corrections et combien d’heures le forfait inclut.`)}</p>
              <a href="#quotes" className={link}>{t("Check my quotes", "Vérifier mes devis")}</a>
            </div>}
            <p className="text-sm leading-6 text-zinc-400">{t("The calculation assumes fixed fees. It excludes taxes, discounts and early termination charges. Check your actual terms.",
              "Le calcul suppose des tarifs fixes. Il exclut les taxes, les rabais et les frais de résiliation. Vérifie les conditions du devis.")}</p>
          </div>
        </div>
      </section>
      <QuoteRequest fr={fr} options={examples.map(({ title, question }) => ({ title, question }))} />
      <section id="scope" className="scroll-mt-6 py-12">
        <h2 style={serif} className={heading + " hero-reveal"}>{t("What does the agency actually deliver?", "Que va livrer l’agence ?")}</h2>
        <p className={paragraph}>{t("These Canadian service pages illustrate three needs. We checked them on December 29, 2026. The questions are ours. The fictional prices above do not come from these providers.",
          "Ces pages de services au Canada illustrent trois besoins. Nous les avons vérifiées le 29 décembre 2026. Gridar propose les questions. Les montants fictifs ci-dessus ne proviennent pas de ces entreprises.")}</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {examples.map(({ icon: Icon, title, question, description, provider, href }) =>
            <article key={href} className="hero-reveal flex flex-col rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:p-6">
              <Icon size={21} aria-hidden className="text-emerald-300" />
              <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 leading-7 text-zinc-300">{description}</p>
              <p className="my-5 border-l-2 border-emerald-300/50 pl-3 font-medium leading-7 text-white">{question}</p>
              <a className={link + " mt-auto self-start"} href={href}>{provider}<ArrowUpRight size={16} aria-hidden /></a>
            </article>)}
        </div>
      </section>
      <section className="hero-reveal border-t border-white/10 pt-10">
        <h2 style={serif} className={heading}>{t("Before you sign", "Avant de signer")}</h2>
        <p className={paragraph}>{t("Ask for one example of a change the team made, who approved it and what the client measured. Agree on who can edit your site. Choose a baseline for Canadian search clicks and qualified enquiries, then set a review date. Google warns that no one can guarantee first place.",
          "Demande à l’équipe ce qu’elle a changé chez un client, qui a approuvé la modification et comment le client a mesuré le résultat. Décide qui pourra modifier ton site. Relève les clics au Canada et les demandes pertinentes avant les travaux, puis fixe une date de bilan. Google rappelle que personne ne peut garantir la première place.")}</p>
        <div className="mt-4 flex flex-wrap gap-x-6">
          <a className={link} href={"https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=" + (fr ? "fr" : "en")}>{t("Google’s hiring guide", "Conseils de Google pour choisir un prestataire")}</a>
          <a className={link} href={fr ? "/seo-bilingue-canada" : "/canadian-seo"}>{t("See 48 Canadian searches", "Voir 48 recherches au Canada")}</a>
          <a className={link} href={fr ? "/tools/comparateur-positions-google" : "/tools/keyword-rank-tracker"}>{t("Compare two Search Console exports", "Comparer deux exports Search Console")}</a>
        </div>
      </section>
    </main>
  </div>;
}
