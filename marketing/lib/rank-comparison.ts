import Papa from "papaparse";

export type Reading = { query: string; clicks: number; impressions: number; position: number };
export type Change = { query: string; before?: Reading; after?: Reading; gain: number | null };
export type View = "near" | "down" | "up" | "missing" | "all";

const clean = (s: string) => s.normalize("NFC").trim().toLowerCase();
const queryHeaders = ["top queries", "query", "queries", "requête", "requêtes",
  "requêtes les plus fréquentes", "requêtes principales", "principales requêtes", "requêtes les plus courantes"];

function metric(value: string, decimal = false) {
  const s = value.trim();
  if (decimal && /^\d+([.,]\d+)?$/.test(s)) {
    const n = Number(s.replace(",", "."));
    if (Number.isFinite(n) && n >= 1 && n <= 1000000) return n;
  }
  if (!decimal && /^(?:\d+|\d{1,3}(?:[,\s]\d{3})+)$/.test(s)) {
    const n = Number(s.replace(/[,\s]/g, ""));
    if (Number.isSafeInteger(n)) return n;
  }
  throw new Error("metric");
}

export function parseReport(text: string): Reading[] {
  if (text.length > 2_000_000 || /[\u0000\uFFFD]/.test(text)) throw new Error("format");
  const { data, errors } = Papa.parse<string[]>(text.replace(/^\uFEFF/, ""), {
    skipEmptyLines: "greedy", delimitersToGuess: [",", ";", "\t"], preview: 1002,
  });
  if (errors.length || data.length < 2 || data.length > 1001) throw new Error("format");
  const header = data[0].map(clean);
  const index = (names: string[]) => {
    const matches = header.flatMap((v, i) => names.includes(v) ? [i] : []);
    if (matches.length !== 1) throw new Error("header");
    return matches[0];
  };
  const q = index(queryHeaders);
  const c = index(["clicks", "clics"]);
  const i = index(["impressions"]);
  const p = index(["position", "average position", "position moyenne", "position_moyenne"]);
  const seen = new Set<string>();
  return data.slice(1).map(row => {
    if (row.length !== header.length) throw new Error("format");
    const query = row[q].trim().normalize("NFC");
    if (!query || query.length > 1000 || seen.has(clean(query))) throw new Error("query");
    seen.add(clean(query));
    const impressions = metric(row[i]);
    if (!impressions) throw new Error("metric");
    return { query, clicks: metric(row[c]), impressions, position: metric(row[p], true) };
  });
}

export function compareReports(earlier: Reading[], later: Reading[]): Change[] {
  const old = new Map(earlier.map(r => [clean(r.query), r]));
  const current = new Map(later.map(r => [clean(r.query), r]));
  return Array.from(new Set([...current.keys(), ...old.keys()]), key => {
    const before = old.get(key);
    const after = current.get(key);
    const gain = before && after ? Number((before.position - after.position).toFixed(2)) : null;
    return { query: (after ?? before!).query, before, after, gain };
  }).sort((a,b) => (b.after?.impressions ?? b.before!.impressions) -
    (a.after?.impressions ?? a.before!.impressions));
}

export function inView(r: Change, filter: View) {
  switch (filter) {
    case "near": return !!r.after && r.after.position > 3 && r.after.position <= 10;
    case "down": return r.gain !== null && r.gain < 0;
    case "up": return r.gain !== null && r.gain > 0;
    case "missing": return r.gain === null;
    case "all": return true;
  }
}

export function downloadText(rows: Change[], fr: boolean) {
  const header = fr
    ? ["Requête","Position avant","Position après","Places gagnées","Clics avant","Clics après","Impressions avant","Impressions après"]
    : ["Query","Earlier position","Later position","Places gained","Earlier clicks","Later clicks","Earlier impressions","Later impressions"];
  return "\uFEFF" + Papa.unparse([header, ...rows.map(r => [
    /^[\s\u200b\ufeff]*[=+@-]/u.test(r.query) ? "'" + r.query : r.query,
    r.before?.position, r.after?.position, r.gain, r.before?.clicks, r.after?.clicks,
    r.before?.impressions, r.after?.impressions,
  ])], { quotes: true });
}
