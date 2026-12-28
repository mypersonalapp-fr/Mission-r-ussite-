# MR-MATH — recette intégrée CE1, branche test uniquement

Base de référence : `main` e5dce6e7ae7a55043170429dc85e4b7f72c4ee92 (français nettoyé, navigation, quatre univers fixes). Deltas maths isolés de la chaîne P0/P1/056D/056E/numération. Aucun changement de production, aucune migration, aucune suppression de donnée utilisateur. Nouveau point d'entrée explicite : Mon voyage → Mon année de maths, ou Matières → Maths. Les deux empruntent le même programme. Les illustrations des quatre univers s'appliquent via le profil réel, sans modifier la progression.

## Inventaires et protection

- 580 missions en banque au total contre 499 sur la base de production ; exactement 81 ajouts maths : 5 + 28 + 48. Les 257 identifiants anciens du français supprimés restent absents. Aucune réintroduction de fichier mr-imp.js.
- 245 cours maths actifs de CE1 : 51 de numération (48 nouveaux et 3 exercices historiques spécifiques au rang), 35 anciennes entrées de numération retirées de la navigation active, mais leurs données et preuves historiques sont conservées. Les 204 empreintes des contenus maths antérieurs (base 056D auditée) restent exactes.
- Comparaison navigateur contre le main publié : JSON complet identique pour toute mission hors maths, inventaire annuel français identique (552 niveaux). Le hasard des anciennes banques de vocabulaire est figé **uniquement** pour cette sonde comparative. La recette de réponses emploie les mécanismes réels.
- Conservation vérifiée des clés de progression, des données du deuxième profil, de la remédiation et des anciennes redirections. Aucun acquis historique n'est transformé en certification mesurée sans évaluation.
- 13 audits Node exécutés et réussis (français + maths).

## Recette fonctionnelle avant correction visuelle locale

| Contrôle | Résultat observé |
|---|---|
| P0 validation réelle | PASS : refus 0/5 et 4/5, 5/5 après reprise ; 18/20 validé, 17/20 refusé ; étapes omises, profil vierge, interruption, six tailles, CP/CE2 protégés. |
| P1 diversité | PASS : 106 réponses nouvelles réellement rendues, 132 écrans, 88→0 doublons exacts, 106→0 doublons hors feedback, 16 corrections éditoriales. |
| 056D couverture | PASS : 150 évaluations trois banques, 60 exercices guidés, 10 chaînes collecte→tableau→diagramme, 36 écrans, cinq certifications et anciennes données intactes. |
| 056E progression annuelle | PASS : 280 réponses complètes dont 12 opérations posées et 6 placements d'aiguilles, 78 écrans, cinq périodes, 8/10 refusé, actualisation garde période/domaine/avancé. |
| Numération | PASS : 48/48, 480 réponses évaluées, 144 guidages, 240 entraînements, 96 exemples, 12 rechargements, 8/10 refusé, reprise ciblée non notée, formes B0/B1/B2 non communes, 144 écrans six tailles × quatre univers réellement sélectionnés depuis le profil. |
| MR-FR-057 comparaison | PASS : 257 retraits exacts, 81 nouveaux IDs explicitement attendus, toutes signatures hors maths identiques au main, profils et acquis conservés. |
| MR-FR-057 recette exhaustive | PASS : 552/552 niveaux (276 scolaires et 276 avancés), 10 200 réponses : 8 800 cœur, 560 lecture, 320 production écrite, 240 lexique, 280 oral. Persistance et acquis maths préexistants vérifiés après rechargement. Durée 346,56 s. |
| Navigation | PASS aux six largeurs 320/375/390/428/768/1024 px : menu direct, retour au domaine exact, sept parcours, brouillon et acquis, maths, logique, culture, histoires, jeux. |
| Leçons FR | PASS six largeurs : cours, exemples différents, retour et exercice. |
| Voyage | PASS six largeurs (320/375/390/428/768/1024), quatre univers fixes, deux parcours, carte, maths depuis Mon voyage et Matières, contrôle parent ; trois profils/CP/CE2, rechargement, reprise historique et avancé vérifiés à 390. |
| Actualisation tactile | PASS Chromium 320/375/390/428/768 : menu exact après rechargement, gestes parasites, leçon et brouillon intacts, panne réseau. |

Les recettes P1 et 056E utilisent une interception locale explicite et documentée du seul nouveau module numération pour vérifier leurs routes historiques remplacées, sans modifier la livraison. Leur conformité en version intégrée avec la numération active est vérifiée par l'inventaire, les empreintes exactes, P0/056D, et la recette numération. L'instrumentation 552 expose uniquement la réponse de référence ; les réponses passent par les contrôles réels. L'oral est simulé par critères instrumentés : il ne constitue pas un test de qualité de prononciation humaine.

## Correction de la mini-leçon constatée en vérifiant les captures

La collection de 56 objets était trop haute et l'explication évoquait des plaques/barres alors que de petits objets étaient affichés. L'exemple est compacté (objets statiques seulement : les commandes interactives conservent leur taille tactile) ; la règle affichée explique désormais le dénombrement effectif. Toutes quantités, signatures des questions, réponses et banques restent inchangées. L'audit numération a été relancé et réussi : 48 niveaux, 2 160 supports indépendants, 1 440 évaluations en trois banques, 144 guidages, 240 entraînements, 96 exemples, 240 reprises, 1001 graphies. La première relance du navigateur a été interrompue au niveau 06 par une erreur d'infrastructure Playwright « Resulting promise was garbage collected » (cinq niveaux passés). Le test attend désormais la microtâche de l'observateur : il exige toujours que chaque illustration soit réellement présente dans le DOM. La relance complète sur la correction finale est **réussie** : 48/48, exactement les mêmes 480 évaluations, 144 guidages, 240 entraînements et 96 exemples, 12 rechargements, 144 écrans aux six largeurs et quatre univers sélectionnés réellement, aucune erreur JavaScript. Les autres matières et niveaux restent accessibles.

Le comparatif strict MR-FR-057 a été relancé sur la correction finale : PASS des 257 retraits exacts, 552 niveaux inchangés, signatures des missions hors maths identiques au main, 81 IDs maths exactement contrôlés, profils et acquis conservés.

Captures réelles de la version locale intégrée à 390 px : [année maths](../docs/recette/mr-math-num-056b/01-annee-maths.jpg), [galaxie](../docs/recette/mr-math-num-056b/02-lecon-galaxie.jpg), [îles](../docs/recette/mr-math-num-056b/02-lecon-iles.jpg), [avion](../docs/recette/mr-math-num-056b/02-lecon-avion.jpg), [terre étoilée](../docs/recette/mr-math-num-056b/02-lecon-terre-etoiles.jpg). Reproductibles avec `tests/capture_mr_math_num_056b.py` sur Chromium, données fictives et quatre choix depuis le profil.

## Limites / étape suivante

Tests sur Chromium contrôlé avec profils fictifs. Aucun compte d'enfant réel utilisé, aucun test de production, aucun changement de main. WebKit/iPhone physique non vérifié dans cet environnement. La qualité vocale humaine nécessite une recette distincte. La publication sur la branche test et son éventuelle livraison publique dépendent du contrôle CI et de la décision du responsable ; ne pas fusionner automatiquement vers main. Les autres domaines maths encore à approfondir ne sont pas déclarés intégralement reconstruits sur la seule base de la cartographie.

Retour arrière : ne jamais effectuer une réinitialisation d'acquis ; restaurer la branche test à la base e5dce6e si nécessaire. Les anciennes clés restent disponibles. Aucun changement à la base officielle.
