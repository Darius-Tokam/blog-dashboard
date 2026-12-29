import type { Metadata } from "next";
import { GridarMark } from "@/components/GridarMark";
import { SeoCompetitors } from "@/components/tools/SeoCompetitors";
import { searchExample } from "@/lib/seo-competitors";

const url = "https://www.gridar.app/tools/seo-competitor-analysis";
const title = "Free SEO Competitor Analysis for Canada | Gridar";
const description = "Find websites that rank for several of your Canadian keywords. Paste Google results or open Gridar snapshots to compare top pages and save a free report.";
const link = "inline-flex min-h-11 items-center gap-2 rounded text-emerald-300 hover:underline focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-[.97] motion-safe:transition";
const heading = "text-balance text-3xl font-medium tracking-tight text-white md:text-4xl";
const serif = { fontFamily: "var(--font-fraunces), Georgia, serif" };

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
        <a className={link + " text-sm"} href="/en/tools">All SEO tools</a>
      </nav>
    </header>
    <main lang="en-CA" className="[&>section:first-child]:py-10 [&_.tool-hero-action]:mt-8">
      <SeoCompetitors />
      <div className="mx-auto max-w-5xl px-4 pb-16 md:px-8">
        <section className="hero-reveal py-10">
          <h2 style={serif} className={heading}>Where do I get the search results?</h2>
          <p className="mt-4 max-w-3xl leading-7 text-zinc-300">Choose 2 to 20 phrases your customers use for the same task. Keep the language, device and location consistent. For a Toronto repair shop, compare searches in Toronto. Use Canada for a nationwide service.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <article className="hero-reveal rounded-2xl border border-white/10 bg-zinc-900 p-5 md:p-7">
              <h3 className="font-semibold text-emerald-300">From Google</h3>
              <p className="mt-3 leading-7 text-zinc-300">Skip ads, maps and AI answers. Copy the first three organic web addresses in order. In a spreadsheet, put the phrase in column A and the addresses in B, C and D. Paste the rows without headers. Domains work too, but full paths show which pages rank.</p>
            </article>
            <article className="hero-reveal rounded-2xl border border-white/10 bg-zinc-900 p-5 md:p-7">
              <h3 className="font-semibold text-emerald-300">From Gridar</h3>
              <p className="mt-3 leading-7 text-zinc-300">Run one English ranking check per phrase and choose “Save this snapshot” each time. Open the .txt files together here. Use the same location and keep the checks within seven days of each other.</p>
              <a href="/tools/google-rank-checker-canada" className={link + " mt-2"}>Check a Google ranking</a>
            </article>
          </div>
        </section>
        <section id="example" className="hero-reveal scroll-mt-6 border-t border-white/10 py-10">
          <p className="mb-3 text-sm text-emerald-300">Canada · English Google results · December 28, 2026</p>
          <h2 style={serif} className={heading}>Three searches, two sites in common</h2>
          <p className="mt-4 max-w-3xl leading-7 text-zinc-300">We checked three ways to ask for an SEO checker in Canada. The same two sites appeared in the top three every time, even when the order changed.</p>
          <div className="my-6 grid gap-3 md:grid-cols-3">
            {searchExample.split("\n").map(line => {
              const [phrase,...pages]=line.split(" | ");
              return <article key={phrase} className="hero-reveal min-w-0 rounded-xl border border-white/10 bg-zinc-900 p-5">
                <h3 className="font-medium text-emerald-300">“{phrase}”</h3>
                <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-zinc-300 [overflow-wrap:anywhere]">
                  {pages.map(page => <li key={page}>{page}</li>)}
                </ol>
              </article>;
            })}
          </div>
          <p className="max-w-3xl leading-7 text-zinc-300">Seobility ranked first twice with the same checker page. SEO Site Checkup ranked first once with its homepage. If your own site has a page for each wording, check in Search Console which one already attracts clicks before writing a fourth. Three searches cannot explain why Google chose these pages.</p>
          <a className={link + " mt-3"} href="/tools/keyword-rank-tracker">Compare your Search Console exports</a>
        </section>
        <section className="hero-reveal border-t border-white/10 pt-9">
          <h2 style={serif} className={heading}>How to choose a competitor to study</h2>
          <p className="mt-4 max-w-3xl leading-7 text-zinc-300">We count each website once per phrase, keeping its best position. The most frequent sites appear first. Ties go by first-place finishes, then alphabetically. We group www with the main domain and keep other subdomains separate. We omit URL parameters and fragments.</p>
          <p className="mt-4 max-w-3xl leading-7 text-zinc-300">A directory can compete for the same search without selling your service. Pick a page serving the same buyer. Compare what you can do on each page, how soon you see a price, and which question is still unanswered. This is a sample of the results you provide. It cannot measure traffic or estimate market share.</p>
          <a className={link + " mt-3"} href="/canadian-seo">See why the search language matters in Canada</a>
        </section>
      </div>
    </main>
  </div>;
}
