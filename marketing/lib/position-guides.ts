// Keep the three published URLs and the full CMS articles. The same headline
// is used in the blog index, metadata, structured data and article header.
export const method = "suivi-de-position-google-au-canada-la-methode-fiable-pour-savoir-ou-tu-rankes-vraiment";
export const worksheet = "suivi-de-position-google-au-canada-la-methode-pour-savoir-ou-tu-ranks-vraiment";
export const average = "suivi-de-position-google-au-canada-ce-que-tu-mesures-vraiment";
export const checker = "/suivi-position-google-canada";
export const csv = "/suivi-positions-canada.csv";

const guides = new Map([
  [method, {
    title: "Suivi de position Google au Canada avec Search Console",
    excerpt: "Quelle page ressort pour ton mot-clé au Canada ? Retrouve son classement dans Search Console, puis compare-le à une recherche locale.",
    intro: `## Retrouver la page qui se classe au Canada

1. Dans Google Search Console, ouvre **Performances**, choisis la recherche **Web** et les 28 derniers jours complets. Active la position moyenne.
2. Ajoute le filtre **Pays** et sélectionne **Canada**. Clique sur une requête précise, puis ouvre **Pages** pour repérer les URL qui ont obtenu des impressions.
3. Sélectionne la page qui t’intéresse. Compare les 28 jours précédents à appareil identique. Note les impressions et les clics avec la position. Si deux URL alternent, lis les deux pages avant de les modifier.

Tu vises une ville ? [Vérifie ta position Google au Québec](${checker}) avec la même requête. Garde le rang local dans une colonne distincte du [tableau de suivi hebdomadaire](/blog/${worksheet}).`,
  }],
  [worksheet, {
    title: "Tableau de suivi des positions Google à télécharger",
    excerpt: "Utilise ce modèle CSV pour retrouver la page classée, suivre tes clics au Canada et comparer deux semaines sans mélanger les villes.",
    intro: `## Un relevé par requête et par semaine

[Télécharger le tableau de suivi au format CSV](${csv}). Ouvre-le dans Excel ou Google Sheets avec le point-virgule comme séparateur. Remplace les deux lignes d’exemple par tes données.

- **Le premier lundi**, reporte les sept derniers jours complets disponibles dans Search Console. Conserve les dates, le pays, l’appareil et la page. [Mesure ta position par ville au Québec](${checker}) si tes clients cherchent près de chez eux.
- **Le lundi suivant**, ajoute une ligne pour la même requête. Si la page classée change, garde les deux adresses dans le fichier.
- **Avant de réécrire**, vérifie les clics. Dans l’exemple fictif, le rang local passe de 8 à 5 et les clics de 6 à 5. Une seule semaine suffit pour noter cet écart, pas pour en attribuer la cause.

[Retrouver les données canadiennes dans Search Console](/blog/${method}).`,
  }],
  [average, {
    title: "Position moyenne Google et rang local, pourquoi cet écart ?",
    excerpt: "Tu es troisième à Montréal et huitième dans Search Console ? Un calcul sur dix impressions montre comment les deux chiffres peuvent coexister.",
    intro: `## Comment une moyenne de 7,8 peut cacher une troisième place

Exemple fictif pour une même requête au Canada. Sur dix impressions, ton site apparaît quatre fois en position 3 et six fois en position 11. La position moyenne vaut **(4 × 3 + 6 × 11) ÷ 10 = 7,8**. Personne ne t’a vu en huitième position dans cet exemple.

Avec [une vérification locale](${checker}), tu observes une seule recherche. Pour expliquer un changement, reprends [les filtres de Search Console](/blog/${method}) et sépare le mobile de l’ordinateur. Si le trafic mobile augmente, la moyenne peut changer même quand le rang de chaque appareil reste stable.

[Comment Google calcule la position moyenne](https://support.google.com/webmasters/answer/7042828?hl=fr).`,
  }],
]);

export function positionGuide<T extends { slug: string; title: string; excerpt: string; content: string }>(post: T): T {
  const guide = guides.get(post.slug);
  if (!guide) return post;
  const { title, excerpt, intro } = guide;
  const content = post.content && !post.content.includes(intro)
    ? intro + "\n\n" + post.content : post.content;
  return { ...post, title, excerpt, content };
}
