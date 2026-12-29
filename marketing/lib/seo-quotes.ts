export type Quote = readonly [string, string, string, string];

export const sampleQuotes: readonly [Quote, Quote] = [
  ["600", "950", "250", "3"],
  ["1800", "900", "0", "12"],
];

export const quoteRoutes = {
  "fr-CA": "/tools/services-seo-canada",
  "en-CA": "/tools/seo-services-canada",
};

function cents(raw: string) {
  const value = raw.trim();
  if (!/^(?:\d{1,7}|\d{1,3}(?:[ \u00a0\u202f]\d{3}){1,2})(?:[.,]\d{1,2})?$/.test(value))
    throw new RangeError("amount");
  const [whole, fraction = ""] = value.replace(/\s/g, "").split(/[.,]/);
  if (whole.length > 7) throw new RangeError("amount");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

// Integer CAD cents. The setup fee is paid once, even when the term exceeds the horizon.
export function quoteCost([setup, retainer, extras, minimum]: Quote, months: number) {
  if (!Number.isInteger(months) || months < 1 || months > 60) throw new RangeError("period");
  const term = Number(minimum);
  if (!/^\d{1,2}$/.test(minimum.trim()) || term < 1 || term > 60) throw new RangeError("term");
  const once = cents(setup);
  const monthly = cents(retainer) + cents(extras);
  const period = once + monthly * months;
  const extra = monthly * Math.max(0, term - months);
  return {
    monthly, period, minimum: once + monthly * term, extra, term,
    committed: period + extra,
  };
}

// The extra is charged on the cheaper quote alone, for every billable month.
export function monthlyExtraLimit(costs: readonly ReturnType<typeof quoteCost>[], period: number) {
  if (costs.length !== 2) return null;
  const gap = costs[1].committed - costs[0].committed;
  if (!gap) return null;
  const index = gap > 0 ? 0 : 1;
  const months = Math.max(period, costs[index].term);
  return {
    offer: index === 0 ? "A" : "B", months,
    cents: Math.ceil(Math.abs(gap) / months),
    tie: gap % months === 0,
  };
}

export function quoteRequest(fr: boolean, area: string, questions: readonly string[]) {
  const region = area.trim().replace(/\s+/g, " ");
  const market = region ? (fr ? "Marché visé · " : "Target market · ") + region + "\n" : "";
  return [
    fr ? "Bonjour," : "Hello,",
    market + (fr
      ? "Pourriez-vous me préparer un devis SEO en dollars canadiens avant taxes ? Merci de séparer les frais de départ, le forfait mensuel et les suppléments. Quelle est la durée minimale du mandat ?"
      : "Could you send me an SEO proposal in CAD before tax? Please list setup fees, monthly fees and extras separately. What is the minimum term?"),
    fr
      ? "Que livrerez-vous le premier mois ? Pouvez-vous donner un exemple de projet similaire et expliquer comment vous avez mesuré les résultats ?"
      : "What will you deliver in the first month? Could you share an example of a similar project and explain how you measured the results?",
    ...questions,
    fr ? "Merci !" : "Thank you!",
  ].join("\n\n");
}

export function cad(fr: boolean, cents: number) {
  const digits = cents % 100 ? 2 : 0;
  return new Intl.NumberFormat(fr ? "fr-CA" : "en-CA", {
    style: "currency", currency: "CAD", minimumFractionDigits: digits, maximumFractionDigits: digits,
  }).format(cents / 100);
}
