import type { Metadata } from "next";
import { Fragment } from "react";
import { ArrowDown, ArrowUpRight, Calculator, ChartNoAxesCombined, FileSearch, Gauge, GitCompare, Globe2, MapPin, Phone, ReceiptText, Search, TrendingUp } from "lucide-react";
import { GridarMark } from "@/components/GridarMark";
import data from "@/lib/canada.json";
import { quoteRoutes } from "@/lib/seo-quotes";

const url = "https://www.gridar.app/en/tools";
const description = "Check your Google ranking in Canada, investigate lost traffic, compare local enquiries or calculate the cost of SEO quotes in Canadian dollars.";
const link = "inline-flex min-h-11 items-center gap-2 rounded-md py-2 font-medium text-emerald-300 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-[.97] motion-safe:transition";
const serif = { fontFamily: "var(--font-fraunces), Georgia, serif" };
const heading = "text-balance text-3xl font-medium tracking-tight text-white md:text-4xl";
const example = data.find(row => row.key === "consultant")!;

const tools = [
  {
    id: "rank", goal: "Check my rank", icon: MapPin, name: "Google Rank Checker", provider: "Gridar",
    href: "/tools/google-rank-checker-canada", action: "Check a ranking",
    answer: "See which page ranks for one English search in Canada or one of 16 cities.",
    input: "A domain, a search phrase and a location.",
    steps: "Start with Canada. Repeat the same phrase for your city. Save the date, market, ranking URL and number of organic results returned for each check.",
    limit: "A missing domain may rank beyond the results shown. Map listings are separate.",
  },
  {
    id: "index", goal: "Find a missing page", icon: Search, name: "URL Inspection", provider: "Google Search Console",
    href: "https://search.google.com/search-console", action: "Open Search Console",
    answer: "Check whether Google has indexed your page and which URL it chose to show.",
    input: "Access to the site in Search Console and the exact page address.",
    steps: "Paste the URL into the inspection bar. Open Page indexing and record the reason, last crawl and Google-selected canonical when available. After a fix, test the live URL.",
    limit: "A successful live test does not guarantee indexing or a place in search results.",
  },
  {
    id: "clicks", goal: "Trace lost clicks", icon: ChartNoAxesCombined, name: "Keyword Rank Tracker", provider: "Gridar",
    href: "/tools/keyword-rank-tracker", action: "Compare two exports",
    answer: "Find the Canadian searches that lost clicks and see how their average positions changed.",
    input: "Two Queries.csv exports from Search Console with average position enabled.",
    steps: "Filter both reports to Canada. Use two consecutive 28-day periods and load the earlier file first. Pick one query that lost clicks and compare its impressions and position.",
    limit: "A query missing from one export may still have brought in clicks.",
  },
  {
    id: "homepage", goal: "Audit my home page", icon: FileSearch, name: "Homepage SEO Checker", provider: "Gridar",
    href: "/seo-checker", action: "Check a homepage",
    answer: "Run eight checks on your homepage and get a first fix you can verify.",
    input: "Your public homepage address. No email required.",
    steps: "Save the report. If your main heading is missing, add a visible H1 that names the service and the area you serve. Run the check again and compare the heading text.",
    limit: "The score covers homepage markup. It cannot tell you where the page ranks.",
  },
  {
    id: "demand", goal: "Compare search terms", icon: TrendingUp, name: "Google Trends", provider: "Google",
    href: "https://trends.google.com/trends/explore?geo=CA", action: "Compare terms in Canada",
    answer: "Compare seasonal interest in two phrases before choosing what to write.",
    input: "Two terms your customers use for the same service.",
    steps: "Try “snow removal” and “déneigement” together over five years in Canada. Narrow the view to Quebec. Save the peak months for each term within that view.",
    limit: "The 0 to 100 scale shows relative interest. You cannot read monthly search counts from it.",
  },
  {
    id: "speed", goal: "Test mobile speed", icon: Gauge, name: "PageSpeed Insights", provider: "Google",
    href: "https://pagespeed.web.dev/", action: "Test a page",
    answer: "See what slows down one page on a phone and which change to test first.",
    input: "The public URL where visitors land, such as your local service page.",
    steps: "Choose Mobile. Identify the largest visible element reported for Largest Contentful Paint. If it is a large photo, try a smaller image and repeat the test under similar conditions.",
    limit: "Lab results vary between runs. Real visitor data may be unavailable for a new page.",
  },
  {
    id: "local", goal: "Check local leads", icon: Phone, name: "Local SEO Check", provider: "Gridar",
    href: "/tools/local-seo", action: "Compare two periods",
    answer: "Compare taps on the call button with the enquiries your team received at one location.",
    input: "Two equal periods of Google Business Profile activity and your own enquiry counts.",
    steps: "Choose one location. Compare call button clicks with enquiries your team recorded. If clicks rose while enquiries fell, check missed calls and opening hours.",
    limit: "A tap does not confirm a phone call. These counts cannot tell you your position on Maps.",
  },
  {
    id: "quotes", goal: "Compare SEO quotes", icon: ReceiptText, name: "SEO Services in Canada", provider: "Gridar",
    href: quoteRoutes["en-CA"], action: "Compare costs in CAD",
    answer: "See what a lower monthly fee costs once you include setup, extras and the minimum term.",
    input: "One or two SEO quotes in Canadian dollars before tax, plus the minimum number of months.",
    steps: "Choose how long you need help. Enter each quote’s fees and minimum term. Compare the cost over that period, then check what you would still owe if you stopped.",
    limit: "The calculation assumes fixed fees. Check cancellation clauses and which services each quote covers.",
  },
  {
    id: "roi", goal: "Calculate SEO ROI", icon: Calculator, name: "SEO ROI Calculator", provider: "Gridar",
    href: "/tools/seo-roi-canada", action: "Calculate my return",
    answer: "See how many additional sales would cover your SEO costs after you pay to fulfil each order.",
    input: "SEO spend, average sale, variable cost per sale and additional sales for one period.",
    steps: "Use the same period for costs and sales. Count only orders you attribute to the change. Check what happens with one fewer order.",
    limit: "The estimate depends on which sales you attribute to SEO. A click or enquiry may never lead to a sale.",
  },
  {
    id: "competitors", goal: "Find competitors", icon: GitCompare, name: "SEO Competitor Analysis", provider: "Gridar",
    href: "/tools/seo-competitor-analysis", action: "Compare top results",
    answer: "See which websites appear in the top three for several searches in the same market.",
    input: "Two to twenty searches with three organic results each, or saved Gridar snapshots.",
    steps: "Choose phrases for the same customer need. Paste the results or select the snapshot files together. Open a recurring website’s results to compare its ranking pages.",
    limit: "Frequency only describes your sample. It cannot tell you how many visitors a website gets.",
  },
];

const title = tools.length + " Free SEO Tools for Canada | Gridar";
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { type: "website", title, description, siteName: "Gridar", locale: "en_CA", url },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <div lang="en-CA">
    <header className="border-b border-white/10">
      <nav aria-label="Navigation" className="mx-auto flex min-h-[68px] max-w-6xl items-center justify-between gap-2 px-4 md:px-6">
        <a href="/" aria-label="Gridar home (French)" className={link + " text-lg font-bold text-white"}>
          <GridarMark size={32} className="size-7" />Gridar
        </a>
        <a className={link + " text-sm"} href="/tools" lang="fr-CA" hrefLang="fr-CA">
          <Globe2 size={16} aria-hidden="true" />Outils en français
        </a>
      </nav>
    </header>
    <main lang="en-CA" className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
      <section className="grid items-center gap-4 py-6 md:gap-7 md:py-16 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
        <div>
          <h1 style={serif} className="text-balance text-[clamp(2.25rem,12vw,3.75rem)] font-medium leading-[1.04] tracking-tight text-white lg:text-[clamp(3rem,5vw,3.75rem)]">
            <span className="tool-hero-word inline-block">Free SEO tools</span>{" "}
            <span className="tool-hero-word inline-block text-emerald-300 [animation-delay:.12s]">for Canada</span>
          </h1>
          <p className="tool-hero-subtitle mt-4 max-w-lg leading-7 text-zinc-300 md:text-lg md:leading-8">
            Lost clicks even though your ranking held steady? Pick a task to find the right check.
          </p>
          <a className={link + " tool-hero-action md:mt-3"} href="#compare">Compare all {tools.length} tools <ArrowDown size={17} aria-hidden /></a>
        </div>
        <fieldset className="hero-reveal min-w-0 rounded-3xl border border-white/15 bg-zinc-900 p-4 sm:p-6">
          <legend className="float-left mb-4 w-full text-lg font-semibold text-white">What do you want to do?</legend>
          <div className="grid clear-both grid-cols-2 gap-2 [&>label:last-of-type:nth-of-type(odd)]:col-span-2">
            {tools.map(({id, goal, icon: Icon, name, answer, href, action}, i) => (
              <Fragment key={id}>
                <label className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-black/25 px-3 py-2 text-sm font-medium text-zinc-300 hover:border-emerald-300/70 has-checked:border-emerald-300 has-checked:bg-emerald-300/10 has-checked:text-emerald-200 has-focus-visible:ring-2 has-focus-visible:ring-white active:scale-[.97] motion-safe:transition [&:has(:checked)+div]:block">
                  <input type="radio" name="goal" className="sr-only" defaultChecked={i === 0} aria-describedby={id + "-answer"} />
                  <Icon size={17} aria-hidden className="shrink-0 max-[360px]:hidden" />{goal}
                </label>
                <div className="order-last col-span-full mt-3 hidden border-t border-white/10 pt-4">
                  <div id={id + "-answer"} className="hero-reveal">
                    <p className="font-semibold text-white">{name}</p>
                    <p className="mt-1 text-sm leading-6 text-zinc-300">{answer}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                    <a className={link + " bg-emerald-300 px-4 !text-zinc-950 hover:bg-emerald-200"} href={href}>{action} <ArrowUpRight size={17} aria-hidden /></a>
                    <a className={link} href={"#" + id}>How to use it</a>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </fieldset>
      </section>

      <section id="compare" className="hero-reveal scroll-mt-6 border-t border-white/10 pt-10">
        <h2 style={serif} className={heading}>What each tool can tell you</h2>
        <p className="mt-3 max-w-2xl leading-7 text-zinc-300">All checks are free. For indexing and click history, you need access to the site’s Search Console data.</p>
        <div className="mt-7 grid gap-4 md:grid-cols-2 md:[&>article:last-child:nth-child(odd)]:col-span-2">
          {tools.map(({id, name, icon: Icon, provider, input, steps, limit, href, action}) => (
            <article key={id} id={id} tabIndex={-1} className="hero-reveal flex scroll-mt-6 flex-col rounded-2xl border border-white/10 bg-white/[.03] p-5 focus-visible:outline-emerald-300 target:border-emerald-300 sm:p-7">
              <p className="flex items-center gap-2 text-sm text-emerald-300"><Icon size={17} aria-hidden />{provider}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{name}</h3>
              <p className="mt-3 leading-7 text-zinc-300"><strong className="text-zinc-100">You need</strong> · {input}</p>
              <p className="my-4 leading-7 text-zinc-300">{steps}</p>
              <p className="mb-3 border-l-2 border-emerald-300/40 pl-3 text-sm leading-6 text-zinc-400">{limit}</p>
              <a className={link + " mt-auto self-start"} href={href}>{action}<ArrowUpRight size={17} aria-hidden /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="hero-reveal mt-10 rounded-3xl border border-emerald-300/20 bg-emerald-300/[.04] p-5 sm:p-8">
        <h2 className={heading} style={serif}>Why save the search language?</h2>
        <p className="mt-4 max-w-3xl leading-7 text-zinc-300">
          On December 28, 2026, we checked “{example.fr}” twice in Canada, less than a second apart. We kept the spelling and changed the Google interface language. The two sets of top three organic domains had no overlap.
        </p>
        <div className="my-6 grid gap-4 sm:grid-cols-2">
          {([["English", example.fe], ["French", example.ff]] as const).map(([label, domains]) =>
            <div key={label} className="hero-reveal min-w-0 rounded-xl bg-black/35 p-4">
              <h3 className="text-sm text-emerald-300">{label} interface</h3>
              <ol className="mt-2 list-inside list-decimal space-y-1 wrap-anywhere marker:text-zinc-400">
                {domains.map(domain => <li key={domain}>{domain}</li>)}
              </ol>
            </div>)}
        </div>
        <p className="max-w-3xl leading-7 text-zinc-300">Two snapshots cannot isolate the cause. When you check again, match the language, location and phrase before treating a different position as a gain or loss.</p>
        <div className="mt-3 flex flex-wrap gap-x-6">
          <a className={link} href="/canadian-seo">Read the Canadian study</a>
          <a className={link} href="/gridar-canada-2026-12-28.csv" download>Download the 48 searches (CSV)</a>
          <a className={link} href="/en/seo">Learn the basics of SEO</a>
        </div>
      </section>
    </main>
  </div>;
}
