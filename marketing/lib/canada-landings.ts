import type { Landing } from "./landing-api";

type Edition = {
  revision: string;
  title: string;
  h1: string;
  lead: string;
  start: [string, string];
  steps: [string, string, string][];
  body: string;
  questions: [string, string][];
  next: [string, string];
};

// Scoped to the public French revisions that were actually reviewed.
// A newer CMS edit must win, including changes to calls to action and schema.
export const editions = new Map<string, Edition>([
  ["calculateur-prix-outils-seo-canada", {
    revision: "2026-08-13T08:42:35.595719+00:00",
    title: "Prix des outils SEO au Canada et calculateur en dollars CA",
    h1: "Combien coûtent tes outils SEO au Canada ?",
    lead: "Additionne tes frais mensuels en dollars canadiens et coche les dépenses que tu pourrais arrêter. Vérifie si tu économises dès la première année, frais de transition compris.",
    start: ["Calculer mon budget", "#outil"],
    steps: [
      ["FileText", "Pars de tes factures", "Utilise le montant en dollars canadiens débité sur ta carte. Divise les factures annuelles par douze."],
      ["CheckCircle2", "Conserve les coûts fixes", "Si ton rédacteur relit toujours les textes ou si ton agence garde un mandat, laisse la dépense correspondante décochée."],
      ["LineChart", "Vérifie le résultat", "Le changement vaut la peine si le coût et le temps de travail te conviennent pour les mêmes tâches."],
    ],
    body: `## Exemple de budget pour une PME

Imagine que tu paies chaque mois 400 $ de rédaction, 130 $ de recherche de mots-clés, 30 $ de suivi et 50 $ pour un autre outil. Ton total est de **610 $ CA**.

Tu gardes la rédaction et l’outil à 50 $. Si les deux autres abonnements disparaissent et que le nouveau coûte 89,99 $, ton nouveau total est **539,99 $**. L’écart atteint **70,01 $ par mois**, soit **840,12 $ sur douze mois** avant taxes.

Si tu abandonnes uniquement le suivi à 30 $, le même changement coûte **59,99 $ de plus** chaque mois. Vérifie donc les fonctions utilisées avant d’annuler un abonnement.

## Combien te coûte le changement la première année ?

Reprends le cas où tu économises **70,01 $ par mois**. Il te reste trois mois à payer sur l’ancien outil de recherche à 130 $. La migration coûte 500 $. Inscris **890 $** dans les frais de transition, soit 390 $ pour les trois mois et 500 $ pour la migration.

Sur douze mois, les 840,12 $ économisés ne couvrent pas ces frais. Tu paies **49,88 $ de plus la première année**. Si les tarifs restent les mêmes, tu économises 840,12 $ la deuxième année.

Si une agence te propose de reprendre ce travail, compare deux devis sur douze mois en incluant les frais de démarrage et la durée minimale du contrat. Utilise le [comparateur de services SEO au Canada en français](/tools/services-seo-canada) ou [sa version anglaise](/tools/seo-services-canada).

## Que faire des heures de travail ?

Si tu rémunères quelqu’un à l’heure, multiplie le temps de relecture par le taux convenu. Inscris uniquement la part que tu paies en plus du forfait. Si cette relecture est déjà incluse dans la facture, la compter deux fois fausserait la comparaison.

Pour couvrir les **59,99 $ de plus** de l’exemple, il faut gagner environ **80 minutes par mois** si ton heure vaut 45 $. Compte aussi le temps passé à corriger les textes.

[Estime la valeur du temps gagné](/logiciel-referencement-automatique#calcul) avec tes propres chiffres.

Pour relier ces dépenses aux ventes, utilise le [calculateur de rendement SEO](/tools/seo-roi-calculator). Pour évaluer la couverture des outils, consulte la [comparaison entre Gridar et Ahrefs](/gridar-vs-ahrefs-quel-outil-seo-pour-le-quebec).`,
    questions: [
      ["Puis-je comparer un forfait annuel et un forfait mensuel ?", "Oui. Divise le montant annuel avant taxes par douze. Si tu changes au renouvellement, laisse les frais de transition vides sauf si tu dois payer des frais ponctuels. Compte chaque dépense une seule fois."],
      ["Que signifie un surcoût ?", "Le prix de la solution envisagée dépasse les frais que tu retires. Le calcul exclut les gains de temps non chiffrés et les ventes futures."],
    ],
    next: ["Voir les forfaits de Gridar", "/#pricing"],
  }],
  ["gridar-vs-ahrefs-quel-outil-seo-pour-le-quebec", {
    revision: "2026-08-13T08:39:53.177280+00:00",
    title: "Gridar ou Ahrefs pour le SEO au Québec ?",
    h1: "Gridar ou Ahrefs pour ton site au Québec ?",
    lead: "Tu veux retrouver les sites qui citent un concurrent, corriger une page ou suivre une recherche locale ? Compare les deux outils sur la tâche qui prend le plus de temps à ton équipe.",
    start: ["Comparer les tâches", "#etapes"],
    steps: [
      ["Link2", "Retrouver un lien", "Dans Site Explorer d’Ahrefs, examine la page qui fait le lien, la page citée et la raison de la citation."],
      ["Gauge", "Corriger une page", "Dans Gridar, audite ta page d’accueil. Cherche la balise en cause dans le rapport et vérifie le changement sur le site."],
      ["MapPin", "Comparer des villes", "Essaie le même mot-clé dans deux villes couvertes par le vérificateur de Gridar. Note la page trouvée à chaque fois."],
    ],
    body: `## Comparer les outils sur un mandat réel

Prenons un atelier de réparation de vélos à Québec. La page des services reçoit peu de demandes. Avant de changer d’abonnement, isole la question qui reste sans réponse.

### Qui parle des ateliers concurrents ?

Avec [Site Explorer d’Ahrefs](https://ahrefs.com/site-explorer), cherche les domaines qui citent un autre atelier. Ouvre la page source. Une association locale peut, par exemple, publier un répertoire qui précise les conditions d’inscription. Vérifie ta propre admissibilité avant de demander une mention.

### Quelle page Google présente-t-il aux clients ?

Le [vérificateur de Gridar](/suivi-position-google-canada) donne un relevé ponctuel des résultats naturels en français dans dix villes du Québec. Recherche « réparation vélo » dans ta ville et conserve l’adresse trouvée. Si la page d’accueil apparaît, vérifie qu’elle mène directement aux services et à la prise de rendez-vous.

Si tu suis déjà une liste de mots-clés, [Rank Tracker d’Ahrefs](https://ahrefs.com/rank-tracker) permet aussi de définir une URL cible par mot-clé et de consulter l’historique. Vérifie que la zone et la fréquence voulues sont couvertes par le forfait choisi.

### Quel outil conserver ?

Mets les deux à l’épreuve sur le même domaine. Note le temps passé, la page à corriger et la preuve qui justifie ta décision. Si tu utilises un outil pour ses données de liens et l’autre pour tes vérifications locales, garde les deux coûts dans le [calculateur de budget SEO](/calculateur-prix-outils-seo-canada).`,
    questions: [
      ["Faut-il migrer toutes les données pour comparer ?", "Commence avec un seul domaine, un mot-clé et une page. Conserve ton historique avant tout changement d’abonnement."],
      ["Comment départager deux positions différentes ?", "Compare le pays, la ville, la langue, l’appareil, le type de résultat et la date. Une position ponctuelle dans une ville et une moyenne canadienne peuvent toutes deux être exactes."],
    ],
    next: ["Vérifier mon rang local", "/suivi-position-google-canada"],
  }],
  ["seo-automatique-quebec", {
    revision: "2026-08-13T08:29:44.042598+00:00",
    title: "SEO automatique au Québec pour une équipe éditoriale",
    h1: "Quelles tâches SEO peux-tu automatiser au Québec ?",
    lead: "Quand un service change de prix ou de territoire, une ancienne page peut continuer à attirer des demandes impossibles à servir. Voici comment repérer ces écarts avant publication.",
    start: ["Examiner mon site", "/audit"],
    steps: [
      ["Search", "Repérer", "Repère les pages qui perdent des clics sur une même recherche au Canada. Vérifie si une autre page a pris leur place."],
      ["PenLine", "Préparer", "Demande un brouillon pour la section à corriger. Donne les faits à conserver et la question exacte posée par le client."],
      ["CheckCircle2", "Valider", "Une personne qui connaît l’offre vérifie les tarifs, les délais et la zone desservie avant la mise en ligne."],
    ],
    body: `## Exemple de contrôle avant de publier

Une entreprise de déneigement dessert désormais certains secteurs de Lévis. Sa page décrit encore toute la région. Une nouvelle page par quartier multiplierait les adresses à maintenir. Commence par la page qui reçoit les demandes.

1. **Relève la situation de départ.** Dans Search Console, filtre le Canada, la requête et la page. Garde les dates et le nombre de demandes reçues hors secteur.
2. **Prépare la modification.** Reprends la liste de secteurs approuvée par la personne responsable des tournées. Place la zone couverte avant le formulaire.
3. **Contrôle le parcours.** Sur un téléphone, vérifie si une personne peut savoir si elle est admissible avant de fournir ses coordonnées.
4. **Mesure le changement.** Compare deux périodes de durée et de saison comparables. Note séparément les demandes recevables et les demandes hors secteur.

## Quand suspendre la publication automatique ?

Arrête la publication si la liste des secteurs manque, si le tarif du brouillon diffère du devis ou si une page répond déjà à la même question. Dans le dernier cas, propose une révision de la page existante.

Pour suivre les effets sans multiplier les contrôles manuels, utilise le [tableau de positions Google](/blog/suivi-de-position-google-au-canada-la-methode-pour-savoir-ou-tu-ranks-vraiment) et définis [qui valide chaque étape](/blog/seo-automatique-quebec-jusquou-deleguer).`,
    questions: [
      ["Quelle première tâche confier à un outil ?", "Commence par le relevé des positions ou la préparation d’un rapport. Vérifie les URL signalées et les chiffres avant d’automatiser une correction."],
      ["Comment mesurer le temps réellement gagné ?", "Chronomètre la rédaction, la vérification des faits, la correction et la mise en ligne. Compare le total à celui d’une révision manuelle de même portée."],
    ],
    next: ["Préparer un rapport de suivi", "/rapport-seo-automatique"],
  }],
  ["audit-seo-quebec-instantane", {
    revision: "2026-08-13T08:29:44.035938+00:00",
    title: "Audit SEO rapide au Québec pour vérifier le titre et le H1",
    h1: "Vérifie le titre et le H1 de ta page d’accueil",
    lead: "Entre ton domaine pour lire le titre, le premier grand titre et la description que Gridar a pu récupérer. Utilise le résultat pour repérer une information absente ou trop vague.",
    start: ["Vérifier mes balises", "#outil"],
    steps: [
      ["FileText", "Titre de la page", "Le titre de l’onglet identifie-t-il le service et l’entreprise ? Relis-le sans regarder le logo."],
      ["Eye", "Titre visible", "Le H1 précise-t-il ce que la personne peut faire ici ? Compare-le à la promesse du titre de l’onglet."],
      ["Search", "Description", "La description propose-t-elle une étape concrète qui existe sur la page, comme consulter les disponibilités ?"],
    ],
    body: `## Exemple de correction pour une entreprise de Québec

Un atelier fictif a pour titre « Accueil » et pour H1 « Bienvenue ». Un visiteur qui cherche à faire réparer une roue ne sait pas encore si l’atelier accepte ce travail.

- Pour le **titre**, essaie « Réparation de vélos à Québec | Atelier du Parc ».
- Pour le **H1**, essaie « Fais réparer ton vélo à Québec ».
- Pour la **description**, essaie « Consulte les services de réparation de roues et les heures de dépôt à notre atelier de Québec. »

Ces textes ne conviennent que si l’atelier propose ces services et affiche ses heures. Remplace les exemples par des faits vérifiables sur ton site.

## Une balise manque au rapport

Ouvre la page dans un navigateur et cherche le texte dans le code source initial. Si le titre apparaît seulement après chargement du JavaScript, compare le HTML rendu dans l’inspection d’URL de Search Console. Une lecture incomplète du robot de Gridar ne suffit pas à prouver que Google ne voit rien.

Pour élargir le diagnostic à la navigation et au contenu d’une page de service, consulte la [liste de vérifications locales au Québec](/audit-seo-gratuit-quebec).`,
    questions: [
      ["Pourquoi le rapport montre-t-il encore mon ancien titre ?", "Un résultat récent peut être réutilisé. Contrôle d’abord le code en ligne et vérifie que tu as publié sur le même domaine."],
      ["Puis-je vérifier un article précis ?", "Ce formulaire examine l’accueil du domaine. Pour un article, inspecte son adresse complète dans Google Search Console."],
    ],
    next: ["Voir un exemple de rapport", "/audit#exemple-rapport"],
  }],
  ["logiciel-seo-local-quebec", {
    revision: "2026-07-04T04:09:19.688969+00:00",
    title: "Logiciel SEO local au Québec pour comparer deux villes",
    h1: "Dans quelle ville tes clients trouvent-ils ton site ?",
    lead: "Une recherche de dépannage peut mener à ta page de service à Laval et à ton accueil à Montréal. Sépare les résultats Web de la fiche Google pour savoir où intervenir.",
    start: ["Vérifier une ville", "/suivi-position-google-canada"],
    steps: [
      ["MapPin", "Ville", "Garde la même recherche dans les deux villes. Si tu changes aussi le mot-clé, tu perds le point de comparaison."],
      ["Globe", "Site Web", "Relève la première URL de ton domaine et le nombre de résultats examinés. Une absence ne donne pas le rang exact."],
      ["Search", "Carte", "Note séparément la présence de ta fiche d’établissement dans Google Maps et les actions qui en découlent."],
    ],
    body: `## Choisir la bonne correction pour chaque ville

Prenons une entreprise qui répare des portes de garage à Laval et à Montréal. Elle reçoit des appels depuis les deux villes, mais ses demandes en ligne viennent surtout de Laval.

### Ton site ressort, mais la mauvaise page apparaît

Si la recherche mène à l’accueil, suis le parcours jusqu’au formulaire sur un téléphone. La page précise-t-elle les quartiers desservis, les heures et les frais de déplacement ? Rends la réponse accessible depuis la page qui reçoit déjà la visite.

### Ta fiche ressort, mais les appels restent rares

Vérifie le numéro, les horaires et le service principal sur la fiche. Compare ensuite les appels et les demandes d’itinéraire à périodes équivalentes. Les clics sur un résultat Web se suivent séparément.

### Tu ne vois ni la fiche ni le site

Vérifie d’abord que le service est bien disponible dans cette ville et que l’adresse de la page est indexée. Ajoute une précision locale quand elle change la décision du client. Une zone de déplacement, un chantier documenté ou une différence de délai peuvent le justifier.

Le [vérificateur local de Gridar](/suivi-position-google-canada) couvre dix villes du Québec. Pour suivre les impressions dans tout le pays, utilise le [guide Search Console pour le Canada](/blog/suivi-de-position-google-au-canada-la-methode-fiable-pour-savoir-ou-tu-rankes-vraiment).`,
    questions: [
      ["Le rang affiché correspond-il à Google Maps ?", "Le vérificateur affiche les résultats naturels du Web. Pour une fiche d’établissement, relève séparément sa présence sur la carte."],
      ["Faut-il une page pour chaque municipalité ?", "Si le service et les conditions sont les mêmes, une seule page qui décrit la zone couverte peut suffire. Une nouvelle page doit répondre à une question locale distincte."],
    ],
    next: ["Examiner ma page d’accueil", "/audit"],
  }],
  ["logiciel-seo-pme-quebec", {
    revision: "2026-07-04T02:35:22.092226+00:00",
    title: "Logiciel SEO pour PME au Québec et routine hebdomadaire",
    h1: "Un premier suivi SEO pour ta PME au Québec",
    lead: "Tu as une heure par semaine pour ton site ? Choisis un service rentable, trouve la page que tes clients lisent et corrige ce qui les empêche de demander un devis.",
    start: ["Examiner mon site", "/audit"],
    steps: [
      ["Target", "15 minutes pour choisir", "Pars d’une question entendue pendant un appel. Retrouve la recherche et la page correspondantes dans Search Console."],
      ["PenLine", "30 minutes pour corriger", "Ajoute une réponse vérifiée à côté du service. Conserve la date et le texte initial pour savoir ce qui a changé."],
      ["CheckCircle2", "15 minutes pour tester", "Sur un téléphone, retrouve l’information puis ouvre le formulaire. Vérifie que le numéro et les heures sont encore exacts."],
    ],
    body: `## Exemple de semaine pour un atelier de cuisine

Une petite entreprise de Trois-Rivières reçoit souvent la question « Est-ce que la prise de mesures est incluse ? ». Le devis mentionne la réponse, mais les visiteurs ne la voient pas avant de demander une soumission.

**Décision de la semaine.** La personne responsable des devis confirme ce qui est inclus, les cas facturés à part et le territoire couvert. L’équipe publie cette réponse sur la page de service existante, juste avant le formulaire.

**Preuve à conserver.** Note les dates, l’URL, le nombre de demandes pour ce service et les appels portant encore sur les frais de déplacement. Une baisse des questions répétitives peut être utile même si le nombre total de visites varie peu.

## La fiche de travail à recopier

- Service choisi et question du client.
- Page trouvée dans les résultats, requête et période observée.
- Réponse approuvée, nom de la personne qui la valide et date de mise en ligne.
- Demandes pertinentes avant et après la modification.

Si une seule personne gère ces tâches, commence par [les outils gratuits](/tools). Si la relecture devient le travail principal, examine [ce que tu peux automatiser](/seo-automatique-quebec). Pour une équipe qui hésite entre deux abonnements, utilise la [grille de choix d’un logiciel SEO](/logiciel-seo-quebec).`,
    questions: [
      ["Comment démarrer sans données Search Console ?", "Pars des demandes reçues par téléphone ou par courriel. Vérifie la page qui décrit le service, puis commence à conserver les dates et les URL des mises à jour."],
      ["Quand faut-il revoir la page ?", "Vérifie tout de suite le fonctionnement du formulaire. Pour le référencement, attends que Google ait relu la page et compare deux périodes de même durée."],
    ],
    next: ["Comparer les coûts mensuels", "/calculateur-prix-outils-seo-canada"],
  }],
  ["logiciel-seo-quebec", {
    revision: "2026-07-04T02:11:55.794048+00:00",
    title: "Logiciel SEO au Québec | Grille de choix en français",
    h1: "Comment choisir un logiciel SEO au Québec ?",
    lead: "Essaie deux outils sur la même page de ton site. Note ce que chacun détecte, ce que tu peux vérifier toi-même et le temps nécessaire pour publier la correction.",
    start: ["Essayer les outils gratuits", "/tools"],
    steps: [
      ["Languages", "Français du Québec", "Compare les formulations proposées aux mots de tes clients. Vérifie que les noms des services et les conditions restent exacts."],
      ["Globe", "Données canadiennes", "Cherche la date du relevé, le pays, la langue et la zone observée. Une moyenne nationale et une recherche locale ont deux usages distincts."],
      ["Layers", "Travail en équipe", "Demande à une autre personne de retrouver le problème et de confirmer la correction sans explication orale."],
    ],
    body: `## Une grille de comparaison sur dix points

Pour chaque question, accorde deux points si tu obtiens une preuve exploitable, un si une vérification supplémentaire suffit et zéro si tu ne peux pas vérifier le résultat.

1. **Diagnostic.** Le rapport identifie-t-il la page, le champ concerné et sa valeur actuelle ?
2. **Recherche.** Peux-tu reproduire un relevé sur le même marché et retrouver l’URL classée ?
3. **Contenu.** Peux-tu corriger une section en conservant les prix et les engagements confirmés ?
4. **Suivi.** Peux-tu retrouver l’état initial, la date de modification et les clics après publication ?
5. **Coût.** Connais-tu le coût mensuel complet, y compris les accès et les outils à conserver ?

### Comment lire deux scores identiques

Deux logiciels peuvent obtenir huit points sur dix. Si une fonction indispensable manque à l’un des deux, le total ne compense pas cette lacune. Pour un commerce de proximité, vérifie en priorité la distinction entre [résultats locaux et Google Maps](/logiciel-seo-local-quebec). Pour une équipe qui étudie les domaines référents, commence par la [comparaison Gridar et Ahrefs](/gridar-vs-ahrefs-quel-outil-seo-pour-le-quebec).

### Comparer le temps et le prix

Chronomètre une correction du début à la fin, relecture incluse. Entre ensuite les dépenses que tu conserverais dans le [calculateur de prix des outils SEO au Canada](/calculateur-prix-outils-seo-canada). Si tu n’as qu’une heure par semaine, teste aussi la [routine SEO pour PME](/logiciel-seo-pme-quebec).`,
    questions: [
      ["Quelle page faut-il utiliser pour l’essai ?", "Prends une page de service dont tu connais les tarifs et les demandes reçues. Tu pourras juger la précision des recommandations."],
      ["Quel résultat conserver après l’essai ?", "Garde l’adresse de la page, le diagnostic, la correction proposée et un relevé daté. Tu pourras refaire le test lorsque ton site évoluera."],
    ],
    next: ["Faire un premier audit", "/audit"],
  }],
  ["audit-seo-gratuit-quebec", {
    revision: "2026-06-10T03:01:38.417767+00:00",
    title: "Audit SEO gratuit au Québec | Vérifications locales",
    h1: "Audit SEO gratuit pour ton entreprise au Québec",
    lead: "Lance une analyse de ton accueil. Vérifie ensuite si un client de ta région peut trouver le bon service, connaître les conditions et te joindre depuis son téléphone.",
    start: ["Lancer l’audit gratuit", "#outil"],
    steps: [
      ["MapPin", "Territoire desservi", "Compare les villes indiquées sur le site avec les demandes que tu acceptes. Précise les frais si les conditions changent selon le secteur."],
      ["FileText", "Service offert", "Lis le titre et le H1 détectés. Un client peut-il reconnaître son problème sans connaître le nom de ton entreprise ?"],
      ["CheckCircle2", "Prise de contact", "Teste le bouton d’appel et l’accès au formulaire sur mobile. Vérifie que les horaires sont cohérents avec ta fiche d’établissement."],
    ],
    body: `## Comment passer du rapport à une correction locale

Un service de réparation de thermopompes dessert Longueuil et Boucherville. Sa page d’accueil indique seulement « Rive-Sud ». Même avec de bonnes balises, une personne qui habite à Boucherville peut hésiter à demander une visite.

**Si la ville manque**, confirme la zone avec l’équipe et précise les municipalités couvertes près de la demande de rendez-vous. Ajoute les frais de déplacement seulement lorsqu’ils sont connus.

**Si le bon service se trouve sur une autre page**, ouvre la page d’accueil sur un téléphone et suis le lien vers la réparation. Le visiteur doit pouvoir distinguer réparation, installation et entretien.

**Si le formulaire reste vide**, vérifie les champs obligatoires et la destination des demandes. Une page qui gagne des impressions ne règle pas un formulaire qui échoue.

## Qu’est-ce que l’audit peut confirmer ?

Le rapport indique ce que le robot a pu lire sur l’accueil. Un champ absent ou un score partiel mérite une vérification. Compare le titre détecté à celui du site avec le [contrôle du titre et du H1](/audit-seo-quebec-instantane).

Le territoire desservi et les heures réelles nécessitent une vérification auprès de ton équipe. Pour la visibilité, mesure séparément [le classement naturel par ville](/suivi-position-google-canada) et la fiche d’établissement sur la carte.

Garde l’URL, la date de correction et le nombre de demandes pertinentes. Compare ces chiffres à ceux d’une période de saison comparable.`,
    questions: [
      ["Faut-il fournir un courriel pour commencer ?", "Tu peux lancer le diagnostic initial avec ton domaine. L’accès à certaines parties du rapport détaillé peut demander un courriel."],
      ["Un score élevé garantit-il une place dans les trois premiers résultats ?", "Non. Le score porte sur les éléments mesurés. Utilise les requêtes, les pages et les clics de Search Console pour vérifier la visibilité réelle."],
      ["L’audit porte-t-il sur toutes mes pages ?", "Le formulaire commence par la page d’accueil. Vérifie séparément la page de service qui reçoit les visites et les demandes."],
    ],
    next: ["Comprendre le rapport d’audit", "/blog/audit-seo-gratuit-quebec-ce-que-ca-revele"],
  }],
]);

export function reviewedLanding(source: Landing | null): Landing | null {
  if (!source || source.language !== "fr") return source;
  const edit = editions.get(source.slug);
  if (!edit || source.updated_at !== edit.revision) return source;
  return {
    ...source,
    title: edit.title,
    h1: edit.h1,
    hero_subtitle: edit.lead,
    meta_description: edit.lead,
    hero_cta_text: edit.start[0],
    hero_cta_url: edit.start[1],
    value_props: edit.steps.map(([icon, title, description]) => ({ icon, title, description })),
    body_markdown: edit.body,
    faq: edit.questions.map(([question, answer]) => ({ question, answer })),
    social_proof: [],
    schema_type: "WebPage",
    schema_jsonld: {},
    cta_bottom_text: edit.next[0],
    cta_bottom_url: edit.next[1],
  };
}
