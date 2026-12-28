export const writingGuide = "generateur-articles-ia-en-francais-ce-quil-faut-verifier-avant-de-publier";

export function articleBrief(question: string, notes: string, voice: "tu" | "vous") {
  const topic = question.trim();
  const facts = notes.split("\n").map(s => s.trim()).filter(Boolean).join("\n");
  if (!topic || !facts) return null;

  return `Rédige un article en français pour une personne au Québec. Utilise le ${voice === "tu" ? "tutoiement" : "vouvoiement"}.

Question du lecteur
${topic}

Faits que je peux confirmer
${facts}

Reprends la question dans le titre. Réponds dès le premier paragraphe avec les faits fournis. Explique ensuite ce que le lecteur peut faire et les limites de la réponse. Utilise des intertitres courts si le texte le justifie.

N’invente aucun prix, délai, chiffre, lien ou témoignage. Garde les conditions et les exceptions. Si un renseignement essentiel manque, pose-moi la question avant de rédiger. Ne présente aucune hypothèse comme un fait.

Rends uniquement le texte destiné au lecteur une fois les faits réunis.`;
}
