import type { Metadata } from "next";
import { GridarMark } from "@/components/GridarMark";
import { SeoReturn } from "@/components/tools/SeoReturn";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const url = "https://www.gridar.app/tools/seo-roi-canada";
const title = "Free SEO ROI Calculator in CAD | Gridar";
const description = "Calculate your SEO return in Canadian dollars after variable costs. See how many extra sales cover your SEO spend and save the result without signing up.";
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
    <main lang="en-CA" className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
      <section className="grid items-start gap-5 py-6 md:gap-8 md:py-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
        <div className="lg:pt-10">
          <p className="hero-reveal mb-3 text-sm font-medium text-emerald-300">Canada · Free calculator</p>
          <h1 style={serif} className="text-balance text-[clamp(2.2rem,10vw,3.75rem)] font-medium leading-[1.05] tracking-tight text-white">
            <span className="tool-hero-word inline-block">SEO ROI</span>{" "}
            <span className="tool-hero-word inline-block text-emerald-300 [animation-delay:.12s]">calculator</span>
          </h1>
          <p className="tool-hero-subtitle mt-4 max-w-lg leading-7 text-zinc-300 md:text-lg md:leading-8">
            How many extra sales would pay for your SEO work? Count the money each order brings in after the cost of filling it. Use Canadian dollars throughout.
          </p>
          <a className={link + " tool-hero-action mt-2"} href="#example">See the six-month example <ArrowDown size={16} aria-hidden /></a>
          <p className="hero-reveal mt-2 text-sm leading-6 text-zinc-400">No account needed. Your numbers stay in this browser.</p>
          <noscript><p className="mt-4 text-amber-200">Use the example below to work it out by hand. Enable JavaScript for live calculations.</p></noscript>
        </div>
        <SeoReturn />
      </section>
      <section id="example" className="hero-reveal scroll-mt-6 rounded-3xl border border-white/10 bg-white/[.03] p-5 sm:p-8">
        <p className="mb-3 text-sm font-medium text-emerald-300">Fictional example · Montréal · Six months</p>
        <h2 style={serif} className={heading}>When does a $7,800 SEO quote pay for itself?</h2>
        <p className="mt-4 max-w-3xl leading-7 text-zinc-300">
          A shop pays $600 to get started and $1,200 a month for six months. It keeps $300 of each $500 sale after $200 in product and delivery costs.
          Divide $7,800 by $300 and round up to a whole sale. The shop needs 26 extra sales to cover the quote.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            ["25 sales", "$300 short", "$7,500 after variable costs"],
            ["26 sales", "Break-even", "$7,800 after variable costs"],
            ["30 sales", "$1,200 ahead", "$9,000 after variable costs"],
          ].map(([label, value, detail]) => <article key={label} className="hero-reveal rounded-2xl border border-white/10 bg-zinc-950/70 p-4 md:p-6">
            <h3 className="font-medium text-zinc-200">{label}</h3>
            <p className="mt-2 text-2xl font-medium tracking-tight text-emerald-300">{value}</p>
            <p className="mt-2 text-sm leading-6 text-zinc-400">{detail}</p>
          </article>)}
        </div>
        <p className="mt-6 max-w-3xl leading-7 text-zinc-300">
          At 30 extra sales the shop earns $15,000 in additional revenue. Subtract $6,000 for the orders and $7,800 for SEO.
          The remaining $1,200 divided by $7,800 gives a 15.4% return.
        </p>
        <a className={link + " mt-3"} href="/tools/seo-services-canada">Compare the original quotes in CAD <ArrowUpRight size={16} aria-hidden /></a>
      </section>
      <section className="hero-reveal pt-12">
        <h2 style={serif} className={heading}>How to calculate SEO ROI</h2>
        <p className="mt-5 border-l-2 border-emerald-300 pl-4 font-medium leading-7 text-white">
          SEO ROI (%) = (extra sales × contribution per sale − SEO spend) ÷ SEO spend × 100
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-10">
          <article className="hero-reveal">
            <h3 className="text-xl font-medium">Which sales count?</h3>
            <p className="mt-3 leading-7 text-zinc-300">
              Use completed orders you can reasonably attribute to the SEO work. Compare the same season and check for price changes or promotions.
              If bookings held at two even as Google clicks rose, enter zero extra sales unless you have other evidence.
            </p>
            <a className={link + " mt-2"} href="/en/seo">See the bookings example <ArrowUpRight size={16} aria-hidden /></a>
          </article>
          <article className="hero-reveal">
            <h3 className="text-xl font-medium">Which costs count?</h3>
            <p className="mt-3 leading-7 text-zinc-300">
              Subtract variable costs from your average sale to find its contribution. Include agency fees, software and any extra labour for SEO in the budget once.
              The estimate excludes unrelated overhead and later sales. It cannot predict search rankings or prove what caused an order.
            </p>
            <a className={link + " mt-2"} href="https://www.bdc.ca/en/articles-tools/entrepreneur-toolkit/templates-business-guides/glossary/break-even-point">How BDC explains break-even <ArrowUpRight size={16} aria-hidden /></a>
          </article>
        </div>
      </section>
    </main>
  </div>;
}
