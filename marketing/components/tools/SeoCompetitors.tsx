"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download, FileUp, LoaderCircle } from "lucide-react";
import { markets, marketLabel } from "@/lib/canada-rank";
import { compareSearches, parseChecks, searchExample } from "@/lib/seo-competitors";
import { ToolImageHero } from "./ToolImageHero";

const action = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 focus-visible:ring-emerald-300 active:scale-[.97] motion-safe:transition disabled:opacity-60";
const secondary = action + " border border-white/25 text-white hover:bg-white/10";
type Result = ReturnType<typeof compareSearches> & { label: string };

function Results({ result, edit }: { result: Result; edit: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }, [result]);
  const recurring = result.sites.filter(s => s.hits.length > 1);
  const summary = recurring.length === 0 ? "No website appeared twice"
    : recurring.length === 1 ? "One website appeared more than once"
    : recurring.length + " websites appeared more than once";
  const note = ["Gridar | SEO competitor analysis", result.label, summary + " across " + result.count + " searches",
    ...result.sites.flatMap(s => ["", s.host + " | " + s.hits.length + " of " + result.count + " searches",
      ...s.hits.map(h => "#" + h.position + " | " + h.keyword + " | " + h.page)])].join("\n");
  return <section aria-labelledby="overlap" className="mx-auto max-w-5xl px-4 pb-10 md:px-8 [overflow-wrap:anywhere]">
    <p className="text-sm text-emerald-300">{result.label}</p>
    <h2 tabIndex={-1} id="overlap" ref={heading} className="mt-2 scroll-mt-14 text-balance text-3xl font-medium tracking-tight outline-none md:text-4xl">{summary}</h2>
    <p className="mt-3 text-zinc-300">{result.count} searches · {result.sites.length} websites in the top three</p>
    <p className="mt-4 max-w-2xl leading-7 text-zinc-300">{recurring.length
      ? "Start with a site that serves your customers. Check whether the same page ranks for different searches. Compare the questions it answers with the ones your customers ask."
      : "Check whether your terms describe the same task and location. If they do, compare the top page for each phrase separately."}</p>
    <div className="my-5 flex flex-wrap gap-3">
      <button type="button" onClick={edit} className={secondary}>Edit searches</button>
      <a className={action + " bg-emerald-300 text-zinc-950 hover:bg-emerald-200"} download="gridar-competitors.txt"
        href={"data:text/plain;charset=utf-8," + encodeURIComponent(note)}>
        <Download size={16} aria-hidden />Save report
      </a>
    </div>
    <div className="grid items-start gap-3 md:grid-cols-2">
      {result.sites.map(site =>
        <details key={site.host} open={site.hits.length > 1} className="hero-reveal min-w-0 rounded-xl border border-white/15 bg-zinc-900">
          <summary className="cursor-pointer rounded-xl p-4 font-semibold text-white marker:text-emerald-300 motion-safe:transition hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-[.97]">
            {site.host}
            <span className="mt-1 block text-sm font-normal text-emerald-300">{site.hits.length} of {result.count} searches · Ranked first {site.firsts} {site.firsts === 1 ? "time" : "times"}</span>
          </summary>
          <ul className="px-4 pb-1">
            {site.hits.map(hit => <li key={hit.keyword} className="border-t border-white/10 py-3">
              <span className="mr-2 font-bold text-emerald-300">#{hit.position}</span>{hit.keyword}
              <p className="mt-1 text-sm text-zinc-400">{hit.page}</p>
            </li>)}
          </ul>
        </details>)}
    </div>
  </section>;
}

export function SeoCompetitors() {
  const [text,setText] = useState("");
  const [result,setResult] = useState<Result | null>(null);
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  const upload = useRef<HTMLInputElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const [label,setLabel] = useState("Your search results");
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = "en-CA";
    return () => { root.lang = previous; };
  }, []);
  function analyse(value: string, source: string) {
    setError("");
    try {
      setResult({ ...compareSearches(value), label: source });
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Check the format of your rows.");
      input.current?.focus();
    }
  }
  async function load(files: File[]) {
    if (!files.length) return;
    setError(""); setBusy(true); setResult(null);
    try {
      if (files.length < 2 || files.length > 20 || files.some(f => f.size > 32000 || !/\.txt$/i.test(f.name)))
        throw new Error("Select 2 to 20 Gridar .txt snapshots up to 32 KB each.");
      const notes = await Promise.all(files.map(f => f.text()));
      const parsed = parseChecks(notes,markets.map(marketLabel));
      const source = parsed.market + " · English · Imported snapshots";
      setText(parsed.text); setLabel(source);
      analyse(parsed.text,source);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read these files. Try entering the rows.");
    } finally {
      setBusy(false);
    }
  }
  return <>
    <ToolImageHero imageSrc="/hero-versus.webp" title="SEO competitor analysis for Canada"
      subtitle="Which sites keep showing up in Google’s top three? Compare two or more searches and see the exact pages behind each result.">
      <form method="post" onSubmit={e => { e.preventDefault(); analyse(text,label); }}
        className="rounded-2xl border border-white/15 bg-zinc-950/95 p-4 text-left text-sm text-zinc-200 md:p-5">
        <fieldset disabled={busy} className="min-w-0 [@media(scripting:none)]:hidden">
          <label htmlFor="searches" className="font-semibold text-white">Paste results from one location</label>
          <p className="mt-1 leading-6" id="format">One search per line. Separate the phrase and three websites with | or tabs, in ranking order.</p>
          <textarea id="searches" ref={input} rows={3} maxLength={50000} spellCheck={false} autoCapitalize="none"
            placeholder={"bike repair | shop.ca | bikes.ca | fix.ca\nbike tune up | bikes.ca | shop.ca | wheels.ca"}
            value={text} aria-describedby="format issues"
            className="mt-3 block w-full rounded-lg border border-zinc-600 bg-zinc-900 px-3 py-2 text-base leading-6 text-white placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-emerald-300"
            onChange={e => { setText(e.target.value); setError(""); setResult(null); setLabel("Your search results"); }} />
          <input hidden type="file" multiple accept=".txt,text/plain" ref={upload} aria-label="Gridar rank snapshots"
            onChange={e => { const files=Array.from(e.target.files ?? []); e.target.value=""; void load(files); }} />
          <div id="issues" role="alert" className="mt-2 text-amber-200">{error}</div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <button type="submit" className={action + " bg-emerald-300 text-zinc-950 hover:bg-emerald-200"}>Compare sites <ArrowRight size={16} aria-hidden /></button>
            <button type="button" className={secondary} onClick={() => upload.current?.click()}>
              {busy ? <LoaderCircle aria-hidden className="size-4 motion-safe:animate-spin"/> : <FileUp size={16} aria-hidden />}
              {busy ? "Reading files…" : "Open Gridar files"}
            </button>
          </div>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-3">
            {text ? <button type="button" className={action + " !px-1 text-emerald-300 hover:underline"}
              onClick={() => { setText(""); setLabel("Your search results"); setResult(null); setError(""); input.current?.focus(); }}>Clear rows</button>
            : <button type="button" onClick={() => { const source="Example · Canada · English · Dec 28, 2026"; setText(searchExample); setLabel(source); analyse(searchExample,source); }}
              className={action + " !px-1 text-emerald-300 hover:underline"}>Try a Canadian example</button>}
            <span className="text-xs text-zinc-400">Your data stays in this browser.</span>
          </div>
        </fieldset>
        <noscript>Enable JavaScript to compare your own results. You can still <a className="text-emerald-300 underline" href="#example">read the Canadian example</a>.</noscript>
      </form>
    </ToolImageHero>
    {result && <Results result={result} edit={() => input.current?.focus()} />}
  </>;
}
