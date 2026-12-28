import type { Metadata } from "next";
import { ArrowUpRight, MapPin, MousePointerClick, Phone } from "lucide-react";
import { GridarMark } from "@/components/GridarMark";
import { LocalComparison } from "@/components/LocalComparison";
import { localGuide } from "@/lib/local-seo";

const url = "https://www.gridar.app/tools/local-seo";
const title = "Free Local SEO Tools for Canada | Gridar";
const description = "Compare Google Business Profile clicks, website traffic and enquiries for one Canadian location. See what to check next and download the changes as a CSV.";
const link = "inline-flex min-h-11 items-center gap-2 rounded-md py-2 font-medium text-emerald-300 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-[.97] motion-safe:transition";
const serif = { fontFamily: "var(--font-fraunces), Georgia, serif" };

export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { type: "website", title, description, siteName: "Gridar", locale: "en_CA", url },
  twitter: { card: "summary_large_image", title, description },
};

const checks = [
  { icon: Phone, title: "Did people try to reach us?", href: "https://support.google.com/business/answer/9918094?hl=en",
    action: "Find your profile numbers", body: "Open Performance on the Google Business Profile for one location. Copy Calls and Website clicks for each period. Calls count taps on a button. Your phone log tells you how many people got through. Profile data can include Google Ads." },
  { icon: MousePointerClick, title: "Did our local page get clicks?", href: "/tools/keyword-rank-tracker",
    action: "Compare two query exports", body: "In Search Console, choose Web, filter by Canada and select the exact page for this location. Record total clicks for each period. Keep profile and Web counts separate because the same visitor can appear in both." },
  { icon: MapPin, title: "Which page ranks in our city?", href: "/tools/google-rank-checker-canada",
    action: "Check a city ranking", body: "Try a service phrase such as “bike repair Ottawa” in the English rank checker. Pick Ottawa and record the page and date. The result covers organic website listings. A customer looking at Maps two blocks away may see different businesses." },
];

export default function Page() {
  return <div lang="en-CA">
    <header className="border-b border-white/10">
      <nav aria-label="Navigation" className="mx-auto flex min-h-[68px] max-w-6xl items-center justify-between gap-3 px-4 md:px-6">
        <a href="/" aria-label="Gridar home (French)" className={link + " text-lg font-bold text-white"}>
          <GridarMark size={32} className="size-7" />Gridar
        </a>
        <a className={link + " text-sm"} href="/en/tools">All free SEO tools</a>
      </nav>
    </header>
    <main lang="en-CA" className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
      <section className="grid items-start gap-4 py-6 md:gap-7 md:py-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
        <div className="lg:pt-10">
          <h1 style={serif} className="text-balance text-[clamp(2.15rem,11vw,3.75rem)] font-medium leading-[1.04] tracking-tight text-white lg:text-[clamp(3rem,5vw,3.75rem)]">
            <span className="tool-hero-word inline-block">Free local SEO tools</span>{" "}
            <span className="tool-hero-word inline-block text-emerald-300 [animation-delay:.12s]">for Canada</span>
          </h1>
          <p className="tool-hero-subtitle mt-4 max-w-lg leading-7 text-zinc-300 md:text-lg md:leading-8">
            More people tapped Call on Google. Did your team hear from more customers? Compare two weeks or two months and see what to check next.
          </p>
          <a className={link + " tool-hero-action md:mt-3"} href="#sources">Where to find the numbers <ArrowUpRight size={17} aria-hidden /></a>
        </div>
        <div className="hero-reveal min-w-0">
          <LocalComparison language="en" />
          <noscript><p className="mb-4 text-sm text-zinc-300">The calculator needs JavaScript. Follow the example below with your own counts.</p></noscript>
        </div>
      </section>
      <section className="hero-reveal rounded-3xl border border-white/10 bg-white/[.03] p-5 sm:p-8">
        <p className="text-sm font-medium text-emerald-300">Fictional example · Ottawa bike shop</p>
        <h2 style={serif} className="mt-3 text-balance text-3xl font-medium tracking-tight text-white md:text-4xl">Five more taps, three fewer enquiries</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-10">
          <dl className="divide-y divide-white/10">
            {[["Call button clicks", "20 to 25", "+25%"], ["Profile website clicks", "30 to 27", "−10%"], ["Web clicks", "0 to 4", "+4"], ["Enquiries", "10 to 7", "−30%"]].map(([name, counts, delta]) =>
              <div key={name} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <dt className="text-zinc-300">{name}</dt>
                <dd className="flex gap-3 font-medium tabular-nums">{counts}<span className="w-14 text-right text-emerald-300">{delta}</span></dd>
              </div>)}
          </dl>
          <div className="space-y-3 leading-7 text-zinc-300">
            <p>The shop compares two four-week periods. It counts each new repair request once, even if the customer calls twice. The owner checks for missed calls during opening hours before changing the listing.</p>
            <p>Subtract the earlier count from the later count. Divide by the earlier count and multiply by 100 for a percentage. When the earlier count is zero, use the difference alone.</p>
          </div>
        </div>
      </section>
      <section id="sources" className="scroll-mt-8 pt-12">
        <h2 style={serif} className="hero-reveal text-balance text-3xl font-medium tracking-tight text-white md:text-4xl">Which local SEO tool do you need?</h2>
        <p className="mt-4 max-w-3xl leading-7 text-zinc-300">Use your own call log, booking system or inbox to count enquiries. Keep the dates, weekdays and definition of a new enquiry consistent. For a bilingual business, check English and French searches separately.</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {checks.map(({ title, icon: Icon, body, href, action }) =>
            <article key={href} className="hero-reveal flex flex-col rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:p-6">
              <Icon size={21} aria-hidden className="text-emerald-300" />
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mb-4 mt-3 leading-7 text-zinc-300">{body}</p>
              <a className={link + " mt-auto self-start"} href={href}>{action}<ArrowUpRight size={17} className="shrink-0" aria-hidden /></a>
            </article>)}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6">
          <a className={link} href="https://support.google.com/business/answer/7091?hl=en">How Google ranks local results</a>
          <a className={link} href="/canadian-seo">See 48 Canadian search examples</a>
          <a className={link} lang="fr-CA" href={"/blog/" + localGuide}>Guide du SEO local au Québec</a>
        </div>
      </section>
    </main>
  </div>;
}
