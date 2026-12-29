// Canadian Google web results in English, 28 December 2026. One search per line.
export const searchExample = [
  "seo checker | seobility.net/en/seocheck/ | backlinko.com/tools/seo-checker | seositecheckup.com",
  "free seo checker | seobility.net/en/seocheck/ | seositecheckup.com | seoptimer.com",
  "seo website checker | seositecheckup.com | semrush.com/siteaudit/ | seobility.net/en/seocheck/",
].join("\n");

type Hit = { keyword: string; position: number; page: string };
type Site = { host: string; hits: Hit[]; firsts: number };

function listing(value: string, row: number) {
  // Do not fetch pasted URLs or copy query strings into the report.
  try {
    if (!value || /[\s\\|\u0000-\u001f]/.test(value)) throw new Error();
    const url = new URL(/^https?:\/\//i.test(value) ? value : "https://" + value);
    const host = url.hostname.replace(/^www\./, "").replace(/\.$/, "");
    if (url.username || url.password || url.port || host.length > 253 || !host.includes(".")
      || /\.\d+$/.test(host) || !host.split(".").every(s => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(s))) throw new Error();
    return { host, page: host + (url.pathname === "/" ? "" : url.pathname) };
  } catch {
    throw new Error("Line " + row + " needs a public domain or web address in each of the three positions.");
  }
}

export function compareSearches(input: string) {
  const lines = input.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  if (lines.length < 2 || lines.length > 20 || input.length > 50000)
    throw new Error("Use 2 to 20 different searches, one per line, within 50,000 characters.");
  const searches = new Set<string>();
  const sites = new Map<string, Site>();
  lines.forEach((line, i) => {
    const parts = line.split(/[|\t]/).map(x => x.trim());
    const keyword = parts[0].replace(/\s+/g, " ");
    if (parts.length !== 4 || !keyword || keyword.length > 250)
      throw new Error("Line " + (i+1) + " needs a search phrase and three results separated by | or tabs.");
    const key = keyword.normalize("NFC").toLowerCase();
    if (searches.has(key)) throw new Error("Line " + (i+1) + " repeats an earlier search. Keep only one result set per phrase.");
    searches.add(key);
    parts.slice(1).forEach((value, index) => {
      const { host, page } = listing(value, i+1);
      const site: Site = sites.get(host) ?? { host, hits: [], firsts: 0 };
      if (site.hits.some(h => h.keyword === keyword)) return;
      site.hits.push({ keyword, page, position: index + 1 });
      if (index === 0) site.firsts++;
      sites.set(host, site);
    });
  });
  return { count: searches.size, sites: Array.from(sites.values()).sort((a,b) =>
    b.hits.length - a.hits.length || b.firsts - a.firsts || a.host.localeCompare(b.host,"en")) };
}

export function parseChecks(files: string[], labels: string[]) {
  if (files.length < 2 || files.length > 20) throw new Error("Select 2 to 20 Gridar snapshot files together.");
  const times: number[] = [];
  let market = "";
  const lines = files.map((text,i) => {
    const [header, place, keyword, ...body] = text.trim().split(/\r?\n/);
    const [location, stamp] = (place ?? "").split(" | ");
    const time = Date.parse(stamp);
    const top = body.slice(-3);
    if (header !== "Gridar | Canadian Google search (English)" || !labels.includes(location)
        || !Number.isFinite(time) || !keyword || /[\t|]/.test(keyword)
        || !/^\d+ organic results checked$/.test(body[body.length-4])
        || ![5,6].includes(body.length) || !top.every((v,j) => v.startsWith("#" + (j+1) + " http")))
      throw new Error("File " + (i+1) + " needs an English Gridar snapshot with all three organic results. You can also enter the rows manually.");
    if (market && market !== location) throw new Error("Choose files from one location. Keep city and nationwide searches separate.");
    market = location;
    times.push(time);
    return [keyword, ...top.map((x,j) => {
      const raw = x.slice(3);
      if (!/^https?:\/\//i.test(raw)) throw new Error("Check the links in file " + (i+1) + ".");
      return listing(raw,i+1).page;
    })].join(" | ");
  });
  if (Math.max(...times)-Math.min(...times) > 7*86400000)
    throw new Error("Choose snapshots taken no more than seven days apart.");
  return { text: lines.join("\n"), market };
}
