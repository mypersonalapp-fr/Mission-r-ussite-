# MR-MATH-056M-BIS — vérification des deux cursus CE1

## Périmètre et résultat

Contrôle indépendant du candidat fonctionnel déjà testé `2078fd19becc3f0754a02b6f69e062dba9d94e29`, complété par le rapport seul `1920452dfae3eec7760b819a2aa9f11e73652fd8`. Aucune reconstruction du programme.

| Version de catalogue | Actifs | Scolaire | Avancé | Paires d'ID exactes |
| --- | ---: | ---: | ---: | ---: |
| 1a81c70 (ancienne version, annoncée à 816) | 816 | 410 | 406 | 367 |
| 1920452d (candidat intégré) | 846 | 412 | 434 | **412** |

Les 816 n'étaient donc pas 408 + 408. Parmi eux, 63 anciens cours actifs (43 scolaires et 20 avancés) restaient issus du catalogue historique et n'avaient pas la convention d'appariement nouvelle. L'intégration de Grandeurs et mesures et L/M les a archivés et remplacés selon les objectifs, tout en préservant les ressources historiques et les acquis. Le nouveau catalogue contient **412 compétences scolaires ayant chacune leur propre niveau avancé correspondant**, et 22 approfondissements avancés supplémentaires. Ce ne sont ni des niveaux manquants ni des paires imposées. 232 cours historiques sont archivés et non proposés dans le catalogue actif. Ne pas supprimer à l'aveugle des fichiers partagés.

### Inventaire par domaine de production (B–K) et complément

Le regroupement ci-dessous suit les chantiers de création (non la vue de navigation interne, où un même domaine peut inclure plusieurs opérations).

| Module | S | A | Paires exactes | Extensions A | Supports |
| --- | ---: | ---: | ---: | ---: | ---: |
| B Numération | 24 | 24 | 24 | 0 | 2160 |
| C Addition/soustraction | 30 | 30 | 30 | 0 | 2700 |
| D Multiplication | 30 | 31 | 30 | 1 | 2745 |
| E Division/partage | 26 | 29 | 26 | 3 | 2475 |
| F Calcul mental | 37 | 37 | 37 | 0 | 3330 |
| G Problèmes | 37 | 38 | 37 | 1 | 3375 |
| H Fractions | 33 | 35 | 33 | 2 | 3060 |
| I Grandeurs et mesures | 38 | 42 | 38 | 4 | 3600 |
| J Espace et géométrie | 94 | 101 | 94 | 7 | 8775 |
| K Organisation des données | 58 | 61 | 58 | 3 | 5355 |
| L/M Compléments de compétences | 5 | 6 | 5 | 1 | 495 |
| **Total** | **412** | **434** | **412** | **22** | **38070** |

Les dix domaines disposent de leurs deux cursus. Les compléments de L/M ne constituent pas une onzième matière.

### Extensions facultatives documentées (pas de niveau scolaire manquant)

Le contrôle vérifie leur motif facultatif explicite, au moins un prérequis scolaire direct et l'absence de tout prérequis avancé dans le cursus scolaire.

| Extension | Appui scolaire |
| --- | --- |
| m056m-27-a Multiplication posée | m056m-24-s |
| m056v-11-a Signe ÷ | m056v-10-s |
| m056v-12-a Transformer le partage en division | m056v-07-s |
| m056v-24-a Dividende/diviseur/quotient | m056v-23-s |
| m056g-28-a Plusieurs étapes | m056g-27-s |
| m056h-27-a Fractions > 1 | m056h-26-s |
| m056h-28-a Droite graduée fractionnaire | m056h-19-s |
| m056j-060-a Rédiger un programme de construction | m056j-059-s |
| m056j-070-a Axe oblique | m056j-069-s |
| m056j-088-a Patrons | m056j-087-s |
| m056j-089-a Construire un cube à partir d'un patron | m056j-087-s |
| m056j-097-a Agrandir sur quadrillage | m056j-096-s |
| m056j-098-a Réduire sur quadrillage | m056j-096-s |
| m056j-099-a Découvrir le périmètre | m056j-096-s |
| m056k-36-a Graphiques d'évolution | m056k-29-s |
| m056k-37-a Diagrammes circulaires | m056k-25-s |
| m056k-38-a Choisir une représentation | m056k-34-s |
| m056i-39-a Millimètres/décimètres | m056i-07-s |
| m056i-40-a Contenances | m056i-11-s |
| m056i-41-a Minutes intermédiaires | m056i-32-s |
| m056i-42-a Calendrier, secondes, semaines | m056i-33-s |
| m056lm-aire-a Aire par carreaux | m056j-057-s |

Raison pédagogique contrôlée au niveau de la structure. Le programme officiel applicable depuis la rentrée 2025 est l'[arrêté du 22 octobre 2024](https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A) et son [annexe 4](https://www.education.gouv.fr/sites/default/files/document/Annexe%204%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20du%20cycle%202-403821.pdf). Exemples vérifiés : formalisation de la division avec ÷, calcul posé de la multiplication, contenances et périmètre attendus au CE2 ; fractions CE1 d'un tout, inférieures ou égales à 1 ; lecture de l'heure entière, demi-heure et quart d'heure ; problèmes mixtes en deux étapes. L'extension d'un objectif ne prétend pas faire partie du CE1 obligatoire. Le tracé au compas et le cercle sont bien scolaires dans le candidat. Cette vérification complète la matrice officielle du [rapport 056N](mr-math-lmn-recette.md), mais ne vaut pas homologation par un enseignant.

## Structure des leçons et banques

L'audit inspecte les 846 objets de niveaux actifs et vérifie leur titre, objectif, clé de compétence, correspondance d'ID exacte, période effective commune et prérequis direct obligatoire. Chaque niveau contient 2 mini-exemples avec contenu HTML et narration, 3 exercices guidés, 5 autonomes, 3 banques distinctes de 10 questions évaluées et 5 activités de remédiation. Chaque activité non illustrative possède un ID propre, des données, une consigne, une réponse attendue et une explication.

- 1 692 mini-exemples, 2 538 banques d'évaluation, 25 380 questions d'évaluation.
- 36 378 activités non illustratives (43 par niveau), 38 070 supports au total.
- 0 doublon exact intra-niveau dans les activités non illustratives, selon la signature consigne + données + visuel + réponse.
- 0 chevauchement de question exacte entre les banques des 412 paires.
- 412/412 prérequis direct scolaire exact et objectif commun ; pas de cycle, d'ID perdu ou de prérequis avancé imposé en scolaire.
- Les 702 questions de bilans restent distinctes et contrôlées dans l'audit L/M déjà réussi ; elles ne sont pas confondues avec les 25 380 questions des cours.

### Différenciation pédagogique : ce qui est réellement prouvé

L'audit compte 51 paires dont les ensembles de formes techniques d'évaluation diffèrent (kind, clés de données/visuels et type/dimension de réponse) ; 361 paires utilisent les mêmes formes techniques, avec des questions différentes, et selon les compétences des données, tailles, contraintes ou stratégies différentes. **Ce comptage ne prouve pas une difficulté ou une stratégie supérieure sur chaque question**. Il évite de confondre deux variantes d'énoncé et deux approches pédagogiques. Parmi les 361 paires de même forme technique, une seconde heuristique reproductible compare les ensembles de variantes/contrôles non numériques (opération, regroupement, reste, valeur manquante, stratégie, méthode, type de représentation…), puis les énoncés après neutralisation des nombres :

| Profil d'écart | Paires | Interprétation prudente |
| --- | ---: | --- |
| Forme technique différente | 51 | Interaction/structure ou type de réponse varie. |
| Même forme, modes/contrôles différents | 7 | Variation de contraintes, méthode ou stratégie détectable. |
| Même forme et contrôles, textes non numériques différents | 307 | Contextes, formulations, données ou situations différents ; cela peut aussi n'être qu'un prénom ou un objet différent. |
| Même forme/contrôles, ensembles d'énoncés identiques après retrait des nombres | 47 | Priorité de relecture : possible différenciation surtout numérique ; les visuels peuvent toutefois changer. |

Exemples des 7 : construire mille (m056n-05), bilan addition/soustraction (m056a-30), bilan division (m056v-29), révisions mentales (m056f-36), problèmes de masse/contenance (m056g-26), tangram (m056j-093). Exemples des 47 : signes +/−/= (m056a-03), groupes égaux (m056m-03), inventer un problème (m056g-35), tracer une longueur (m056i-04). Dans les 307, une situation de partage peut avoir des quantités et une formalisation différentes, mais le mécanisme de réponse reste le même. Les 47 ID précis sont produits par le test ; ils ne sont pas déclarés inadéquats sans examen humain et ne doivent pas être reconstruits en bloc.

Vérifications représentatives : numération avec chiffres dépassant les groupements simples ; addition avec quantités plus grandes ; partage avancé avec division symbolique ; multiplication avec groupes plus grands ; mental avec nombres plus élevés ; fractions avec représentations distinctes ; géométrie avec plan plus étendu ; données avec valeurs et catégories différentes ; longueur avec conversions supplémentaires ; rang avec réponse gauche/droite. Un exemple audio/texte partagé dans la paire de quarts d'heure m056i-30 (supports d'horloge distincts) est une répétition de règle, et non une banque dupliquée. Quelques libellés de générateurs appellent une relecture linguistique (par exemple « de images » dans une question de multiplication, « de Inès » dans une addition). Les traiter dans un micro-correctif textuel ciblé en conservant tous les ID, valeurs attendues, banques et états persistés ; éviter de retoucher les générateurs de sélection/déduplication au point de renouveler inutilement les supports. Rejouer l'audit et la recette de non-régression après toute correction. Le mini-exemple d'horloge partagé peut être explicité en avancé par un exemple chiffré différent à ID constant, sans changement de compétence. Aucun niveau manquant n'est justifié par ces limites : la reconstruction serait disproportionnée. La qualité de différenciation pédagogique exhaustive reste une revue humaine, particulièrement les formes identiques.

## Cinq périodes et parcours

| Période | S | A | Paires scolaires rattachées |
| --- | ---: | ---: | ---: |
| 1 | 75 | 75 | 75 |
| 2 | 99 | 99 | 99 |
| 3 | 92 | 95 | 92 |
| 4 | 78 | 86 | 78 |
| 5 | 68 | 79 | 68 |
| **Total** | **412** | **434** | **412** |

Les deux niveaux de la compétence multiplication mentale par 10 (m056f-29-s/a) portent en source P3, mais le plan intégré les déplace explicitement en P4. Le test vérifie la période effective de navigation, la concordance du couple et les prérequis. Aucune anomalie de séquence ni dépendance envers l'avenir.

## Recette fonctionnelle : seuil, navigation, persistance

Preuves déjà disponibles (commit fonctionnel exact 2078fd19) : [QA intégrale 52473421119](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52473421119) et [parcours annuels 52473421177](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52473421177), réussies. Les 3 enfants fictifs ont effectué 1 670 validations de niveau et 16 700 réponses réelles dans les contrôles du navigateur. Les deux parcours scolaires complets ont validé 412 niveaux chacun et zéro avancé. Le troisième a validé 412 scolaires et 434 avancés séparément. Le test annuel recharge le profil après chaque tranche de 50 niveaux et relit les acquisitions ; les diagnostics insuffisants exigent une banque de remplacement. Les tests spécialisés vérifient le refus de 8/10, remédiation, conservation des acquis et nouveaux exercices ; le seuil est 90 %. Français : les 552 niveaux et leurs 10 200 réponses de non-régression ont réussi.

Test complémentaire ciblé : `test_mr_math_mbis.py` reproduit le passage du scolaire vers l'avancé sur un couple de chacun des dix domaines et un complément L/M, en utilisant les contrôles du navigateur, sans certifications injectées. À l'arrêté de ce rapport, 3 couples distincts (numération, addition, multiplication) sont effectivement passés avec contrôles du verrou avant scolaire et intégrité du score après l'avancé. Le test complémentaire complet n'est pas revendiqué terminé à cet instant (exécution locale lente). Les 412/412 correspondances et les parcours annuels intégraux restent couverts par la CI antérieure portant exactement sur les mêmes fichiers fonctionnels.

## Registre des 15 actions

| Réf. | Résultat et preuve |
| --- | --- |
| 01 | 816 anciens actifs réellement recensés (410 S/406 A). |
| 02 | 412 scolaires réels du candidat. |
| 03 | 434 avancés réels : 412 correspondances + 22 extensions. |
| 04 | 0 scolaire sans niveau avancé ; 22 extensions par intention pédagogique. |
| 05 | Aucun niveau à créer : pas de reconstruction. |
| 06 | Structure des 1 692 exemples présente ; narration identique pour un exemple, relecture qualitative intégrale non démontrée. |
| 07 | Variantes indépendantes ; revue humaine de la difficulté/stratégie approfondie à poursuivre, sans déclarer des 361 formes identiques comme des doublons. |
| 08 | 36 378 activités : ID, phase, consigne, réponse et explication ; pas de doublon exact intra-niveau. |
| 09 | 2 538 banques indépendantes, 25 380 questions ; 0 chevauchement exact entre les 412 paires. |
| 10 | QA navigateur complète : 8/10 refusé ; fonction de validation réelle vérifiée à la frontière 9/10 accepté et score incomplet refusé. |
| 11 | Graphe acyclique, prérequis direct apparié, aucune dépendance A obligatoire pour S ; simulations réelles complètes. |
| 12 | Compteurs s/a et acquis séparés, rechargements périodiques dans les trois simulations. |
| 13 | Cinq périodes vérifiées ; dates de rattachement non manquantes, concordance de chaque paire. |
| 14 | Aucune anomalie d'appariement à corriger. Les petites imperfections linguistiques et la différenciation fine sont des limites réelles de qualité signalées, pas des niveaux manquants. |
| 15 | Ce rapport et les tests exécutables, version précédente et candidat référencés. |

## 057-MATH — inventaire de nettoyage, sans suppression destructive

`mr-math-057-archives.json` est l'inventaire exact des 232 identifiants historiques, avec les correspondances directes par module et la destination active obtenue en suivant les redirections. **232/232 ont une correspondance active explicite**, vérifiée par le script. Répartition interne : calcul 43, numération 38, géométrie 32, problèmes 30, fractions 28, temps 22, mesures 18, données 12, monnaie 9. Le catalogue actif n'inclut aucun de ces identifiants archivés.

Fichiers hérités effectivement chargés par `index.html` :

| Fichier | Justification du maintien |
| --- | --- |
| mr-math-056b.js | Moteur de preuve d'acquisition, seuil, notes et historique utilisé par le nouveau CE1. |
| mr-math-056c.js | Variantes à index d'origine et clés préservées, chargé explicitement ; retrait de certaines parties à démontrer. |
| mr-math-056d.js | Anciens compléments fractions/données et aides aux accès historiques, chargé et installé explicitement. |
| mr-math-056e-courses.js | Catalogue/activités de base chargés et installés, support à l'intégration et aux accès historiques. |
| mr-math-056e-plan.js | Inventaire initial employé par le plan actif, puis filtré/augmenté par les modules B–M. |
| mr-math-056e.js | Vue de parcours CE1, calcul des prérequis, progression distincte, historique, statut et redirections vers les missions. |

Les scripts sont référencés dans l'index ; certains fournissent le moteur réellement actif. Les autres peuvent partager le même contexte de chargement, des ressources CP/CE2 ou les anciennes clés. On ne peut pas inférer de l'archivage des 232 niveaux que ces six fichiers sont obsolètes. Les tests de non-régression de la recette 056N incluent CP/CE2, français et autres matières. Le retrait **fonctionnel** de l'ancien catalogue est démontré ; l'effacement **physique** de ressources n'est ni nécessaire à ce retrait ni sûr sans analyse fine des usages et test de suppression. Aucune modification du français, aucune suppression de données ou de fichiers communs dans cette branche d'audit.

## Décision de livraison

M-BIS est concluant **pour l'existence des paires, les banques et les règles fonctionnelles**. Les revues pédagogiques et linguistiques humaines exhaustives et les appareils iPhone/Android physiques restent des limites, distinctes de la validation des travaux logiciels. Ne pas fabriquer 22 versions scolaires non exigées uniquement pour obtenir un chiffre symétrique.

Les preuves 056L (progression), 056N (recette) existent déjà sur le candidat, cf. rapport 056N. Nettoyage 057-MATH : anciens niveaux hors catalogue, archives et ressources communes conservées ; une suppression physique exhaustive n'est pas affirmée. Aucun contenu, interface, profil enfant ni donnée persistée n'est modifié par cet audit complémentaire. Publication finale à autoriser et vérifier en production avant clôture et poursuite de l'anglais.
