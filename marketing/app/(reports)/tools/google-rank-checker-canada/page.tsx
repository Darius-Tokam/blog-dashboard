import type { Metadata } from "next";
import { Globe2 } from "lucide-react";
import { GridarMark } from "@/components/GridarMark";
import { CanadaRank } from "@/components/tools/CanadaRank";

const base = "https://www.gridar.app";
const url = base + "/tools/google-rank-checker-canada";
const french = "/suivi-position-google-canada";
const title = "Free Google Rank Checker for Canada | Gridar";
const description = "Check your Google keyword ranking in English across Canada or in one of 16 cities. See the ranking page, the top organic results and save a dated snapshot.";
const link = "inline-flex min-h-11 items-center gap-2 rounded text-emerald-300 hover:underline focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-[.97] motion-safe:transition";
const heading = "text-balance text-3xl font-medium tracking-tight text-white md:text-4xl";
const serif = {fontFamily: "var(--font-fraunces), Georgia, serif"};

export const metadata: Metadata = {
  title: {absolute: title}, description,
  alternates: {canonical: url, languages: {"en-CA": url, "fr-CA": base + french}},
  openGraph: {type: "website", title, description, siteName: "Gridar", locale: "en_CA", url},
  twitter: {card: "summary_large_image", title, description},
};

export default function Page() {
  return <div lang="en-CA">
    <header className="border-b border-white/10">
      <nav aria-label="Navigation" className="mx-auto flex min-h-[68px] max-w-6xl items-center justify-between gap-2 px-4 md:px-6">
        <a href="/" aria-label="Gridar home (French)" className={link + " text-lg font-bold text-white"}>
          <GridarMark size={32} className="size-7" />Gridar
        </a>
        <a href={french} lang="fr-CA" hrefLang="fr-CA" className={link + " text-sm"}>
          <Globe2 size={16} aria-hidden="true" />Français
        </a>
      </nav>
    </header>
    <main lang="en-CA" className="[&>section:first-child]:py-10 [&_.tool-hero-action]:mt-8">
      <CanadaRank />
      <div className="mx-auto max-w-5xl px-4 pb-16 md:px-8">
        <section id="example" className="hero-reveal py-12">
          <p className="mb-3 text-sm text-emerald-300">Worked example · Fictional bike shop</p>
          <h2 className={heading} style={serif}>Your repair page ranks in Ottawa. What happens in Toronto?</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <article className="hero-reveal rounded-2xl border border-white/10 bg-zinc-900 p-5 md:p-7">
              <h3 className="text-lg font-medium text-emerald-300">Ottawa · #3 for “bike repair”</h3>
              <p className="mt-3 leading-7 text-zinc-300">The shop’s repair page appears third among eight results. Before changing the page, check how many visitors booked a repair.</p>
            </article>
            <article className="hero-reveal rounded-2xl border border-white/10 bg-zinc-900 p-5 md:p-7">
              <h3 className="text-lg font-medium text-emerald-300">Toronto · Absent from nine results</h3>
              <p className="mt-3 leading-7 text-zinc-300">The shop only serves Ottawa. A lower position in Toronto matters little to its customers. Keep Ottawa as the location for the next check.</p>
            </article>
          </div>
        </section>
        <section className="hero-reveal border-t border-white/10 py-9">
          <h2 className={heading} style={serif}>Which search should you run?</h2>
          <p className="mt-4 max-w-3xl leading-7 text-zinc-300">If you ship nationwide, choose Canada to search without a city. This gives one Canadian sample. It does not average all provinces. If customers visit your shop, choose their city and use the words they would type. Keep the same phrase and location for each check.</p>
          <p className="mt-4 max-w-3xl leading-7 text-zinc-300">Gridar asks Serper for English Google web results. It matches the exact domain, treating www.example.ca and example.ca as the same site. Check blog.example.ca separately. A missing result alone cannot tell you whether Google indexed the page.</p>
          <a className={link + " mt-3"} href="/canadian-seo">See how 48 English and French searches differed in Canada</a>
        </section>
        <section className="hero-reveal border-t border-white/10 pt-9">
          <h2 className={heading} style={serif}>Did your position change over time?</h2>
          <p className="mt-4 max-w-3xl leading-7 text-zinc-300">Save the snapshot and repeat the check next week. For a longer view, open Performance in Google Search Console. Filter by Canada, select Web and export the Queries table for two equal periods. Compare clicks alongside average position.</p>
          <div className="mt-4 flex flex-wrap gap-x-6">
            <a href="/tools/seo-competitor-analysis" className={link}>Find competitors across saved snapshots</a>
            <a href="/tools/keyword-rank-tracker" className={link}>Compare two Search Console exports</a>
            <a href="/en/seo" className={link}>How search engines rank a page</a>
            <a href="/seo-checker" className={link}>Check your homepage SEO</a>
          </div>
        </section>
      </div>
    </main>
  </div>;
}
