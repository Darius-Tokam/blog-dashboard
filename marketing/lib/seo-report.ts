// Les journées de Search Console sont déjà des dates civiles. Pas de conversion locale.
export function periods(end: string) {
  const instant = Date.parse(end + "T00:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(end) || !Number.isFinite(instant) ||
      new Date(instant).toISOString().slice(0, 10) !== end) {
    throw new Error("Choisis le dernier jour complet de la période récente.");
  }
  return [55, 28, 27, 0].map(days =>
    new Date(instant - days * 86400000).toISOString().slice(0, 10));
}

function count(text: string) {
  const raw = text.trim();
  const value = Number(raw.replace(/[ \u00a0\u202f]/g, ""));
  if (!/^(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)$/.test(raw) || !Number.isSafeInteger(value)) {
    throw new Error("Indique le nombre entier de clics et d’impressions. Utilise 0 seulement si Google affiche zéro.");
  }
  return value;
}

export function metrics(clickText: string, impressionText: string, positionText: string) {
  const clicks = count(clickText);
  const impressions = count(impressionText);
  if (clicks > impressions) throw new Error("Vérifie les totaux. Les clics dépassent les impressions.");
  const raw = positionText.trim().replace(",", ".");
  const position = raw ? Number(raw) : null;
  if (position !== null && (!/^\d+(?:\.\d+)?$/.test(raw) || !Number.isFinite(position) || position < 1 || !impressions)) {
    throw new Error("Indique une position moyenne de 1 ou plus. Si le rapport ne montre aucune impression, laisse la position vide.");
  }
  return { clicks, impressions, ctr: impressions ? clicks * 100 / impressions : null, position };
}
