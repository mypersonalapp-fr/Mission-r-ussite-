# MR-FR-055E — Production écrite CE1

## Périmètre réalisé

Accès : Accueil → Français → Écriture (CE1). La grammaire, la conjugaison,
l’orthographe et la lecture existantes restent accessibles. Aucun acquis des
modules antérieurs n'est remplacé. Les écritures et les brouillons sont
enregistrés dans les données locales du profil existant ; aucune transmission
vers un service de correction externe.

Les 16 compétences sont inscrites dans cinq groupes : copier, construire,
relier, raconter/décrire, relire/améliorer. Chaque compétence possède une
mini-leçon, un exemple, un parcours scolaire et un parcours avancé
(débloqué après validation du scolaire), 5 entraînements, 5 évaluations et
3 nouvelles évaluations distinctes. Les ateliers libres utilisent une zone
de saisie, jamais des QCM. Le seuil de validation est de 90 % ; les séries
de 5 ou 3 nécessitent donc toutes les réponses validées.

| Référence | Réalisation |
| --- | --- |
| 055E-01 | Copie de mots et groupes de mots ; respect accents et lettres |
| 055E-02 | Copie de phrases, ponctuation, espaces et lignes |
| 055E-03 | Construction de phrases à partir de groupes, ordres admissibles multiples |
| 055E-04 | Production à partir d'une image pictographique |
| 055E-05 | Complétion libre à partir d'un début et variantes reconnues |
| 055E-06 | Enrichissement d'une phrase par une ou deux précisions |
| 055E-07 | Enchaînement, pronoms, suppression des répétitions |
| 055E-08 | Connecteurs de temps, cause, opposition, conséquence |
| 055E-09 | Description de personne, animal ou lieu |
| 055E-10 | Récit d'action ou d'événement |
| 055E-11 | Trois images pictographiques ordonnées, récit de 3 ou 4 phrases |
| 055E-12 | Suite d'un début d'histoire |
| 055E-13 | Petit texte cohérent : début, développement, fin |
| 055E-14 | Lettre, invitation, liste, recette, consigne, dialogue, message, affiche, récit, poème, etc. |
| 055E-15 | Correction écrite, accents, accords, conjugaison et ponctuation |
| 055E-16 | Réécriture/amélioration d'un premier texte |
| 055E-17 | Évaluation, relecture guidée, critères, reprise ciblée et nouvelle évaluation |
| 055E-18 | Audit structurel, navigateur et non-régression |

## Correction et limites explicites

- 416 activités : 160 entraînements, 160 évaluations et 96 réévaluations,
  dont 312 activités libres/semi-guidées, 52 copies, 26 constructions de
  phrase et 26 corrections. 247 formulations explicitement reconnues
  ont été vérifiées par l'audit. Les formulations alternatives non
  pré-enregistrées ne sont pas déclarées fausses par comparaison littérale.
- La copie exige les lettres et signes ; les variations typographiques
  d'apostrophe et d'espace avant ponctuation sont neutralisées ;
  les retours à la ligne exigés sont conservés.
- Les contrôles de surface signalent les majuscules, ponctuation, nombre
  de phrases et de mots, groupes donnés ou début de phrase. Ce sont des
  indices de relecture, pas un jugement de cohérence ou de grammaire complet.
- Un écrit libre non reconnu est **en attente de relecture** jusqu'à la
  validation explicite des trois critères par un adulte : respect du
  sujet, intelligibilité/cohérence, orthographe/accords/conjugaison.
  Les listes, affiches et poèmes disposent de critères adaptés.
  Cette relecture locale n'est pas une authentification de l'adulte.
  Les modèles éventuels ne sont révélés qu'après la saisie.
- Une évaluation insuffisante mène à une reprise basée sur les critères
  manqués, à une version retravaillée conservée, puis à une série différente
  de trois sujets. L'historique et les versions sont conservés dans le portfolio.
  En cas de nouveaux échecs, les mêmes sujets de réévaluation peuvent être
  retravaillés ; pas de génération illimitée annoncée.
- La saisie au clavier n'évalue pas le geste manuscrit, la cursive, ni la
  vitesse de copie sur papier. La correction sémantique automatique de toute
  rédaction ouverte n'est pas prétendue.

Référence pédagogique : [programme français cycle 2, BO du 31 octobre 2024,
en vigueur à partir de la rentrée 2025](https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A)
et [ressources d'accompagnement Éduscol](https://eduscol.education.gouv.fr/4740/ressources-d-accompagnement-du-programme-de-francais-au-cycle-2).

## Recette reproductible

Audit : `node tests/mr-fr-055e-audit.cjs`. Recette navigateur :
`PLAYWRIGHT_CHROMIUM_EXECUTABLE=/chemin/chromium python tests/test_mr_055e.py`.
GitHub Actions : trois audits (055C/D/E) et trois recettes Playwright.

Résultats locaux sur Chromium 131, profils fictifs et textes synthétiques :
- 32 niveaux (16 scolaires, 16 avancés).
- 416 réponses réelles dans les zones de saisie : 160 entraînements,
  160 évaluations, 96 réévaluations ; échec volontaire sur chaque évaluation,
  32 révisions écrites ; 268 décisions de grille adulte **simulées**.
- Déblocage, refus des vides, conservation du brouillon après rechargement,
  absence de validation d'un écrit libre avant la relecture, historique,
  portfolio, retour vers le français existant, 6 largeurs (320/375/390/
  428/768/1024 px), console et requêtes locales contrôlées.
- 055C : 130 niveaux, 2 600 réponses via DOM, aucune erreur réseau/script.
- 055D : 812 réponses navigateur, six lectures chronométrées et deux séances
  historiques contrôlées, données préservées, six largeurs, aucune erreur.
- Les simulations de relecture ne certifient pas la qualité de chaque
  production d'enfant ; pas de test sur un enfant ni de Safari iPhone réel.

Validation du déploiement : à effectuer après accord de publication.
