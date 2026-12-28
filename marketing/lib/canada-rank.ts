export const markets = [
  "Canada", "Calgary", "Charlottetown", "Edmonton", "Gatineau", "Halifax", "Moncton",
  "Montreal", "Ottawa", "Quebec", "Regina", "Saskatoon", "St. John's", "Toronto",
  "Vancouver", "Victoria", "Winnipeg",
] as const;

export function marketLabel(city: string) {
  return city === "Canada" ? "Canada (no city)" : city === "Quebec" ? "Québec City" : city;
}

type Listing = { domain: string; url: string; title: string; position: number };
type Sample = { checked_domain: string; checked_at: string; language: string; city: string; keyword: string;
  total_results: number; position: number | null; found: boolean; matched_url: string; top3: Listing[] };

function exactHost(link: string, domain: string) {
  try {
    const url = new URL(link);
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password &&
      url.hostname.replace(/^www\./, "") === domain;
  } catch {
    return false;
  }
}

export function rankSample(value: unknown, domain: string, keyword: string, city: string): Sample | null {
  const r = value as Sample;
  if (!r || r.language !== "en" || r.checked_domain !== domain || r.city !== city || r.keyword !== keyword
      || typeof r.checked_at !== "string" || !Number.isFinite(Date.parse(r.checked_at))
      || !Number.isInteger(r.total_results) || r.total_results < 1 || typeof r.found !== "boolean"
      || !Array.isArray(r.top3) || r.top3.length > Math.min(3, r.total_results)) return null;
  if (r.found ? (!r.position || !Number.isInteger(r.position) || r.position < 1 || !exactHost(r.matched_url, domain))
              : (r.position !== null || r.matched_url !== "")) return null;
  let previous = 0;
  for (const row of r.top3) {
    if (!row || !Number.isInteger(row.position) || row.position <= previous || row.position > 3
        || typeof row.title !== "string" || !exactHost(row.url, row.domain)) return null;
    if (row.domain === domain && (!r.position || row.position < r.position)) return null;
    previous = row.position;
  }
  if (r.position && r.position <= 3 && !r.top3.some(row => row.position === r.position && row.url === r.matched_url)) return null;
  return r;
}

export function rankNote(sample: Sample) {
  return [
    "Gridar | Canadian Google search (English)",
    marketLabel(sample.city) + " | " + sample.checked_at, sample.keyword,
    sample.checked_domain + (sample.found ? " #" + sample.position : " absent from this sample"),
    sample.matched_url, sample.total_results + " organic results checked",
    ...sample.top3.map(row => "#" + row.position + " " + row.url),
  ].filter(Boolean).join("\n");
}
