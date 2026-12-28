type Organic = { domain: string; position: number; title?: string };
type Answer = {
  domain: string;
  keyword: string;
  overall_score: number;
  current_position: number | null;
  factors: { score: number; evidence?: string }[];
  top_competitors: Organic[];
  quick_wins?: { title: string; description: string }[];
};

const grade = (value: number) => Number.isInteger(value) && value >= 0 && value <= 100;
const rank = (value: number) => Number.isInteger(value) && value > 0;
const term = (s: string) => s.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("fr-CA");

export function keywordResult(data: Answer, host: string, query: string) {
  // The server caches results for one hour. Never attach a cached answer to a different query.
  if (!data || data.domain !== host || typeof data.keyword !== "string" || term(data.keyword) !== term(query)
      || !grade(data.overall_score) || (data.current_position !== null && !rank(data.current_position))
      || !Array.isArray(data.factors) || ![2, 3].includes(data.factors.length)
      || !data.factors.every(f => f && grade(f.score)) || data.factors[1].score % 25 !== 0
      || !Array.isArray(data.top_competitors) || !data.top_competitors.length
      || !data.top_competitors.every(c => c && typeof c.domain === "string" && c.domain.trim()
        && rank(c.position) && (c.title == null || typeof c.title === "string"))) return null;
  // The API returns up to five examples, not the total number of organic results.
  return {
    domain: host, keyword: data.keyword, score: data.overall_score, position: data.current_position,
    relevance: data.factors[1].score, technical: data.factors[2]?.score ?? null,
    entries: data.top_competitors,
    suggestions: Array.isArray(data.quick_wins)
      ? data.quick_wins.filter(s => s && typeof s.title === "string" && typeof s.description === "string")
      : [],
  };
}

export type KeywordReading = NonNullable<ReturnType<typeof keywordResult>>;

export function keepPair(previous: KeywordReading[], current: KeywordReading) {
  const other = previous.filter(r => r.domain === current.domain && term(r.keyword) !== term(current.keyword));
  return [...other.slice(-1), current];
}

export function keywordNote(items: KeywordReading[]) {
  return [
    "Gridar | Recherche Google au Canada, interface française",
    "Domaine " + items[0].domain,
    "Une note haute indique des signaux favorables. Le rang concerne le domaine et les autres contrôles portent sur son accueil.",
    "Un rang non observé signifie que le domaine ne figure pas dans les résultats reçus. Le cache peut durer une heure.",
    ...items.flatMap(r => [
      "",
      r.keyword + " | Indice " + r.score + "/100 | Rang " + (r.position ? "#" + r.position : "non observé"),
      "Champs de l’accueil avec les termes recherchés, " + r.relevance / 25 + "/4",
      "Note technique, " + (r.technical === null ? "non mesurée" : r.technical + "/100"),
      ...r.entries.map(e => "#" + e.position + " " + e.domain + (e.title ? " | " + e.title : "")),
      ...r.suggestions.map(s => "Piste à vérifier | " + s.title + " | " + s.description),
    ]),
  ].join("\n");
}
