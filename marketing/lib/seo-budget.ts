// All values in Canadian cents. Reject incomplete or ambiguous inputs
// instead of silently changing the user's budget.
export function cents(value: string): number | null {
  const normalized = value.trim().replace(",", ".");
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(normalized)) return null;
  const [units, fraction = ""] = normalized.split(".");
  return Number(units) * 100 + Number(fraction.padEnd(2, "0"));
}

export function compareCosts(lines: { amount: string; remove: boolean }[], plan: string) {
  const price = cents(plan);
  if (price === null) return null;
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
  return { current, removed, next, delta, annual: delta * 12 };
}
