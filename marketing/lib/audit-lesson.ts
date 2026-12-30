import type { HomepageReport } from "./homepage-check";

type Signal = HomepageReport["checks"][number]["key"];
type Repair = { finding: string; advice: string; sample?: string };

export const frenchChecks: Record<Signal, Repair & { label: string }> = {
  title_present: {
    label: "Présence du titre de la page",
    finding: "Titre de page non détecté",
    advice: "Ajoute une balise title dans l’en-tête HTML. Nomme le service que tes clients cherchent et le territoire desservi.",
    sample: "Réparation de vélos à Québec | Atelier des Rives",
  },
  title_longueur: {
    label: "Titre de 30 à 65 caractères",
    finding: "Longueur du titre à vérifier",
    advice: "Relis le titre de la page. Précise le service s’il manque ou retire les répétitions. Garde les mots utiles même si le titre dépasse le repère de Gridar.",
    sample: "Réparation de vélos à Québec | Atelier des Rives",
  },
  h1_present: {
    label: "Présence du titre principal (H1)",
    finding: "Titre principal (H1) non détecté",
    advice: "Vérifie que le titre principal se lit dès l’ouverture de la page. Si le texte fait partie d’une image, reprends-le dans une balise H1 visible.",
    sample: "Réparation et mise au point de vélos à Québec",
  },
  h1_unique: {
    label: "Un seul H1",
    finding: "Plusieurs titres H1 détectés",
    advice: "Repère les H1 dans le code. Garde le sujet principal en H1 et passe les titres de sections en H2 si cela décrit mieux la structure.",
    sample: "H1 Réparation de vélos à Québec · H2 Tarifs de l’atelier",
  },
  meta_description_presente: {
    label: "Présence de la méta-description",
    finding: "Méta-description non détectée",
    advice: "Ajoute une méta-description qui précise le service et l’action possible sur cette page.",
    sample: "Consulte les tarifs de réparation de vélos à Québec et choisis une heure pour déposer ton vélo à l’atelier.",
  },
  meta_description_longueur: {
    label: "Description de 70 à 160 caractères",
    finding: "Longueur de la description à vérifier",
    advice: "Vérifie si le début de ta description explique ce qu’un client peut faire. Retire les répétitions ou ajoute un détail concret sur le service.",
  },
  hierarchie: {
    label: "Présence de sous-titres H2",
    finding: "Aucun sous-titre H2 détecté",
    advice: "Si ta page traite plusieurs sujets, ajoute un H2 à chaque grande section pour aider le lecteur à trouver sa réponse.",
    sample: "Combien coûte une mise au point ?",
  },
  donnees_structurees: {
    label: "Présence d’un bloc JSON-LD",
    finding: "Aucun bloc JSON-LD détecté",
    advice: "Vérifie d’abord si un type de données structurées convient à ton activité. Pour un atelier local, compare le nom, l’adresse et les horaires avec les informations visibles sur la page.",
  },
};

// A missing field also fails its length check. Resolve missing content first.
const order: Signal[] = [
  "title_present", "h1_present", "meta_description_presente", "h1_unique",
  "hierarchie", "title_longueur", "meta_description_longueur", "donnees_structurees",
];

export function repairFor(failures: string[]) {
  const failed = new Set(failures);
  const key = order.find(k => failed.has(k));
  return key ? frenchChecks[key] : undefined;
}

export function firstRepair(report: HomepageReport): Repair {
  return repairFor(report.checks.filter(c => !c.passed).map(c => c.key)) ?? {
    finding: "Vérifie maintenant quelle page Google affiche",
    advice: "Dans Search Console, filtre les performances sur le Canada et choisis une requête précise. Ouvre l’onglet Pages et compare l’adresse affichée à celle où ton client peut agir.",
  };
}

type Reading = Pick<HomepageReport, "date" | "domain"> & {
  checks: { key: string; passed: boolean }[];
};

// PublicAuditView returns UTC without an offset. The quick check includes its offset.
export function auditReading(domain: string, at: string | null, rows: {cle: string; reussi: boolean}[]): Reading | null {
  if (!at) return null;
  const date = new Date(/(?:Z|[+-]\d\d:\d\d)$/i.test(at) ? at : at + "Z");
  if (!Number.isFinite(date.getTime())) return null;
  return { domain, date, checks: rows.map(r => ({ key: r.cle, passed: r.reussi })) };
}

export function compareReadings(before: Reading | null, now: HomepageReport) {
  if (!before || before.domain !== now.domain) return null;
  if (now.date <= before.date) return { fresh: false, changes: [] };
  const changes = now.checks.flatMap(c => {
    const prior = before.checks.find(p => p.key === c.key);
    if (!prior || prior.passed === c.passed) return [];
    return [{ key: c.key, label: frenchChecks[c.key].label, passed: c.passed }];
  });
  return { fresh: true, changes };
}
