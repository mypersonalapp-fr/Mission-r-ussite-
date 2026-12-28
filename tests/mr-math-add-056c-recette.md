# MR-MATH-056C — Addition et soustraction CE1

Chantier pédagogique distinct de l’ancien fichier technique mr-math-056c.js (variété des exercices). Candidat test exclusivement, basé sur l’intégration vérifiée eee6bfbc74b473bc19a8ca89da9853e308bc414e (CI précédente réussie). Aucune migration, aucune modification main/production ni effacement de données.

## Programme de référence

[Bulletin officiel n°41 du 31 octobre 2024, arrêté du 22 octobre 2024, annexe 4 — programme de mathématiques cycle 2](https://www.education.gouv.fr/sites/default/files/document/Annexe%204%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20du%20cycle%202-403821.pdf), applicable depuis la rentrée 2025-2026. Vérification des pages 13–14 du PDF : calculs entiers jusqu’à 1 000, addition posée reprise tôt dans l’année, introduction de la soustraction posée au plus tard en période 3, alignement des rangs et addition de deux ou trois nombres entiers à un, deux ou trois chiffres. Un seul algorithme de soustraction est enseigné ici, par échanges. Le calcul mental reste une méthode choisissable ; les compétences de pose, de déplacement et de manipulation sont évaluées par des actions correspondantes. Les séries historiques de faits numériques et les méthodes complémentaires distinctes restent accessibles. La fluence chronométrée du BO est un objectif d’entraînement, pas une mesure de performance réelle d’un enfant obtenue par cette recette automatisée.

## Chantiers réalisés

| Références | Contenu et preuve |
|---|---|
| 01–02 | Comprendre l’addition et la soustraction dans des situations concrètes, choisir opération et donner résultat. |
| 03 | Choisir le signe +, − ou = dans une égalité. |
| 04–05 | Réunir des collections et retirer réellement des objets ; groupements en matériel de numération si la quantité est plus grande. |
| 06–07 | Droite graduée : avancer ou reculer, sélectionner longueur et direction du saut ; +1/−1 puis dizaines et unités ; erreur détectée avant progression. |
| 08–09 | Décomposer les valeurs de même rang et calculer par morceaux. |
| 10–11 | Ajouter/retirer des dizaines et des centaines. |
| 12 | Comprendre la retenue, écrire le chiffre et la retenue ; possibilité de manipuler un calcul non noté. |
| 13–16 | Alignement des rangs, addition sans/avec une ou plusieurs retenues et addition de trois termes. |
| 17–21 | Échanges conservatifs, soustraction posée sans échange, avec un ou plusieurs échanges, cas traversant des zéros. |
| 22–26 | Inverse, nombres manquants, commutativité, estimation avec règle de l’arrondi, vérification. |
| 27–29 | Problèmes additifs, soustractifs et deux opérations avec résultats intermédiaires. |
| 30 | Bilans cumulatifs, évaluation et remédiation ciblée ; trois variantes de 10 questions distinctes. |
| 31 | Audit indépendant, recette fonctionnelle navigateur, contrôles d’affichage, non-régression. |

Le catalogue contient exactement 60 nouveaux niveaux : 29 compétences et un bilan dans chacun des deux parcours. Scolaire obligatoire, avancé facultatif (prérequis du scolaire correspondant, non l’inverse). Période 1 : sens, signes, collections, droites, principe de retenue et addition simple ; P2 : décomposition et valeurs de rang, retenue ; P3 : plusieurs retenues, trois termes et soustraction posée ; P4 : plusieurs échanges, zéros, relation inverse, complément, commutativité et estimation ; P5 : vérification, problèmes et bilan. Au total, 277 cours maths actifs (184 scolaires, 93 avancés) dont 51 numération. L’indicateur global CE1 ne compte plus les archives ni les anciennes coches comme des validations mesurées.

## Différences pédagogiques

- 2 exemples illustrés, 3 applications guidées, 5 entraînements et 3 banques séparées de 10 évaluations par niveau, 5 reprises ciblées.
- 2 700 supports distincts : 120 exemples, 180 guidages, 300 entraînements, 1 800 questions évaluées et 300 reprises. Les prompts normalisés sont tous distincts. Audit recalcule indépendamment chaque résultat, trace, chiffre et retenue/échange : 1 373 additions et 1 231 soustractions sur les supports simples, 96 situations à deux opérations ; vérifie le champ 0–1 000, les six références et les quotas.
- Alignement d’abord par sélection visuelle des rangs. Les retenues et échanges doivent être renseignés dans chaque colonne avant validation. Mauvais alignement, retenue, échange ou direction identifiés par la télémétrie de l’évaluation ; impossible de valider seulement en entrant le résultat final lorsque les étapes sont exigées. Les exemples montrent les quantités exactes, la retenue dans sa colonne, les changements de valeur après échange. Les mouvements pédagogiques sont déclenchés uniquement par action enfant réussie et respectent le réglage de réduction des animations. Pas de mouvement autonome de décor.
- Les problèmes demandent le sens de l’opération et le résultat ; les problèmes à étapes demandent les deux réponses intermédiaires. Les exemples peuvent montrer la réponse, les évaluations ne la révèlent pas avant les actions/validation.
- 8/10 ne certifie pas ; 9/10 ou 10/10 avec toutes les étapes complètes certifie. Les erreurs sont enregistrées au premier essai. Reprise ciblée hors notation, nouvelle banque après échec ou interruption, ancien acquis conservé.

## Données et anciennes versions

28 anciennes entrées additives exclusivement remplacées (sens, calcul en ligne, posé, valeurs de rang, égalités à trou, problèmes additifs simples) sont retirées du catalogue actif ; les anciennes missions et résultats demeurent en banque, avec redirection depuis la reprise historique. Les modules mixtes de calcul ou résolution de problèmes, schémas en barres distincts, compléments spécifiques, jeux de fluence et autres opérations ne sont pas supprimés. Les correspondances indiquent une orientation pédagogique, jamais une certification automatique.

## Recette et preuves

- Audit indépendant Node MR-MATH-056C : PASS 60 niveaux et 2 700 supports, 2 700 prompts uniques, 28 anciennes entrées masquées, 277 actives, prérequis acycliques et scolaires seulement. Les 14 audits généraux déjà passés sur cette intégration. Kit visuel opérations addition/soustraction : audit indépendant de plus d'un million de traces numériques et recette 264 résolutions, six tailles, strict des actions/erreurs.
- Recette complète Chromium : PASS 60/60 (30 scolaires et 30 avancés), 600 réponses évaluées, 180 guidages, 300 entraînements et 120 exemples affichés ; 12 rechargements, données préexistantes identiques. Les échecs 8/10 sur la compréhension puis sur alignement/retenue, échanges et direction n'accordent aucun nouvel acquis ; une acquisition précédente reste conservée. La reprise ciblée ne change pas la preuve ; formes B0/B1/B2 non communes et interruption suivie d’une autre banque. La première tentative de responsive avait compté un bouton interne caché (rectangle 0×0), puis une coquille de sélecteur avait interrompu l’automatisation : corrigés et relance réelle PASS.
- Responsive : PASS sur 192 configurations (320, 375, 390, 428, 768, 1024 px × quatre univers effectivement choisis via Profil × huit types d’activités, y compris les objets réellement manipulables), sans débordement horizontal et zones de commande visibles au moins 44 px. Une seconde sonde dédiée a reproduit les 192 écrans, contrôle également la position horizontale de chaque commande. Les routes CP, CE2, français, culture, histoires restent accessibles.
- Conformité calendrier final BO : audit 2 700 recalculé après changement des périodes 12/13/14 et ajout de termes à trois chiffres dans 16 scolaire. Les huit niveaux 12/13/14/16 des deux parcours ont été rejoués sur la version finale dans une fixture de prérequis fictive : **8/8 PASS**, 80 réponses évaluées, 24 guidages, 40 entraînements et 16 exemples ; aucune acquisition cible injectée.
- Numération préalable : PASS 48/48, 480 évaluations, 144 guidages, 240 entraînements, 96 exemples, 12 réouvertures, 144 écrans six tailles × quatre univers, copies historiques intactes. 204 empreintes anciennes maths comparées exactement.
- Français : comparaison MR-FR-057 PASS stricte contre le main publié après nettoyage, 257 anciens identifiants retirés toujours absents, exactement 141 nouveaux identifiants maths au total depuis le nettoyage, 552 niveaux français inchangés, toutes signatures complètes des missions hors maths identiques, profils secondaires/remédiations/redirections/CP/CE2 protégés. Recette exhaustive française PASS 552/552 (276 scolaires +276 avancés), 10 200 contrôles de réponse réels dans le navigateur : cœur 8 800, lecture 560, écriture 320, lexique 240, oral 280 sur critères instrumentés ; durée 388,55 s, persistance après réouverture.
- Captures réelles 390 px, références exactes et reproductibles avec tests/capture_mr_math_add_056c.py : [5 + 3 pommes](../docs/recette/mr-math-add-056c/01-pommes.jpg), [7 + 4 droite](../docs/recette/mr-math-add-056c/02-droite.jpg), [34 + 25 décomposition](../docs/recette/mr-math-add-056c/03-decomposer.jpg), [47 + 28 retenue](../docs/recette/mr-math-add-056c/04-retenue.jpg), [700 − 296](../docs/recette/mr-math-add-056c/05-zero-700.jpg), [904 − 58](../docs/recette/mr-math-add-056c/06-zero-904.jpg). Les fixtures de prérequis ne sont utilisées que pour ouvrir les captures, pas pour déclarer une acquisition.

## Limites / retour arrière

La recette en Chromium utilise des profils fictifs et renseigne les réponses attendues par les contrôles effectivement visibles ; ce n’est ni une mesure de réussite d’un enfant réel ni une mesure de prononciation/fluence humaine. iPhone physique/WebKit non testés. Les traces visuelles, l’interaction, la notation et la progression sont vérifiées ; le succès intégral de tous les autres chantiers maths n’est pas déduit de ce seul résultat. Recette CI exacte de la branche test requise avant décision de publication. Les fichiers d’origine et les données de tous profils restent conservés ; revenir à eee6bfbc sur la branche test en cas de problème, jamais réinitialiser les acquis.
