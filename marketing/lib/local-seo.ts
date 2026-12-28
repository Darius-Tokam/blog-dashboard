export const localGuide = "seo-local-au-quebec-optimiser-ta-fiche-google-business-sans-payer-dagence";

export const metrics = [
  "Clics sur Appeler dans la fiche",
  "Clics vers le site depuis la fiche",
  "Clics Web dans Search Console",
  "Demandes reçues par ton équipe",
];

export type Pair = [string, string];
type Delta = { before: number; after: number; change: number; percent: number | null };

export function compareLocal(pairs: Pair[]): (Delta | null)[] {
  if (pairs.length !== metrics.length) throw new Error("Vérifie les quatre lignes du tableau.");
  const rows = pairs.map(([a, b], index) => {
    if (!a.trim() && !b.trim()) return null;
    if (![a, b].every(value => /^\d{1,9}$/.test(value.trim()))) {
      throw new Error(`Ligne ${index + 1}. Entre deux nombres entiers de 0 à 999 999 999 ou laisse les deux cases vides.`);
    }
    const before = Number(a);
    const after = Number(b);
    const change = after - before;
    return { before, after, change, percent: before === 0 ? null : Math.round(change * 1000 / before) / 10 };
  });
  if (!rows.some(Boolean)) throw new Error("Remplis au moins une ligne avec les deux périodes.");
  return rows;
}

export function localCsv(rows: ReturnType<typeof compareLocal>) {
  const lines = rows.map((row, i) => [
    metrics[i], row?.before, row?.after, row?.change, row?.percent?.toString().replace(".", ","),
  ].join(";"));
  return "\uFEFFIndicateur;Avant;Après;Écart;Variation (%)\r\n" + lines.join("\r\n");
}
