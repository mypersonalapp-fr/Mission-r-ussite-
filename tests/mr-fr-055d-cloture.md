# MR-FR-055D — Lecture et compréhension CE1

Base conservée : b052cbcc0e5aebe0f5155a85fc9d8f86742f27e8 (MR-FR-055C). Écran accessible depuis Accueil → Français → Lecture. Les missions de lecture préexistantes, les 20 listes de fluence et leurs clés de sauvegarde restent utilisables. Aucune remise à zéro, aucune modification du moteur d'orthographe et de dictée.

## Chantiers réalisés

| Référence | Contenu intégré |
|---|---|
| 055D-01 | Lire les syllabes, graphèmes et mots, sans deviner. |
| 055D-02 | Lire avec aisance, respecter signes, groupes de souffle et liaisons ; 6 lectures de textes chronométrées accompagnées en plus des 20 listes existantes. |
| 055D-03 | Comprendre une consigne simple, identifier l'action demandée. |
| 055D-04 | Suivre plusieurs consignes, actions et ordre. |
| 055D-05 | Comprendre les phrases, leurs relations de sens et référents. |
| 055D-06 | Comprendre de petits textes cohérents et leur idée principale. |
| 055D-07 | Identifier personnages, lieux et actions. |
| 055D-08 | Retrouver les informations écrites. |
| 055D-09 | Déduire l'implicite à partir d'indices suffisants. |
| 055D-10 | Reconstituer la chronologie. |
| 055D-11 | Reconnaître émotions et intentions à partir du texte. |
| 055D-12 | Déduire le sens d'un mot grâce au contexte. |
| 055D-13 | Choisir une reformulation fidèle et un résumé pertinent ; invitation à reformuler à voix haute. |
| 055D-14 | Comprendre récits, textes documentaires, consignes, recettes, invitations, poèmes et autres genres. |
| 055D-15 | Mini-leçons, entraînements, évaluations sans audio ni correction anticipée, reprises personnalisées à partir des erreurs, nouvelles évaluations, historique local et reprise d'une séance interrompue ; validation ≥ 90 %. |
| 055D-16 | Audit structurel, recette Chromium réelle, tests de régression de 055C et contrôle d'affichage à six largeurs. |

14 compétences, chacune distinctement déclinée en parcours scolaire et avancé (28 niveaux) : 280 entraînements + 280 questions d'évaluation + 140 questions de réévaluation, soit 700 supports originaux distincts. Les 10 questions d'entraînement et 10 d'évaluation sont disjointes par parcours. En cas d'échec, la reprise cible les questions manquées et la réévaluation utilise 5 exemples nouveaux. Le seuil de 90 % exige 9/10 ou 5/5. En cas d'échec de nouvelle tentative, la reprise est suivie d'une évaluation de 10 questions. Les acquis validés sont conservés.

Le repère officiel de fin de CE1 de 70 mots correctement lus par minute concerne **un texte adapté**, non une liste de mots. Références : [programme de français du cycle 2, BO n°41 du 31/10/2024](https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A) et [livret d'accompagnement CE1, Éduscol](https://eduscol.education.gouv.fr/sites/default/files/document/2026livretaccompagnementfrace1pdf-123917.pdf). L'avancé est un approfondissement, pas une exigence scolaire supplémentaire.

Les 20 listes préexistantes comptent désormais des **entrées** (certaines contiennent plusieurs mots) et distinguent la durée effective ; les compteurs ne peuvent pas dépasser le nombre d'entrées, l'historique est conservé. Pour les six nouveaux textes, l'adulte indique le dernier mot lu et les erreurs ; la mesure utilise la durée et les mots séparés par des espaces. La note de compréhension est séparée. Le chronomètre n'enregistre pas la voix et ne juge pas la prononciation. Il ne s'agit pas d'une passation officielle standardisée ; les tests QCM n'évaluent pas automatiquement une expression orale libre.

## Recette exécutée

- `node tests/mr-fr-055d-audit.cjs` : 700 supports uniques, 280/280/140 questions complètes, trois propositions distinctes et clé valide, 20 listes préservées. Syntaxe des scripts et des scripts inline : OK.
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/tmp/chromium python tests/test_mr_055d.py` : 28 niveaux ouverte via les contrôles réellement rendus, 812 réponses (280 entraînement, 280 évaluation, 112 reprises ciblées d'erreurs, 140 nouvelles évaluations). Pour chacun des 28 niveaux : échec volontaire au premier essai, reprise ciblée, nouvel échec à l'évaluation, nouvelle reprise et évaluation réussie ; blocage de l'avancé avant validation scolaire, reprise après rechargement, conservation des acquis préexistants, 6 lectures de texte et 2 séances historiques de liste testées à l'aide de l'horloge de navigateur, erreurs supérieures au nombre tenté refusées. Largeurs 320, 375, 390, 428, 768, 1024 px : pas de débordement horizontal du module. Pas d'erreur de script ni de ressource locale principale en échec.
- `node tests/mr-fr-055c-audit.cjs` : réussi ; `python tests/test_mr_055c.py` : 130 niveaux, 2 600 réponses dans Chromium ; non-régression réussie.
- La navigation est effectuée sur une session CE1 fictive localement, sans enfant réel. Les réponses de contrôle sont déduites des clés de la banque pour tester l'exécution de l'application ; la qualité des contenus a été relue séparément. Le test de voix réelle sur iPhone n'est pas réalisé.

## Fichiers

`index.html` (raccord et correction fluence existante), `mr-lecture-055d.js` (écrans et progression), `mr-lecture-055d-data.js` (banques), tests et workflow QA. Aucun changement de base de données. Annuler le commit de cette intervention rétablit l'ancien écran et ne détruit pas les anciennes clés de progression.
