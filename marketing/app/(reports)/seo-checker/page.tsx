import type { Metadata } from "next";
import { Globe2 } from "lucide-react";
import { GridarMark } from "@/components/GridarMark";
import { HomepageCheck } from "@/components/tools/HomepageCheck";

const base = "https://www.gridar.app";
const url = base + "/seo-checker";
const title = "Free SEO Checker for Your Homepage | Gridar Canada";
const description = "Run a free on-page SEO audit. Check your title, headings, meta description and JSON-LD, then save a report with a first fix. No email required.";
const link = "inline-flex min-h-11 items-center gap-2 rounded text-emerald-300 hover:underline focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-[.97] motion-safe:transition";
const heading = "text-balance text-3xl font-medium tracking-tight text-white md:text-4xl";
const serif = {fontFamily: "var(--font-fraunces), Georgia, serif"};

export const metadata: Metadata = {
  title: {absolute: title}, description,
  alternates: { canonical: url, languages: { "fr-CA": base + "/audit", "en-CA": url } },
  openGraph: {type: "website", title, description, siteName: "Gridar", locale: "en_CA", url},
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <div lang="en-CA">
    <header className="border-b border-white/10">
      <nav aria-label="Navigation" className="mx-auto flex min-h-[68px] max-w-6xl items-center justify-between gap-2 px-4 md:px-6">
        <a href="/" aria-label="Gridar home (French)" className={link + " text-lg font-bold text-white"}>
          <GridarMark size={32} className="size-7" />Gridar
        </a>
        <a className={link + " text-sm"} href="/audit" lang="fr-CA" hrefLang="fr-CA">
          <Globe2 size={16} aria-hidden="true" />Français
        </a>
      </nav>
    </header>
    <main lang="en-CA" className="[&>section:first-child]:py-10 [&_.tool-hero-action]:mt-8">
      <HomepageCheck />
      <div className="mx-auto max-w-5xl px-4 pb-16 md:px-8">
        <section id="example" className="hero-reveal scroll-mt-4 py-12">
          <p className="mb-3 text-sm text-emerald-300">Sample report · Fictional bike shop in Ottawa</p>
          <h2 className={heading} style={serif}>What would you fix on this homepage?</h2>
          <div className="mt-6 grid gap-4 rounded-2xl border border-white/10 bg-zinc-900 p-5 sm:grid-cols-[12rem_1fr] md:p-8">
            <div>
              <p className="text-sm text-zinc-300">On-page score</p>
              <p className="mt-1 text-4xl font-semibold text-emerald-300">75<span className="text-xl text-zinc-400">/100</span></p>
              <p className="mt-2 text-sm text-zinc-300">6 of 8 checks passed</p>
            </div>
            <div className="space-y-3 leading-7 text-zinc-300">
              <p>The title, description, H2s and JSON-LD marker pass. The shop name appears in an image, but the page has no H1.</p>
              <p>Gridar assigns 15 points to a visible main heading in the HTML and 10 to finding exactly one. Both checks fail for the same reason.</p>
              <p className="text-white"><strong className="text-emerald-300">First fix</strong> · Add “Bike repairs and tune-ups in Ottawa” as the page’s H1. Keep the logo as an image.</p>
              <p>Publish the change, wait five minutes and check again. Confirm both heading checks pass and the report shows the new text.</p>
            </div>
          </div>
          <a className={link + " mt-4 [@media(scripting:none)]:hidden"} href="#website">Check your own homepage ↑</a>
        </section>
        <section className="hero-reveal border-t border-white/10 py-12">
          <h2 className={heading} style={serif}>How the eight checks work</h2>
          <div className="mt-6 grid gap-6 leading-7 text-zinc-300 sm:grid-cols-2">
            <div>
              <h3 className="mb-2 font-medium text-white">Title and description · 50 points</h3>
              <p>Each earns 15 points if present and 10 for meeting Gridar’s length guide. We use 30 to 65 characters for titles and 70 to 160 for descriptions. Google can shorten or rewrite what searchers see.</p>
              <div className="flex flex-wrap gap-x-4 text-sm">
                <a className={link} href="https://developers.google.com/search/docs/appearance/title-link">Google’s title guidance</a>
                <a className={link} href="https://developers.google.com/search/docs/appearance/snippet">Google’s snippet guidance</a>
              </div>
            </div>
            <div>
              <h3 className="mb-2 font-medium text-white">Headings and markup · 50 points</h3>
              <p>We check for an H1 with text (15), exactly one H1 (10), an H2 with text (10) and a JSON-LD marker (15). That marker alone cannot tell you whether the data is valid or eligible for rich results.</p>
              <a className={link + " text-sm"} href="https://search.google.com/test/rich-results">Check eligibility with Google</a>
            </div>
          </div>
          <p className="mt-5 max-w-3xl leading-7 text-zinc-300">The checker reads the initial HTML at the root of your public domain over HTTPS. It may miss text added by JavaScript. It does not measure page speed, backlinks or indexing. A missing signal is a prompt to investigate.</p>
        </section>
        <section className="hero-reveal border-t border-white/10 pt-10">
          <h2 className={heading} style={serif}>Did the fix help Canadian searchers?</h2>
          <p className="mt-4 max-w-3xl leading-7 text-zinc-300">In Search Console, filter by Canada and the homepage URL. Compare clicks and impressions over two equal periods after Google revisits the page. If you publish in both languages, check the queries for each version separately.</p>
          <div className="mt-3 flex flex-wrap gap-x-6">
            <a className={link} href="/en/seo">Write your first page title and description</a>
            <a className={link} href="/en/tools">Choose a free SEO tool for Canada</a>
            <a className={link} href="/tools/google-rank-checker-canada">Check your Google rank in Canada</a>
            <a className={link} href="/tools/keyword-rank-tracker">Compare keyword positions and clicks</a>
            <a className={link} href="/canadian-seo">Explore 48 French and English searches</a>
          </div>
        </section>
      </div>
    </main>
  </div>;
}
