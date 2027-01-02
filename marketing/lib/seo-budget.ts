// All values in Canadian cents. Reject incomplete or ambiguous inputs
// instead of silently changing the user's budget.
export function cents(value: string): number | null {
  const normalized = value.trim().replace(",", ".");
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(normalized)) return null;
  const [units, fraction = ""] = normalized.split(".");
  return Number(units) * 100 + Number(fraction.padEnd(2, "0"));
}

// Keep all amounts in cents. A six-digit order count keeps the product safe.
export function seoReturn(budget: string, price: string, variable: string, additional: string) {
  const spend = cents(budget);
  const ticket = cents(price);
  const cost = cents(variable);
  if (!spend || !ticket || cost === null || !/^\d{1,6}$/.test(additional.trim())) return null;
  const sales = Number(additional);
  const margin = ticket - cost;
  const contribution = sales * margin;
  const net = contribution - spend;
  return {
    spend, sales, margin, revenue: sales * ticket, contribution, net,
    breakEven: margin > 0 ? Math.ceil(spend / margin) : null,
    roi: net / spend,
  };
}

export function compareCosts(lines: { amount: string; remove: boolean }[], plan: string, transition = "") {
  const price = cents(plan);
  const fees = transition.trim() ? cents(transition) : 0;
  if (price === null || fees === null) return null;
  let current = 0;
  let removed = 0;
  for (const line of lines) {
    const cost = cents(line.amount);
    if (cost === null) return null;
    current += cost;
    if (line.remove) removed += cost;
  }
  const next = current - removed + price;
  const delta = current - next;
  return { current, removed, next, delta, annual: delta * 12 - fees };
}

export type Quote = {
  unit: "word" | "article" | "hour" | "month";
  price: string;
  quantity: string;
  minutes: string;
};

// Allocate a monthly invoice across published pieces. Round each component
// to cents before summing so the numbers shown on the card always add up.
export function articleCost(quote: Quote, hourlyRate: string) {
  const price = cents(quote.price);
  const rate = cents(hourlyRate);
  if (price === null || rate === null || !/^\d{1,5}$/.test(quote.minutes.trim())) return null;
  const time = Math.round(rate * Number(quote.minutes) / 60);
  let invoice = price;
  if (quote.unit === "hour") {
    const hundredths = cents(quote.quantity);
    if (!hundredths || hundredths > 999900) return null;
    invoice = Math.round(price * hundredths / 100);
  } else if (quote.unit !== "article") {
    const count = Number(quote.quantity);
    if (!/^\d{1,6}$/.test(quote.quantity.trim()) || !count) return null;
    invoice = quote.unit === "month" ? Math.round(price / count) : price * count;
  }
  return { invoice, time, total: invoice + time };
}
