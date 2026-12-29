"use client";

import { useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import { cents, seoReturn } from "@/lib/seo-budget";

const money = new Intl.NumberFormat("en-CA", {
  currency: "CAD", style: "currency", minimumFractionDigits: 0, maximumFractionDigits: 2,
});
const count = new Intl.NumberFormat("en-CA");
const cad = (value: number) => money.format(value / 100);
const percent = new Intl.NumberFormat("en-CA", { style: "percent", maximumFractionDigits: 1 });
const action = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold active:scale-[.97] motion-safe:transition focus-visible:ring-2 focus-visible:ring-emerald-300";
const labels = ["SEO spend", "Average sale", "Cost per sale", "Extra sales"];
const sample = ["7800", "500", "200", "30"];
const blank = ["", "", "", ""];

export function SeoReturn() {
  const [values, setValues] = useState(sample);
  const [touched, setTouched] = useState<number[]>([]);
  const [spend, price, cost, sales] = values;
  const result = seoReturn(spend, price, cost, sales);
  const example = values.every((v,i) => sample[i] === v);
  const errors = values.map((v,i) => {
    if (i === 3) return /^\d{1,6}$/.test(v.trim()) ? "" : "Use a whole number from 0 to 999999.";
    if (cents(v) === null) return "Use up to 7 digits and 2 decimals. Omit currency signs and thousands separators.";
    if (i < 2 && !cents(v)) return "Enter an amount above zero.";
    return "";
  });
  function reset() {
    setTouched([]);
    setValues(example ? blank : sample);
  }

  return <div className="hero-reveal min-w-0 rounded-3xl border border-white/15 bg-zinc-900 p-4 sm:p-6" id="calculator">
    <noscript><style>{"#calculator{display:none}"}</style></noscript>
    <div className="flex flex-wrap items-center justify-between gap-x-2">
      <p className="text-sm font-medium text-emerald-300">{example ? "Fictional example" : "Your scenario"} · CAD</p>
      <button type="button" className={action + " text-zinc-200 hover:bg-white/10"} onClick={reset}>
        <RotateCcw size={15} aria-hidden />{example ? "Clear" : "Use example"}
      </button>
    </div>
    <p id="amount-tip" className="mt-2 text-sm leading-6 text-zinc-300">
      Use one period, before tax. Include materials, shipping and other costs that rise with each sale. Leave SEO out of the cost per sale.
    </p>
    <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
      {labels.map((label,i) => {
        const invalid = Boolean(errors[i] && (values[i] || touched.includes(i)));
        return <div key={label} className="min-w-0">
          <label htmlFor={"amount-" + i} className="block text-sm font-medium text-zinc-200">{label}</label>
          <input id={"amount-" + i} type="text" inputMode={i === 3 ? "numeric" : "decimal"} autoComplete="off"
            className="mt-1.5 min-h-12 w-full rounded-xl border border-white/20 bg-black/40 px-3 text-base text-white tabular-nums aria-invalid:border-amber-300 focus-visible:outline-2 focus-visible:outline-emerald-300"
            value={values[i]} aria-invalid={invalid} aria-describedby={invalid ? "error-" + i : "amount-tip"}
            onBlur={() => setTouched(prev => prev.includes(i) ? prev : [...prev, i])}
            onChange={event => setValues(values.map((v,j) => i === j ? event.target.value : v))} />
          {invalid && <p role="alert" id={"error-" + i} className="mt-1.5 text-sm text-amber-200">{errors[i]}</p>}
        </div>;
      })}
    </div>
    <div className="mt-5 border-t border-white/10 pt-4" aria-live="polite" aria-atomic="true">
      {result ? <ReturnSummary result={result} example={example} /> :
        <p className="text-sm leading-6 text-zinc-300">Complete all four fields to see your return. Enter 0 if there were no extra sales.</p>}
    </div>
  </div>;
}

function ReturnSummary({ result, example }: {
  result: NonNullable<ReturnType<typeof seoReturn>>;
  example: boolean;
}) {
  const { sales, net, breakEven, margin, roi } = result;
  const rate = roi !== 0 && Math.abs(roi) < 0.0005
    ? (roi < 0 ? "Loss under 0.1%" : "Gain under 0.1%") : percent.format(roi);
  const threshold = breakEven === null
    ? "No break-even point. Each sale must bring in more than it costs to fulfil."
    : count.format(breakEven) + (breakEven === 1 ? " extra sale covers " : " extra sales cover ") + cad(result.spend) + " in SEO costs.";
  const rows = [
    ["Extra revenue", cad(result.revenue)],
    ["After variable costs", cad(result.contribution)],
    ["After SEO spend", cad(net)],
    ...(sales ? [["With one fewer sale", cad(net - margin)]] : []),
    ["With one more sale", cad(net + margin)],
  ];
  const title = (example ? "Fictional example · " : "") + "SEO ROI · CAD before tax";
  const report = [
    title, "SEO spend · " + cad(result.spend), "Extra sales · " + count.format(sales),
    "Contribution per sale · " + cad(margin), threshold, "SEO ROI · " + rate,
    ...rows.map(row => row.join(" · ")), "",
    "ROI uses additional sales only. It subtracts variable costs and SEO spend before dividing by SEO spend.",
  ].join("\n");
  return <>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-sm font-semibold text-white">SEO ROI</h2>
      <strong className={"text-3xl font-medium tracking-tight tabular-nums [overflow-wrap:anywhere] " +
        (net < 0 ? "text-amber-200" : "text-emerald-300")}>{rate}</strong>
    </div>
    <p className="mt-2 text-sm leading-6 text-zinc-200">{threshold}</p>
    <dl className="mt-3 text-sm">
      {rows.map(([label,value],i) => <div key={label} className={"flex flex-wrap justify-between gap-x-2 py-1 " +
        (i === 2 ? "mb-2 border-b border-white/10 pb-3 font-semibold text-white" : "text-zinc-300")}>
        <dt>{label}</dt><dd className="tabular-nums [overflow-wrap:anywhere]">{value}</dd>
      </div>)}
    </dl>
    <a download="seo-return-cad.txt" className={action + " mt-4 w-full bg-emerald-300 text-zinc-950 hover:bg-emerald-200"}
      href={"data:text/plain;charset=utf-8," + encodeURIComponent(report)}>
      <Download size={16} aria-hidden />Save calculation
    </a>
  </>;
}
