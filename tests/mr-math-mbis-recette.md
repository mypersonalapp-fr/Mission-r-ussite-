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

Avant micro-correction (version 7b91ad2e), l'audit compte 51 paires dont les ensembles de formes techniques d'évaluation diffèrent (kind, clés de données/visuels et type/dimension de réponse) ; 361 paires utilisent les mêmes formes techniques, avec des questions différentes, et selon les compétences des données, tailles, contraintes ou stratégies différentes. **Ce comptage ne prouve pas une difficulté ou une stratégie supérieure sur chaque question**. Il évite de confondre deux variantes d'énoncé et deux approches pédagogiques. Parmi les 361 paires de même forme technique, une seconde heuristique reproductible compare les ensembles de variantes/contrôles non numériques (opération, regroupement, reste, valeur manquante, stratégie, méthode, type de représentation…), puis les énoncés après neutralisation des nombres :

| Profil d'écart | Paires | Interprétation prudente |
| --- | ---: | --- |
| Forme technique différente | 51 | Interaction/structure ou type de réponse varie. |
| Même forme, modes/contrôles différents | 7 | Variation de contraintes, méthode ou stratégie détectable. |
| Même forme et contrôles, textes non numériques différents | 307 | Contextes, formulations, données ou situations différents ; cela peut aussi n'être qu'un prénom ou un objet différent. |
| Même forme/contrôles, ensembles d'énoncés identiques après retrait des nombres | 47 | Priorité de relecture : possible différenciation surtout numérique ; les visuels peuvent toutefois changer. |

Exemples des 7 : construire mille (m056n-05), bilan addition/soustraction (m056a-30), bilan division (m056v-29), révisions mentales (m056f-36), problèmes de masse/contenance (m056g-26), tangram (m056j-093). Exemples des 47 : signes +/−/= (m056a-03), groupes égaux (m056m-03), inventer un problème (m056g-35), tracer une longueur (m056i-04). Dans les 307, une situation de partage peut avoir des quantités et une formalisation différentes, mais le mécanisme de réponse reste le même. Les 47 ID précis sont produits par le test ; ils ne sont pas déclarés inadéquats sans examen humain et ne doivent pas être reconstruits en bloc.

Vérifications représentatives : numération avec chiffres dépassant les groupements simples ; addition avec quantités plus grandes ; partage avancé avec division symbolique ; multiplication avec groupes plus grands ; mental avec nombres plus élevés ; fractions avec représentations distinctes ; géométrie avec plan plus étendu ; données avec valeurs et catégories différentes ; longueur avec conversions supplémentaires ; rang avec réponse gauche/droite. Un exemple audio/texte partagé dans la paire de quarts d'heure m056i-30 (supports d'horloge distincts) est une répétition de règle, et non une banque dupliquée. Quelques libellés de générateurs appellent une relecture linguistique (par exemple « de images » dans une question de multiplication, « de Inès » dans une addition). Les traiter dans un micro-correctif textuel ciblé en conservant tous les ID, valeurs attendues, banques et états persistés ; éviter de retoucher les générateurs de sélection/déduplication au point de renouveler inutilement les supports. Rejouer l'audit et la recette de non-régression après toute correction. Le mini-exemple d'horloge partagé peut être explicité en avancé par un exemple chiffré différent à ID constant, sans changement de compétence. Aucun niveau manquant n'est justifié par ces limites : la reconstruction serait disproportionnée. La qualité de différenciation pédagogique exhaustive reste une revue humaine, particulièrement les formes identiques.

### Revue explicite des 47 paires à énoncé normalisé identique (7b91ad2e)

Ce tableau examine les 30 questions classées dans les trois banques de chacun des deux niveaux. La première colonne donne l’ID scolaire ; l’ID avancé est le même avec le suffixe `-a`. Les plages décrivent les banques réellement générées, pas une promesse de difficulté individuelle. « Charge » désigne un ou plusieurs rangs/termes choix supplémentaires, sans prétendre une nouvelle stratégie ; « numérique » signale essentiellement la même procédure sur des valeurs différentes ; « contrainte » indique une différence de tâche objectivable. Les 18 + 13 + 1 + 15 lignes font bien 47.

| ID scolaire | Écart observé S → A, justification |
| --- | --- |
| m056a-03-s | Numérique : choix du signe sur termes 10–97 → 106–957 ; mêmes signes et emplacements. |
| m056a-06-s | Numérique : droite graduée, départs/sauts plus importants ; même mécanisme d'avance. |
| m056a-07-s | Numérique : droite graduée, départs/reculs plus importants ; même mécanisme de recul. |
| m056a-08-s | Charge : décomposer des nombres à deux chiffres puis à trois chiffres, avec rang des centaines ; même décomposition. |
| m056a-09-s | Charge : retirer dizaines/unités puis centaines/dizaines/unités ; même décomposition. |
| m056a-10-s | Charge : ajout/retrait de dizaines dans un nombre à deux puis trois chiffres ; mêmes deux opérations. |
| m056a-11-s | Numérique : travail des centaines, premier terme 206–497 → 504–895 ; même rang. |
| m056a-13-s | Charge : addition posée à deux puis trois colonnes, sans retenue. |
| m056a-14-s | Charge : addition posée à deux puis trois colonnes, une retenue dans les deux banques. |
| m056a-15-s | Numérique : plusieurs retenues et trois colonnes dans les deux cas, termes 114–294 → 254–669. |
| m056a-16-s | Charge : addition de trois termes mixtes (un terme peut avoir trois chiffres) puis trois termes systématiquement à trois chiffres. Même nombre de termes et méthodes. |
| m056a-18-s | Charge : soustraction posée de deux puis trois colonnes, avec zéro échange dans les deux cas. |
| m056a-19-s | Charge : deux puis trois colonnes, avec un échange dans les deux cas. |
| m056a-20-s | Numérique : au moins deux échanges dans les deux cas, valeurs supérieures en avancé. |
| m056a-21-s | Numérique : zéros et échanges présents dans les deux cas, même algorithme. |
| m056a-22-s | Charge : opération inverse addition/soustraction avec deux puis trois chiffres, même relation. |
| m056a-23-s | Charge/contrainte numérique : terme manquant et complément à 10 ou 100 puis 1 000, même stratégie inverse. |
| m056a-26-s | Numérique : vérification par opération inverse, différence 0–9 dans les deux cas ; calculs plus grands. |
| m056m-03-s | Numérique : groupes égaux, second facteur jusqu'à 10 puis 12 ; même manipulation. |
| m056m-05-s | Numérique : dessiner des rangées, second facteur jusqu'à 10 puis 12 ; même construction. |
| m056m-06-s | Numérique : addition répétée, groupes de taille jusqu'à 10 puis 12 ; même procédure. |
| m056m-07-s | Numérique : facteurs récupérés depuis une addition répétée ; deuxième facteur jusqu'à 12. |
| m056m-08-s | Numérique : construire l'addition répétée ; même réponse composée et 3–4 choix. |
| m056m-09-s | Numérique : reconnaître × ; quatre signes proposés dans les deux cas, seul le produit change (médiane même plus faible en avancé). |
| m056m-10-s | Contrainte numérique : sauts de 1–10 puis 11–30, produit plafonné à 100 ; moins de sauts mais plus longs, même droite. |
| m056m-11-s | Numérique : lignes/colonnes, second facteur jusqu'à 10 puis 12 ; même représentation. |
| m056m-12-s | Numérique : inversion des dimensions et total, second facteur jusqu'à 10 puis 12 ; même commutativité. |
| m056m-23-s | Contrainte numérique : produit voisin de tables connues puis facteurs 11–20 (hors tables usuelles), même ajout d'un groupe. |
| m056m-24-s | Charge numérique : décomposition de 11–38 puis 40–96, multiplicateur 2–7 puis 4–10 ; même distributivité. |
| m056m-26-s | Numérique : comparer deux produits dont les facteurs vont jusqu'à 10 puis 20 ; même comparaison. |
| m056m-30-s | **Micro-corrigé** : même tables 0–10, mais les produits directs positifs deviennent des transferts à partir d'un produit voisin connu (+/− un groupe) en avancé, en plus des facteurs manquants existants. |
| m056g-35-s | Contrainte de distribution : 3/30 problèmes inventés à partir d'une multiplication en scolaire, 14/30 en avancé (contre addition/soustraction) ; même grille adulte à 3 critères. |
| m056i-04-s | Contrainte réelle : tracer sur graduation 0 puis départ 1–3 ; l'avancé doit ajouter le décalage. |
| m056i-09-s | Numérique : comparaison m/cm, tailles plus grandes ; même conversion en centimètres. |
| m056i-15-s | Numérique : comparaison kg/g, tailles plus grandes ; même conversion en grammes. |
| m056i-19-s | Charge réelle : portefeuille 3–6 puis 3–8 pièces/billets, valeurs jusqu'à 500 puis 5 000 centimes. |
| m056i-20-s | Contrainte réelle : 10 puis 12 dénominations disponibles, choix supplémentaires pour construire la somme. |
| m056i-21-s | **Micro-corrigé** : générateur précédent identique (3 contre 4 pièces, ≤500 c). L'avancé compare après deux ajouts équivalents de décompositions différentes (billet / plusieurs billets), sans devoir recomptabiliser la somme ajoutée. |
| m056i-22-s | Numérique : quatre prix, deux sens d'ordre dans les deux banques, montants supérieurs en avancé. |
| m056i-23-s | Numérique : écrire euros/centimes à virgule ; 0–9 ct et deux décimales dans les deux banques, euros plus nombreux en avancé. |
| m056i-24-s | Numérique : décomposer une somme en euros et centimes ; même division par 100, somme supérieure en avancé. |
| m056i-26-s | Contrainte réelle : 10 → 12 dénominations pour rendre la monnaie, achats plus chers ; mêmes opérations et écart à rendre comparable. |
| m056i-31-s | **Micro-corrigé** : générateur précédent identique. L'avancé lit un horaire de départ et calcule un second rendez-vous ±12 h en gardant les minutes ; le cadran affiche le repère initial, non la solution. |
| m056i-32-s | **Micro-corrigé** : générateur précédent identique, réglage par quarts d'heure. L'avancé calcule un horaire relatif +45 min ou −30 min avant de régler l'horloge. |
| m056i-34-s | Numérique : comparaison h/min sur durées plus longues ; même conversion. |
| m056i-35-s | Charge numérique : durée 15–105 min → 15–225 min ; davantage de passages d'heure, même calcul. |
| m056i-37-s | Charge numérique : horaire et durée par quarts d'heure jusqu'à 105 puis 225 min ; plus de passages d'heure possibles. |

### Micro-corrections sans régénération des banques

La sauvegarde intermédiaire est le commit `7b91ad2e379271b999963870020ce1b517489665`. Le correctif intervient après la génération déterministe : **18 supports de transfert M30, 46 supports I21, 46 I31 et 46 I32**, y compris les occurrences dans le bilan cumulatif, plus l'exemple d'horloge I30 au texte auparavant identique. Les règles mathématiques sont recalculées indépendamment dans `mr-math-mbis-micro-audit.cjs`. 85 libellés de C et 49 libellés de D ont reçu une correction d'élision française ciblée (par exemple « d'images », « d'Inès »), sans toucher l'algorithme de sélection ni les nombres.

Comparatif automatisé avant/après des 9 045 tâches des trois modules modifiés : même liste ordonnée d'identifiants, mêmes résultats attendus, mêmes types, mêmes phases et mêmes emplacements de chaque banque, mêmes titres/objectifs/périodes. Aucun changement de réponse ni de clés de progression. Trois fichiers de données et leurs versions de chargement dans l'index sont les seuls changements fonctionnels. Aucun autre domaine, français, CP/CE2 ni acquis utilisateur n'est modifié.

Les quatre paires visées changent désormais de structure de données, sans changer l'interface ni le type de réponse. Nouveau bilan heuristique : **55 paires de forme différente**, 357 de forme identique (7 contrôles différents, 307 consignes différentes hors nombres, **43** consignes normalisées identiques). Aucune répétition de narration d'exemple identique entre paires. Les 43 restantes comportent des procédures légitimement communes, des contraintes et des amplitudes numériques variables argumentées ci-dessus ; cela ne prouve toujours pas un approfondissement de stratégie complètement différent pour chacune. Il faut éviter d'imposer artificiellement deux stratégies à une compétence comme le signe × uniquement pour satisfaire un chiffre. Les cas « numérique » restent la cible d'une revue pédagogique humaine, pas un trou de couverture.

Les audits spécialisés C/D/I et M-BIS statiques ont réussi ainsi que le comparatif de conservation. La nouvelle recette navigateur et la simulation annuelle du commit fonctionnel corrigé ont réussi (preuves ci-dessous). Aucune clôture de production ne découle de cet audit seul.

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

Test complémentaire ciblé : `test_mr_math_mbis.py` reproduit le passage du scolaire vers l'avancé sur un couple de chacun des dix domaines et un complément L/M, en utilisant les contrôles du navigateur, sans certifications injectées. Sur le candidat 7b91ad2e, test complémentaire effectivement terminé : 11 paires réelles (les 10 domaines et un complément L/M), 22 niveaux, 220 réponses, 434 avancés verrouillés au départ, score scolaire inchangé après l'avancé et persistance après réouverture. Ce test a été exécuté avant les quatre micro-corrections ci-dessous. La recette intégrale du nouveau candidat a réussi, sans publication.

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
| 14 | Aucune anomalie d'appariement. Quatre paires réellement faibles renforcées ; 134 élisions corrigées et exemple d'horloge clarifié. La revue de différenciation fine reste une limite qualitative, pas un niveau manquant. |
| 15 | Ce rapport et les tests exécutables, version précédente et candidat référencés, liste des 47 et micro-corrections documentées. |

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

Les scripts sont référencés dans l'index ; certains fournissent le moteur réellement actif. Les autres peuvent partager le même contexte de chargement, des ressources CP/CE2 ou les anciennes clés. On ne peut pas inférer de l'archivage des 232 niveaux que ces six fichiers sont obsolètes. Les tests de non-régression de la recette 056N incluent CP/CE2, français et autres matières. Le retrait **fonctionnel** de l'ancien catalogue est démontré ; l'effacement **physique** de ressources n'est ni nécessaire à ce retrait ni sûr sans analyse fine des usages et test de suppression. Aucune modification du français, aucune suppression de données ou de fichiers communs dans cette branche de contrôle et micro-correction.

## Décision de livraison

M-BIS est concluant **pour l'existence des paires, les banques et les règles fonctionnelles**. Les revues pédagogiques et linguistiques humaines exhaustives et les appareils iPhone/Android physiques restent des limites, distinctes de la validation des travaux logiciels. Ne pas fabriquer 22 versions scolaires non exigées uniquement pour obtenir un chiffre symétrique.

Les preuves 056L (progression), 056N (recette) existent déjà sur le candidat, cf. rapport 056N. Nettoyage 057-MATH : anciens niveaux hors catalogue, archives et ressources communes conservées ; une suppression physique exhaustive n'est pas affirmée. Cet audit ne modifie aucun profil ni donnée persistée. Les micro-corrections fonctionnelles ci-dessus portent exclusivement sur les trois banques de mathématiques ciblées et ne changent aucune réponse attendue ou identité de support. Publication finale à autoriser et vérifier en production avant clôture et poursuite de l'anglais.

## Preuves de la nouvelle recette — 29 décembre 2026

Commit runtime exact `66a2e41fb368ba90ce92650d7803fde8fcfe051d`, après les quatre micro-corrections. Les six jobs des deux CI sont **SUCCESS** : [QA générale 52480051096](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52480051096) (recette générale, recette annuelle maths, nettoyage CE1), [parcours annuels 52480051123](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52480051123) (fragile, intermédiaire, avancé).

| Profil | Niveaux scolaires | Niveaux avancés | Réponses aux évaluations |
|---|---:|---:|---:|
| Fragile (diagnostic 5/13, banque de remplacement) | 412 | 0 | 4 120 |
| Intermédiaire (diagnostic 9/13, banque de remplacement) | 412 | 0 | 4 120 |
| Avancé | 412 | 434 | 8 460 |
| Total | 1 236 | 434 | 16 700 |

Les cinq périodes ont été parcourues dans les trois profils. La QA complète a terminé après la nouvelle recette géométrie (manipulations tactiles, 192 configurations d'écran) et gestion de données (huit projets et 216 configurations d'écran). Aucun échec des tests automatisés ; les preuves de protection du français et des autres matières sont conservées. Les 43 paires aux consignes normalisées identiques ont été documentées, sans prétendre une validation pédagogique humaine exhaustive. Les appareils physiques ne sont pas testés. Aucun déploiement en production ni modification de données utilisateurs. L'autorisation explicite de livraison reste requise.
