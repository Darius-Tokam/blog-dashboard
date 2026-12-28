const signals = [
  ["title_present", "Page title", "Add a title that names your service and the area you serve."],
  ["title_longueur", "Title length", "Check the title for missing context or repeated words. Gridar flags titles outside 30 to 65 characters."],
  ["h1_present", "Main heading", "Give the page a visible H1 that describes what a visitor can do here."],
  ["h1_unique", "One H1", "Keep the main heading as an H1 and use H2s for the sections below it."],
  ["meta_description_presente", "Meta description", "Write a short description of what the visitor can do on this page and why it matters."],
  ["meta_description_longueur", "Description length", "Check that your main benefit appears early. Gridar flags descriptions outside 70 to 160 characters."],
  ["hierarchie", "Section headings", "Use descriptive H2 headings to separate topics such as services, locations and pricing."],
  ["donnees_structurees", "JSON-LD marker", "Check whether structured data fits this page. If it does, describe facts that visitors can also see and validate the markup."],
] as const;

export function checkedHost(text: string) {
  const value = text.trim().replace(/^https?:\/\//i, "").replace(/\/$/, "");
  if (!value || /[\s\\/?#@:%]/.test(value)) return "";
  try {
    const host = new URL("https://" + value).hostname.replace(/^www\./, "");
    if (host.length > 253 || !host.includes(".") || /\.\d+$/.test(host)) return "";
    return host.split(".").every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) ? host : "";
  } catch {
    return "";
  }
}

type ResponseData = {
  domain: string;
  checked_at: string;
  onpage: { score: number; controles: {cle: string; reussi: boolean; poids: number}[] };
  crawl: {title: string; h1: string; meta_description: string};
};

export function checkReport(data: ResponseData, domain: string) {
  const rows = data?.onpage?.controles;
  if (!domain || data?.domain !== domain || !Number.isFinite(Date.parse(data.checked_at)) ||
      !Array.isArray(rows) || rows.length !== signals.length ||
      ![data.crawl?.title, data.crawl?.h1, data.crawl?.meta_description].every(s => typeof s === "string")) {
    throw new Error("Incomplete report");
  }
  const checks = signals.map(([key, label, advice]) => {
    const row = rows.find(r => r.cle === key);
    if (!row || typeof row.reussi !== "boolean" || !Number.isInteger(row.poids) || row.poids <= 0) {
      throw new Error("Missing check");
    }
    return { key, label, advice, passed: row.reussi, weight: row.poids };
  });
  const score = checks.reduce((n, x) => x.passed ? n + x.weight : n, 0);
  if (score !== data.onpage.score || checks.reduce((n,x) => n + x.weight, 0) !== 100) {
    throw new Error("Invalid score");
  }
  const next = checks.find(x => !x.passed);
  const fields = [
    ["Page title", data.crawl.title],
    ["H1", data.crawl.h1],
    ["Meta description", data.crawl.meta_description],
  ];
  return { domain, date: new Date(data.checked_at), score, checks, next, fields };
}

export type HomepageReport = ReturnType<typeof checkReport>;

export function actionPlan(report: HomepageReport) {
  return [
    "Gridar homepage check for " + report.domain,
    report.date.toISOString(),
    "On-page score " + report.score + "/100",
    "",
    ...report.fields.map(([label, text]) => label + " | " + (text || "Not detected")),
    "",
    ...report.checks.map(c => (c.passed ? "Pass | " : "Review | ") + c.label + (c.passed ? "" : "\n" + c.advice)),
    "",
    "Gridar checks the initial homepage HTML. Length ranges are editorial guidelines.",
    "After publishing an edit, wait five minutes and run the check again.",
  ].join("\n");
}
