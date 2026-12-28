# MR-MATH-056E — Division, partage et groupement CE1

Candidat de test exclusivement, basé sur la multiplication MR-MATH-056D (commit GitHub `c05d0a792f021c247f46c3fbd3b051b692ab9e81`). Aucun changement de main/production ni effacement de données élèves.

## Programme et progression pédagogique

Le [programme officiel de mathématiques cycle 2, annexe 4 du BO du 31 octobre 2024](https://www.education.gouv.fr/sites/default/files/document/Annexe%204%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20du%20cycle%202-403821.pdf), applicable depuis la rentrée 2025, prévoit en CE1 le sens des problèmes multiplicatifs, le partage, les facteurs manquants et les moitiés. L'écriture formelle avec ÷ est explicitement attendue au CE2 : les compétences 11, 12 et 24 sont donc proposées en approfondissement facultatif seulement, et le scolaire travaille les égalités multiplicatives et les situations concrètes, sans division posée. Dans les deux parcours, on distingue parts d'une collection et fraction d'un tout, sans confondre les fractions avec des groupes d'objets non divisibles. Les fractions restent un domaine distinct.

| Références | Contenu |
|---|---|
| 01–06 | Partage équitable, distribution réelle, groupes de taille connue, quantité par groupe et nombre de groupes. |
| 07–10 | Choisir le sens de la situation, dessin, schéma et retraits successifs sur une droite. |
| 11–12 | Symbole et écriture formelle d'une division, approfondissement. |
| 13–18 | Famille multiplication-partage, moitié, tiers, quart, cinq et dix parts. |
| 19–21 | Tables connues, facteur manquant, partage exact. |
| 22–23 | Reste inférieur au diviseur, manipulation des objets non distribués. |
| 24–25 | Vocabulaire formel en avancé, reconstitution et vérification. |
| 26–28 | Problèmes de partage, de groupement et deux étapes. |
| 29–30 | Bilan cumulatif, banque renouvelée, remédiation ciblée et contrôles. |

55 niveaux (26 scolaires, 29 avancés). Les prérequis scolaires ne nécessitent aucun niveau avancé. Le parcours scolaire utilise notamment les faits multiplicatifs du chantier précédent. Trois niveaux de découverte formelle sont facultatifs, accessibles après validation d'apprentissages scolaires.

## Banque et 4 méthodes de référence

- 2 475 formulations distinctes : 110 exemples, 165 guidages, 275 entraînements, 1 650 évaluations (3 banques de 10 par niveau), 275 activités de remédiation. Les questions sont vérifiées par un audit indépendant du quotient, du reste, de la multiplication inverse, du choix et des résultats à deux étapes. Les phases non notées n'altèrent pas la certification.
- Partage : Paul distribue réellement 12 pommes entre 3 enfants. Chaque action affecte un objet ; un partage non équitable est refusé. L'enfant peut retirer une pièce et corriger.
- Groupement : Paul prépare des sachets de cinq avec 15 pommes. L'enfant construit le premier contenant objet par objet. Le bouton de répétition, disponible après un groupe correctement rempli, crée un seul groupe par action ; les groupes excédentaires, incomplets et les restes faux sont refusés.
- Droite : 12, 9, 6, 3, 0, quatre retraits de 3. La réponse est vérifiée seulement après les retraits possibles. Les positions et le reste sont calculés indépendamment.
- Triangle : 4 × 6 = 24, 6 × 4 = 24, 24 ÷ 4 = 6, 24 ÷ 6 = 4 en avancé ; le scolaire retrouve un facteur sans écriture formelle. Pas de division par zéro.
- Reste : le nombre d'objets encore disponibles est affiché et conservé ; le reste doit être inférieur au diviseur, sans inventer de partage partiel d'un objet. Numération et multiplication sont réinvesties.
- Visuels des quatre univers fixes, personnages et contenants illustrés, clavier numérique, contrôles tactiles. Les objets des dessins correspondent à l'énoncé. Les boutons +1/−1 sont sur chaque carte et aucune animation décorative autonome n'est introduite.

## Recette locale (Chromium, profils fictifs)

- Audit Node PASS 2 475 supports, 55 niveaux, 110/165/275/1 650/275 répartis par phase, prérequis, symbole formel exclu du scolaire ; 100 100 divisions entières indépendamment recalculées.
- Recette fonctionnelle du kit PASS partage réel, groupement réel, droite, triangle et refus du reste incorrect ; 96 configurations (six largeurs × quatre thèmes × quatre méthodes).
- Recette intégrée PASS sur les 55 niveaux, 550 réponses évaluées, 165 guidages, 275 entraînements et 110 exemples via les commandes DOM, 11 rechargements, 192 configurations de 320/375/390/428/768/1024 px dans les quatre univers réellement sélectionnés. Aucun crash ni erreur de console. 8/10 refusé, reprise ciblée sans modification du résultat, variante renouvelée, erreurs de sens, reste et facteur testées. Ancien acquis conservé, statut non certifiant sur le nouveau cours ; acquis de multiplication et français conservés après rechargement. Les captures finales attestent la présentation compacte et les objets exacts.
- 380 cours actifs dans le catalogue, y compris les 48 nouveaux niveaux numération, 60 addition/soustraction, 61 multiplication ; l'ancienne entrée `c-div` est masquée du catalogue, redirigée vers le nouveau partage, ancien historique préservé. Aucun ancien identifiant effacé. Les autres parcours restent inchangés.
- Validation GitHub du commit final à vérifier avant toute publication : workflow inclut les audits, les anciennes recettes isolées de leurs remplacements, les recettes intégrées des trois modules précédents, les 552 niveaux français et la comparaison exacte hors maths.

## Captures réelles, largeur 390 px

[Partage de 12 pommes](../docs/recette/mr-math-div-056e/01-partage-12-pommes.jpg) · [3 sachets de 5](../docs/recette/mr-math-div-056e/02-groupement-15-pommes.jpg) · [4 soustractions de 3](../docs/recette/mr-math-div-056e/03-droite-reculer.jpg) · [Triangle et quatre égalités](../docs/recette/mr-math-div-056e/04-triangle.jpg) · [Partage avec reste](../docs/recette/mr-math-div-056e/05-partage-avec-reste.jpg) · [Distribution en cours](../docs/recette/mr-math-div-056e/06-distribution-en-cours.jpg). Script `tests/capture_mr_math_div_056e.py` ; profils fictifs, prérequis simulés seulement pour l'accès aux captures.

## Limites et retour arrière

Chromium local et CI ; l'iPhone physique/WebKit et l'apprentissage réel d'un enfant ne sont pas déclarés vérifiés. Aucune division posée imposée. Les nouveaux domaines futurs ne sont pas déclarés terminés. Retour arrière test : reprendre la branche `mr-math-mul-056d` validée, sans toucher aux acquis. Pas de mise en production sans autorisation.
