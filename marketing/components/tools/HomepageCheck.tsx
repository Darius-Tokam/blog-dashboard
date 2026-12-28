"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowDown, ArrowRight, Check, CircleAlert, Download, LoaderCircle } from "lucide-react";
import { actionPlan, checkedHost, checkReport, type HomepageReport } from "@/lib/homepage-check";
import { ToolImageHero } from "./ToolImageHero";

const control = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 active:scale-[.97] motion-safe:transition";

function Findings({ report }: { report: HomepageReport }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }, [report]);
  const passed = report.checks.filter(c => c.passed).length;
  return (
    <section aria-labelledby="findings-heading" id="findings" className="mx-auto max-w-5xl px-4 py-10 md:px-8">
      <h2 ref={heading} tabIndex={-1} id="findings-heading" className="scroll-mt-10 break-words text-2xl font-semibold tracking-tight outline-none md:text-4xl">
        Homepage report for {report.domain}
      </h2>
      <p className="my-3 text-sm text-zinc-400">Checked {report.date.toLocaleString("en-CA", {dateStyle: "medium", timeStyle: "short"})} in your time zone</p>
      <div className="hero-reveal mt-6 grid items-center gap-6 rounded-2xl border border-white/15 bg-zinc-900 p-5 sm:grid-cols-[13rem_1fr] md:p-8">
        <div>
          <p className="font-medium">On-page SEO score</p>
          <p className="my-2 text-5xl font-semibold tabular-nums text-emerald-300">{report.score}<span className="text-xl text-zinc-400">/100</span></p>
          <p className="text-sm text-zinc-300">{passed} of 8 checks passed</p>
        </div>
        <div>
          <h3 className="text-lg font-medium">{report.next ? "Review first" : "Next step"}</h3>
          <p id="first-action" className="mt-2 leading-7 text-zinc-200">{report.next?.advice ?? "Compare your clicks and impressions in Search Console. Look for pages with many impressions and few visits."}</p>
          <p className="mt-2 text-sm leading-6 text-zinc-400">This score covers the HTML we received. It cannot predict your Google position.</p>
        </div>
      </div>
      <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
        <div className="min-w-0">
          <h3 className="text-xl font-medium">What we found</h3>
          <dl className="mt-4 space-y-4">
            {report.fields.map(([label,text]) => <div key={label}>
              <dt className="text-sm text-zinc-400">{label}</dt>
              <dd className="mt-1 leading-6 [overflow-wrap:anywhere]" dir="auto">{text || "Not detected"}</dd>
            </div>)}
          </dl>
        </div>
        <div>
          <h3 className="text-xl font-medium">All eight checks</h3>
          <ul className="mt-2 divide-y divide-white/10">
            {report.checks.map(c => <li key={c.key} className="py-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-medium">{c.label}</span>
                {c.passed ? <span className="inline-flex items-center gap-1.5 text-emerald-300"><Check size={16} aria-hidden="true"/>Pass</span>
                  : <span className="inline-flex items-center gap-1.5 text-amber-200"><CircleAlert size={16} aria-hidden="true"/>Review</span>}
              </div>
              {!c.passed && <p className="mt-2 text-sm leading-6 text-zinc-300">{c.advice}</p>}
            </li>)}
          </ul>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a className={control + " bg-emerald-300 text-zinc-950 hover:bg-emerald-200"} download={"gridar-" + report.domain + ".txt"}
          href={"data:text/plain;charset=utf-8," + encodeURIComponent(actionPlan(report))}>
          <Download size={16} aria-hidden="true" />Save report (.txt)
        </a>
        <a className={control + " text-emerald-300 hover:underline"} href="#website">Check another site</a>
      </div>
      <p className="mt-4 text-sm leading-6 text-zinc-400">After publishing changes, allow five minutes for cached results to expire.</p>
    </section>
  );
}

export function HomepageCheck() {
  const [value,setValue] = useState("");
  const [error,setError] = useState("");
  const [report,setReport] = useState<HomepageReport | null>(null);
  const [loading,setLoading] = useState(false);
  const active = useRef<AbortController | null>(null);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = "en-CA";
    return () => { root.lang = previous; active.current?.abort(); };
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (active.current) return;
    const domain = checkedHost(value);
    setReport(null);
    if (!domain) {
      setError("Enter a domain like example.ca. Remove page paths, spaces and query strings.");
      field.current?.focus();
      return;
    }
    const request = new AbortController();
    active.current = request;
    const timer = setTimeout(() => request.abort(), 22000);
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/public/homepage-check/", {
        method: "POST", body: JSON.stringify({domain}), headers: {"Content-Type": "application/json"},
        credentials: "omit", signal: request.signal,
      });
      if (!response.ok) {
        setError(response.status === 429 ? "Too many checks. Wait one minute before trying again."
          : response.status === 422 ? "We couldn’t read this homepage. Check that the public site opens over HTTPS and try again."
          : response.status === 400 ? "Check the domain spelling and try again."
          : "The checker is unavailable. Please try again later.");
        return;
      }
      setReport(checkReport(await response.json(),domain));
    } catch {
      setError(request.signal.aborted ? "The check timed out. Try again in a moment." : "We couldn’t get a complete report. Try again in a moment.");
    } finally {
      clearTimeout(timer);
      active.current = null;
      setLoading(false);
    }
  }

  return <>
    <ToolImageHero imageSrc="/hero-audit.webp" title="Free SEO checker for your homepage"
      subtitle="Find the first thing to fix on your homepage. Check eight on-page signals, read the text we found and save your action plan.">
      <form className="rounded-2xl border border-white/15 bg-zinc-950/90 p-4 text-left [@media(scripting:none)]:[&>*:not(noscript)]:hidden" onSubmit={submit} noValidate>
        <label className="mb-2 block text-sm font-medium" htmlFor="website">Website domain</label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input type="text" inputMode="url" spellCheck={false} autoCapitalize="none" id="website" ref={field} autoComplete="url"
            aria-describedby={error ? "scope problem" : "scope"} aria-invalid={!!error} required maxLength={270}
            className="min-h-12 min-w-0 flex-1 scroll-mt-24 rounded-lg border border-white/20 bg-white/5 px-3 text-base text-white outline-none placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-emerald-300"
            placeholder="example.ca" value={value} disabled={loading}
            onChange={e=>{setValue(e.target.value); setError(""); setReport(null);}} />
          <button className={control + " cursor-pointer bg-emerald-300 text-zinc-950 hover:bg-emerald-200 disabled:cursor-wait disabled:opacity-80"} disabled={loading} type="submit">
            {loading ? <><LoaderCircle aria-hidden="true" size={17} className="motion-safe:animate-spin"/>Checking…</>
              : <>Check my site<ArrowRight size={17} aria-hidden="true" /></>}
          </button>
        </div>
        <p id="scope" className="mt-3 text-sm leading-5 text-zinc-300">Public HTTPS homepage only. No account or email needed.</p>
        {loading && <p role="status" className="mt-3 text-sm text-emerald-300">Reading the homepage HTML…</p>}
        {error && <p id="problem" role="alert" className="mt-3 text-sm text-amber-200">{error}</p>}
        <noscript><p className="mt-3 text-sm">Enable JavaScript to check a domain. You can still use the worked example below.</p></noscript>
      </form>
      <a className={control + " mt-3 text-emerald-300 hover:underline"} href={report ? "#findings" : "#example"}>
        {report ? "View your report" : "See a sample report"} <ArrowDown aria-hidden="true" size={16}/>
      </a>
    </ToolImageHero>
    {report && <Findings report={report} />}
  </>;
}
