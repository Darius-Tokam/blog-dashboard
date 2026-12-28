"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Download, LoaderCircle } from "lucide-react";
import { checkedHost } from "@/lib/homepage-check";
import { markets, marketLabel, rankNote, rankSample } from "@/lib/canada-rank";
import { ToolImageHero } from "./ToolImageHero";

const field = "mt-1.5 block h-12 w-full min-w-0 rounded-lg border border-zinc-600 bg-zinc-900 px-3 text-base text-white placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-emerald-300";
const action = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 active:scale-[.97] motion-safe:transition";
type Sample = NonNullable<ReturnType<typeof rankSample>>;

function Snapshot({ result }: { result: Sample }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }, [result]);
  return <section aria-labelledby="snapshot" className="mx-auto max-w-5xl px-4 pt-10 md:px-8 [overflow-wrap:anywhere]">
    <h2 ref={heading} tabIndex={-1} id="snapshot" className="scroll-mt-8 text-2xl font-semibold outline-none md:text-4xl">
      {result.checked_domain}{result.found ? " ranked #" + result.position : " was absent from this sample"}
    </h2>
    <p className="mt-3 text-lg text-emerald-300">“{result.keyword}” · {marketLabel(result.city)} · English</p>
    <p className="mt-1 text-sm text-zinc-300">{result.total_results} organic results checked · <time dateTime={result.checked_at}>
      {new Date(result.checked_at).toLocaleString("en-CA", { dateStyle: "medium", timeStyle: "short" })}</time> (your time)</p>
    <div className="hero-reveal mt-6 grid gap-6 rounded-2xl border border-white/10 bg-zinc-900 p-5 md:grid-cols-2 md:p-8">
      <div className="min-w-0">
        {result.found ? <>
          <h3 className="font-medium">Highest matching page</h3>
          <p className="mt-2 text-emerald-200">{result.matched_url}</p>
          <p className="mt-3 leading-7 text-zinc-300">Is this the page you wanted to rank? Filter Search Console by this page and query to see whether people clicked through.</p>
        </> : <>
          <h3 className="font-medium">Where to check next</h3>
          <p className="mt-2 leading-7 text-zinc-300">Your page could appear further down. Check the exact domain, including any subdomain. In Search Console, filter by Canada and the query, then open Pages to see which URLs received impressions.</p>
        </>}
        <a className={action + " mt-5 border border-white/25 hover:bg-white/10"} download="gridar-rank-canada.txt"
          href={"data:text/plain;charset=utf-8," + encodeURIComponent(rankNote(result))}>
          <Download size={17} aria-hidden="true" />Save this snapshot
        </a>
      </div>
      <div className="min-w-0">
        <h3 className="font-medium">Results in positions 1 to 3</h3>
        {result.top3.length === 0 && <p className="mt-2">No top three positions were returned.</p>}
        <ol className="mt-2 divide-y divide-white/10">{result.top3.map(row =>
          <li key={row.position} className="py-3">
            <span className="font-semibold text-emerald-300">#{row.position} </span>{row.domain}
            <p className="mt-1 text-sm leading-6 text-zinc-300">{row.title || row.url}</p>
          </li>)}</ol>
      </div>
    </div>
  </section>;
}

export function CanadaRank() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sample, setSample] = useState<Sample | null>(null);
  const lock = useRef(false);
  const active = useRef<AbortController | null>(null);
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = "en-CA";
    return () => { root.lang = previous; active.current?.abort(); };
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    const form = new FormData(event.currentTarget);
    const url = checkedHost(String(form.get("domain") || ""));
    const keyword = String(form.get("keyword") || "").trim();
    const city = String(form.get("market"));
    setSample(null);
    if (!url) return setError("Enter a domain such as example.ca without a page path.");
    if (!keyword) return setError("Enter the words a customer would search for.");
    lock.current = true;
    const controller = new AbortController();
    active.current = controller;
    const deadline = setTimeout(() => controller.abort(), 25000);
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/public/position-check/", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, keyword, city, language: "en" }), signal: controller.signal,
      });
      if (response.status === 429) return setError("You’ve reached the check limit. Try again in a minute.");
      if (!response.ok) throw new Error();
      const result = rankSample(await response.json(), url, keyword, city);
      if (!result) throw new Error();
      setSample(result);
    } catch {
      setError("We couldn’t verify this search. Try again in a few minutes.");
    } finally {
      clearTimeout(deadline);
      active.current = null;
      setBusy(false);
      lock.current = false;
    }
  }
  return <>
    <ToolImageHero imageSrc="/hero-canirank.webp" title="Free Google rank checker for Canada"
      subtitle="See which page ranks for your keyword and who holds the top spots. Check English results across Canada or pick a city. No sign-up.">
      <form onSubmit={submit} noValidate method="post" className="rounded-2xl border border-white/15 bg-zinc-950/90 p-4 text-left text-sm text-zinc-200 md:p-5">
        <fieldset disabled={busy} className="grid min-w-0 gap-4 sm:grid-cols-2 [@media(scripting:none)]:hidden">
          <label className="min-w-0">Website domain
            <input name="domain" required autoCapitalize="none" inputMode="url" autoComplete="off" spellCheck={false} maxLength={253} className={field} placeholder="example.ca" />
          </label>
          <label className="min-w-0">Search location
            <select name="market" className={field}>{markets.map(m => <option key={m} value={m}>{marketLabel(m)}</option>)}</select>
          </label>
          <label className="min-w-0 sm:col-span-2">Keyword or phrase
            <input name="keyword" required maxLength={200} autoComplete="off" className={field} placeholder="bike repair near me" />
          </label>
          <button type="submit" aria-busy={busy} className={action + " w-full bg-emerald-300 text-zinc-950 hover:bg-emerald-200 disabled:opacity-80 sm:col-span-2"}>
            {busy ? <><LoaderCircle className="motion-safe:animate-spin" size={18} aria-hidden="true" />Checking results…</>
              : <>Check my rank <ArrowRight size={18} aria-hidden="true" /></>}
          </button>
        </fieldset>
        {error && <p role="alert" className="mt-3 text-rose-300">{error}</p>}
        <noscript><p>Enable JavaScript for a live search or use the example and instructions below.</p></noscript>
        <p className="mt-3 text-center text-xs leading-5 text-zinc-300">Organic web results only. Excludes ads and Maps. Results may be reused for 10 minutes.</p>
      </form>
      <a className={action + " mt-2 text-emerald-300 hover:underline"} href="#example">See a sample result</a>
    </ToolImageHero>
    {sample && <Snapshot result={sample} />}
  </>;
}
