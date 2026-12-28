export const localGuide = "seo-local-au-quebec-optimiser-ta-fiche-google-business-sans-payer-dagence";

export const metrics = [
  "Clics sur Appeler dans la fiche",
  "Clics vers le site depuis la fiche",
  "Clics Web dans Search Console",
  "Demandes reçues par ton équipe",
];

export const englishMetrics = [
  "Call button clicks on the profile",
  "Website clicks on the profile",
  "Web clicks in Search Console",
  "Enquiries received by your team",
];
type Language = "fr" | "en";
export type Pair = [string, string];
type Delta = { before: number; after: number; change: number; percent: number | null };

export function compareLocal(pairs: Pair[], language: Language = "fr"): (Delta | null)[] {
  const en = language === "en";
  if (pairs.length !== metrics.length) throw new Error(en ? "Check all four rows." : "Vérifie les quatre lignes du tableau.");
  const rows = pairs.map(([a, b], index) => {
    if (!a.trim() && !b.trim()) return null;
    if (![a, b].every(value => /^\d{1,9}$/.test(value.trim()))) {
      throw new Error(en ? `Row ${index + 1}. Enter two whole numbers from 0 to 999,999,999 or leave both fields blank.`
        : `Ligne ${index + 1}. Entre deux nombres entiers de 0 à 999 999 999 ou laisse les deux cases vides.`);
    }
    const before = Number(a);
    const after = Number(b);
    const change = after - before;
    return { before, after, change, percent: before === 0 ? null : Math.round(change * 1000 / before) / 10 };
  });
  if (!rows.some(Boolean)) throw new Error(en ? "Enter both periods for at least one row." : "Remplis au moins une ligne avec les deux périodes.");
  return rows;
}

export function localNextCheck([calls, site, web, leads]: ReturnType<typeof compareLocal>) {
  if (!leads) return "Count the enquiries your team received in both periods. Keep the same definition each time and count each request once.";
  if (leads.change <= 0 && calls && calls.change > 0)
    return "Check your call log for missed calls during posted business hours. Compare answered calls with the previous period before changing your profile.";
  if (leads.change <= 0 && [site, web].some(row => row && row.change > 0))
    return "Open the page visitors reach on a phone. Try the contact form and confirm that your team receives the request.";
  if (!calls && !site && !web)
    return "Add the profile clicks for this location to see whether they moved in the same direction as enquiries.";
  if (leads.change > 0)
    return "Look up where the extra enquiries came from in your intake records. A change in clicks alone cannot establish the source.";
  return "Check the phone number, website link and holiday hours on the profile. Compare the same weekdays and check for changes in ad spend.";
}

export function localCsv(rows: ReturnType<typeof compareLocal>, language: Language = "fr") {
  if (language === "en") {
    const lines = rows.map((row, i) => [
      englishMetrics[i], row?.before, row?.after, row?.change, row?.percent,
    ].join(","));
    return "\uFEFFMetric,Before,After,Change,Change (%)\r\n" + lines.join("\r\n");
  }
  const lines = rows.map((row, i) => [
    metrics[i], row?.before, row?.after, row?.change, row?.percent?.toString().replace(".", ","),
  ].join(";"));
  return "\uFEFFIndicateur;Avant;Après;Écart;Variation (%)\r\n" + lines.join("\r\n");
}
